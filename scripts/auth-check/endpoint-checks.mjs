// Checks for the session endpoints (src/app/api/auth/[action]/route.ts), the
// storefront cache refresh (src/app/api/catalog/refresh/route.ts), the
// route protection and the product 404 in src/proxy.ts and the sign-in and
// sign-up forms as the server sends them, run against the mock backend.
import {
  credentials,
  failingProductSlug,
  product,
  rateLimitedEmail,
  spentResetToken,
  staffEmail,
} from "./mock-backend.mjs";

export async function checkEndpoints({ app, backend, check }) {
  const sessionCookie = (response) =>
    response.headers.getSetCookie().find((c) => c.startsWith("session=")) ??
    null;
  const cookiePair = (setCookie) => setCookie.split(";")[0];
  const readCookie = (setCookie) =>
    JSON.parse(
      decodeURIComponent(cookiePair(setCookie).slice("session=".length)),
    );
  const writeCookie = (stored) =>
    `session=${encodeURIComponent(JSON.stringify(stored))}`;
  const wasCleared = (response) =>
    /session=;/.test(sessionCookie(response) ?? "");

  const post = (
    action,
    { body, cookie, headers, contentType = "application/json" } = {},
  ) =>
    fetch(`${app}/api/auth/${action}`, {
      method: "POST",
      redirect: "manual",
      headers: {
        ...(body ? { "content-type": contentType } : {}),
        ...(cookie ? { cookie } : {}),
        ...headers,
      },
      body: body ? JSON.stringify(body) : undefined,
    });

  const backendCallsSince = (mark) =>
    backend.log
      .slice(mark)
      .map((entry) => `${entry.path}:${entry.status}`)
      .join(" ");

  const loginAtBackend = async () => {
    const response = await fetch(`${backend.url}/auth/login`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(credentials),
    });

    return (await response.json()).data;
  };

  // Login
  let response = await post("login", {
    body: { ...credentials, password: "wrong" },
  });
  let json = await response.json();

  check(
    "login with a wrong password returns the backend's own 401 body",
    response.status === 401 && json.message === "Email atau password salah",
  );
  check("a failed login sets no cookie", sessionCookie(response) === null);

  response = await post("login", { body: { email: "x" } });
  check("login without a password is a 400", response.status === 400);

  response = await post("login", {
    body: credentials,
    contentType: "text/plain",
  });
  check("login that is not JSON is a 415", response.status === 415);

  response = await post("login", {
    body: { email: rateLimitedEmail, password: credentials.password },
  });
  check(
    "a backend 429 passes through with Retry-After",
    response.status === 429 && response.headers.get("retry-after") === "30",
  );

  response = await post("login", { body: credentials });
  json = await response.json();

  const loginCookie = sessionCookie(response);
  const loginAccessToken = json.accessToken;
  const stored = readCookie(loginCookie);

  check(
    "login returns an access token and the user",
    response.status === 200 &&
      typeof json.accessToken === "string" &&
      json.user?.name === "Jordan" &&
      json.user?.id === "7",
  );
  check(
    "the login response does not contain the refresh token",
    !JSON.stringify(json).includes(stored.refreshToken),
  );
  check(
    "the session cookie is HttpOnly, SameSite=Lax, Path=/, with a max age",
    /HttpOnly/i.test(loginCookie) &&
      /SameSite=lax/i.test(loginCookie) &&
      /Path=\//.test(loginCookie) &&
      /Max-Age=\d+/.test(loginCookie),
  );
  check(
    "the cookie holds both tokens, the expiry, and the user",
    typeof stored.refreshToken === "string" &&
      stored.accessToken === loginAccessToken &&
      stored.accessExpiresAt > Date.now() &&
      stored.user.email === credentials.email,
  );

  // Session: a page load must not spend the refresh token
  let mark = backend.log.length;

  response = await post("session", { cookie: cookiePair(loginCookie) });
  json = await response.json();
  check(
    "session reuses a fresh access token without calling the backend",
    response.status === 200 &&
      json.accessToken === loginAccessToken &&
      backendCallsSince(mark) === "" &&
      sessionCookie(response) === null,
  );

  mark = backend.log.length;
  response = await post("session", {
    cookie: writeCookie({ ...stored, accessExpiresAt: Date.now() + 30_000 }),
  });
  json = await response.json();

  const renewedCookie = sessionCookie(response);

  check(
    "session renews an access token that is about to expire, once",
    response.status === 200 &&
      json.accessToken !== loginAccessToken &&
      json.user?.name === "Jordan" &&
      backendCallsSince(mark) === "/auth/refresh:200" &&
      renewedCookie !== null,
  );

  // Refresh: always asks the backend
  mark = backend.log.length;
  response = await post("refresh", { cookie: cookiePair(renewedCookie) });
  json = await response.json();

  const refreshedCookie = sessionCookie(response);

  check(
    "refresh always asks the backend and rotates the cookie",
    response.status === 200 &&
      json.accessToken !== readCookie(renewedCookie).accessToken &&
      backendCallsSince(mark) === "/auth/refresh:200" &&
      cookiePair(refreshedCookie) !== cookiePair(renewedCookie),
  );

  response = await post("refresh", { cookie: cookiePair(renewedCookie) });
  json = await response.json();
  check(
    "a refresh token used twice returns the backend's 401 and clears the cookie",
    response.status === 401 &&
      json.message === "Sesi tidak valid, silakan login ulang" &&
      wasCleared(response),
  );

  response = await post("session");
  check("session without a cookie is a 401", response.status === 401);

  response = await post("refresh");
  check("refresh without a cookie is a 401", response.status === 401);

  // Cookies this code cannot read
  response = await post("session", { cookie: "session=not-json" });
  check(
    "an unreadable cookie is a 401 and is removed",
    response.status === 401 && wasCleared(response),
  );

  let direct = await loginAtBackend();

  response = await post("session", {
    cookie: writeCookie({
      refreshToken: direct.refresh_token,
      user: stored.user,
    }),
  });
  json = await response.json();
  check(
    "a cookie without an access token is renewed, not rejected",
    response.status === 200 && typeof json.accessToken === "string",
  );

  // Cross-site requests
  response = await post("refresh", {
    cookie: cookiePair(refreshedCookie),
    headers: { "sec-fetch-site": "cross-site" },
  });
  check("a cross-site request is a 403", response.status === 403);

  // OAuth completion
  direct = await loginAtBackend();
  response = await post("oauth", {
    body: { refreshToken: direct.refresh_token },
  });
  json = await response.json();

  const oauthCookie = sessionCookie(response);

  check(
    "oauth signs in with the user read from the token",
    response.status === 200 &&
      json.user?.email === credentials.email &&
      json.user?.id === "7",
  );
  check(
    "oauth exchanges the refresh token from the URL instead of storing it",
    readCookie(oauthCookie).refreshToken !== direct.refresh_token,
  );

  response = await post("oauth", {
    body: { refreshToken: direct.refresh_token },
  });
  check(
    "the refresh token from the URL cannot be used twice",
    response.status === 401,
  );

  response = await post("oauth", {
    body: { refreshToken: "x" },
    contentType: "text/plain",
  });
  check("oauth that is not JSON is a 415", response.status === 415);

  // Logout
  mark = backend.log.length;
  response = await post("logout", { cookie: cookiePair(oauthCookie) });
  check(
    "logout clears the cookie",
    response.status === 204 && wasCleared(response),
  );
  check(
    "logout revokes both tokens on the backend in one call",
    backendCallsSince(mark) === "/auth/logout:204" &&
      backend.log.at(-1).revokedRefresh === true,
  );

  response = await post("refresh", { cookie: cookiePair(oauthCookie) });
  check("refresh after logout is a 401", response.status === 401);

  mark = backend.log.length;
  response = await post("logout", {
    cookie: writeCookie({
      ...readCookie(refreshedCookie),
      accessToken: "expired-or-invalid",
    }),
  });
  check(
    "logout with an expired access token renews it, then revokes",
    response.status === 204 &&
      backendCallsSince(mark) ===
        "/auth/logout:401 /auth/refresh:200 /auth/logout:204",
  );

  response = await post("logout");
  check("logout without a session is a 204", response.status === 204);

  // Register
  mark = backend.log.length;
  response = await post("register", {
    body: {
      name: "Baru",
      email: "baru@example.com",
      password: credentials.password,
    },
  });
  json = await response.json();
  check(
    "register creates the account, then signs in with a cookie",
    response.status === 200 &&
      json.user?.email === "baru@example.com" &&
      /HttpOnly/i.test(sessionCookie(response) ?? "") &&
      backendCallsSince(mark) === "/auth/register:201 /auth/login:200",
  );

  response = await post("register", {
    body: { name: "Lagi", ...credentials },
  });
  json = await response.json();
  check(
    "register with a taken email returns the backend's own 409 body",
    response.status === 409 &&
      json.message === "Email sudah terdaftar" &&
      sessionCookie(response) === null,
  );

  response = await post("register", { body: { email: "x@example.com" } });
  check(
    "register without a name or password is a 400",
    response.status === 400,
  );

  response = await post("register", {
    body: { name: "Baru", ...credentials },
    contentType: "text/plain",
  });
  check("register that is not JSON is a 415", response.status === 415);

  mark = backend.log.length;
  response = await post("forgot-password", {
    body: { email: "siapa@example.com" },
  });
  check(
    "forgot-password asks the backend, passes the visitor's IP on, and answers 204",
    response.status === 204 &&
      backendCallsSince(mark) === "/auth/forgot-password:200" &&
      Boolean(backend.log.at(-1)?.forwardedFor),
  );

  response = await post("forgot-password", {
    body: { email: rateLimitedEmail },
  });
  check(
    "forgot-password passes the backend's 429 and its Retry-After on",
    response.status === 429 && response.headers.get("retry-after") === "30",
  );

  response = await post("forgot-password", { body: { name: "Tanpa" } });
  check("forgot-password without an email is a 400", response.status === 400);

  response = await post("forgot-password", {
    body: { email: "siapa@example.com" },
    contentType: "text/plain",
  });
  check("forgot-password that is not JSON is a 415", response.status === 415);

  mark = backend.log.length;
  response = await post("reset-password", {
    body: { token: "fresh-token", password: "sandi-baru-123" },
  });
  check(
    "reset-password saves the new password, answers 204 and starts no session",
    response.status === 204 &&
      sessionCookie(response) === null &&
      backendCallsSince(mark) === "/auth/reset-password:200" &&
      Boolean(backend.log.at(-1)?.forwardedFor),
  );

  response = await post("reset-password", {
    body: { token: spentResetToken, password: "sandi-baru-123" },
  });
  json = await response.json();
  check(
    "reset-password returns the backend's own 410 body for a spent link",
    response.status === 410 &&
      json.message ===
        "Tautan ini sudah tidak berlaku atau sudah dipakai. Minta tautan baru.",
  );

  response = await post("reset-password", { body: { token: "fresh-token" } });
  check("reset-password without a password is a 400", response.status === 400);

  response = await post("reset-password", {
    body: { token: "fresh-token", password: "sandi-baru-123" },
    contentType: "text/plain",
  });
  check("reset-password that is not JSON is a 415", response.status === 415);

  // Other
  response = await post("unknown-action");
  check("an unknown action is a 404", response.status === 404);

  response = await fetch(`${app}/api/auth/login`);
  check("GET on a session endpoint is a 405", response.status === 405);

  check(
    "the visitor's IP is forwarded to the backend",
    backend.log
      .filter((entry) => entry.path === "/auth/refresh")
      .every((entry) => entry.forwardedFor),
  );

  // Storefront cache refresh
  const refreshCatalog = ({ cookie, headers } = {}) =>
    fetch(`${app}/api/catalog/refresh`, {
      method: "POST",
      redirect: "manual",
      headers: { ...(cookie ? { cookie } : {}), ...headers },
    });

  mark = backend.log.length;
  response = await refreshCatalog();
  check(
    "catalog refresh without a session is a 401 and asks the backend nothing",
    response.status === 401 && backend.log.length === mark,
  );

  response = await post("login", { body: credentials });

  const buyerCookie = cookiePair(sessionCookie(response));

  mark = backend.log.length;
  response = await refreshCatalog({ cookie: buyerCookie });
  check(
    "catalog refresh by a buyer returns the backend's 403 and keeps the session as it is",
    response.status === 403 &&
      sessionCookie(response) === null &&
      backendCallsSince(mark) === "/admin/sizes:403",
  );

  response = await post("login", {
    body: { ...credentials, email: staffEmail },
  });

  const staffCookie = cookiePair(sessionCookie(response));

  mark = backend.log.length;
  response = await refreshCatalog({ cookie: staffCookie });
  check(
    "catalog refresh by staff is a 204 after one check at the backend",
    response.status === 204 &&
      sessionCookie(response) === null &&
      backendCallsSince(mark) === "/admin/sizes:200",
  );

  mark = backend.log.length;
  response = await refreshCatalog({
    cookie: writeCookie({
      ...readCookie(staffCookie),
      accessToken: "expired",
    }),
  });
  check(
    "catalog refresh with a stale access token returns the backend's 401 without renewing the session",
    response.status === 401 &&
      sessionCookie(response) === null &&
      backendCallsSince(mark) === "/admin/sizes:401",
  );

  mark = backend.log.length;
  response = await refreshCatalog({
    cookie: staffCookie,
    headers: { "sec-fetch-site": "cross-site" },
  });
  check(
    "a cross-site catalog refresh is a 403 and asks the backend nothing",
    response.status === 403 && backend.log.length === mark,
  );

  response = await fetch(`${app}/api/catalog/refresh`);
  check("GET on the catalog refresh is a 405", response.status === 405);

  // Route protection
  const page = (path, cookie) =>
    fetch(`${app}${path}`, {
      redirect: "manual",
      headers: cookie ? { cookie } : {},
    });
  const redirectsTo = (res, path) =>
    res.status >= 300 &&
    res.status < 400 &&
    new URL(res.headers.get("location"), app).pathname === path;

  const nextOf = (res) =>
    new URL(res.headers.get("location") ?? "/", app).searchParams.get("next");

  response = await page("/akun");
  check(
    "/akun without a session redirects to /login?next=/akun",
    redirectsTo(response, "/login") && nextOf(response) === "/akun",
  );

  response = await page("/akun", "session=x");
  check("/akun with a session cookie is served", response.status === 200);

  response = await page("/checkout");
  check(
    "/checkout without a session redirects to /login?next=/checkout",
    redirectsTo(response, "/login") && nextOf(response) === "/checkout",
  );

  response = await page("/checkout", "session=x");
  check("/checkout with a session cookie is served", response.status === 200);

  response = await page("/pesanan/SP26113020D94C86?bayar=1");
  check(
    "/pesanan/… without a session redirects to /login and keeps the query",
    redirectsTo(response, "/login") &&
      nextOf(response) === "/pesanan/SP26113020D94C86?bayar=1",
  );

  response = await page("/pesanan", "session=x");
  check("/pesanan with a session cookie is served", response.status === 200);

  response = await page("/pesanan/SP26113020D94C86?bayar=1", "session=x");
  check("/pesanan/… with a session cookie is served", response.status === 200);

  response = await page("/pembayaran?order=SP26113020D94C86", "session=x");
  check("/pembayaran with a session cookie is served", response.status === 200);

  response = await page("/admin/pesanan", "session=x");
  check(
    "/admin/pesanan with a session cookie is served",
    response.status === 200,
  );

  response = await page("/admin/pesanan/SP26113020D94C86", "session=x");
  check(
    "/admin/pesanan/… with a session cookie is served",
    response.status === 200,
  );

  response = await page("/admin/stok", "session=x");
  check("/admin/stok with a session cookie is served", response.status === 200);

  response = await page("/admin/produk", "session=x");
  check(
    "/admin/produk with a session cookie is served",
    response.status === 200,
  );

  response = await page("/pembayaran?order=SP26113020D94C86");
  check(
    "/pembayaran without a session redirects to /login and keeps the order",
    redirectsTo(response, "/login") &&
      nextOf(response) === "/pembayaran?order=SP26113020D94C86",
  );

  response = await page("/admin/pesanan");
  check(
    "/admin/pesanan without a session redirects to /login",
    redirectsTo(response, "/login") && nextOf(response) === "/admin/pesanan",
  );

  response = await page("/admin/stok");
  check(
    "/admin/stok without a session redirects to /login",
    redirectsTo(response, "/login") && nextOf(response) === "/admin/stok",
  );

  response = await page("/admin/produk");
  check(
    "/admin/produk without a session redirects to /login",
    redirectsTo(response, "/login") && nextOf(response) === "/admin/produk",
  );

  response = await page("/login", "session=x");
  check(
    "/login with a session cookie redirects to /akun",
    redirectsTo(response, "/akun"),
  );

  response = await page("/login?next=/tas", "session=x");
  check(
    "/login?next=/tas with a session cookie redirects to /tas",
    redirectsTo(response, "/tas"),
  );

  response = await page("/login?next=//evil.example/x", "session=x");
  check(
    "/login with a next on another site stays here, at /akun",
    redirectsTo(response, "/akun") &&
      new URL(response.headers.get("location"), app).origin ===
        new URL(app).origin,
  );

  response = await page("/daftar", "session=x");
  check(
    "/daftar with a session cookie redirects to /akun",
    redirectsTo(response, "/akun"),
  );

  const productCalls = (mark) =>
    backend.log
      .slice(mark)
      .filter((entry) => entry.path.startsWith("/products/"));

  response = await page(`/produk/${product.slug}`);
  check("a product page is served without a session", response.status === 200);

  response = await page("/produk/tidak-ada");
  const missingHtml = await response.text();
  check(
    "an unknown product answers 404 with the not-found page and noindex",
    response.status === 404 &&
      missingHtml.includes("Halaman ini") &&
      missingHtml.includes('<meta name="robots" content="noindex"'),
  );

  response = await page(`/produk/${product.id}`);
  check(
    "a product id in place of its slug answers 404",
    response.status === 404,
  );

  mark = backend.log.length;
  response = await page("/produk/Bukan_Slug");
  check(
    "a slug that cannot exist answers 404 without asking the backend",
    response.status === 404 && productCalls(mark).length === 0,
  );

  response = await page(`/produk/${failingProductSlug}`);
  check(
    "a backend error does not turn a product page into a 404",
    response.status === 200,
  );

  response = await fetch(`${app}/produk/tidak-ada`, {
    headers: { "sec-fetch-dest": "empty" },
  });
  check(
    "a request that is not a full page load is left to the page",
    response.status === 200,
  );

  // Forms before hydration
  const cannotBeSentEarly = (html) => {
    const form = html.match(/<form[^>]*>/)?.[0] ?? "";
    const submit = html.match(/<button[^>]*type="submit"[^>]*>/)?.[0] ?? "";

    return /\smethod="post"/.test(form) && /\sdisabled=""/.test(submit);
  };

  response = await page("/login");
  const loginHtml = await response.text();
  check("/login without a session is served", response.status === 200);
  check(
    "the sign-in form in the server's HTML cannot be sent by the browser",
    cannotBeSentEarly(loginHtml),
  );
  check(
    "/login offers Google while the backend has it",
    loginHtml.includes("Lanjut dengan Google"),
  );

  response = await page("/daftar");
  const registerHtml = await response.text();
  check("/daftar without a session is served", response.status === 200);
  check(
    "the sign-up form in the server's HTML cannot be sent by the browser",
    cannotBeSentEarly(registerHtml),
  );
  check(
    "/daftar offers Google while the backend has it",
    registerHtml.includes("Lanjut dengan Google"),
  );

  backend.options.google = false;
  const withoutGoogle = await Promise.all(
    ["/login", "/daftar"].map(async (path) => (await page(path)).text()),
  );
  backend.options.google = true;
  check(
    "/login and /daftar leave Google out while the backend has it off",
    withoutGoogle.every(
      (html) => html.includes("<form") && !/dengan Google/.test(html),
    ),
  );

  response = await page("/oauth-success");
  check("/oauth-success is served", response.status === 200);

  response = await page("/lupa-password");
  const forgotHtml = await response.text();
  check(
    "/lupa-password is served with the email form while the backend sends email",
    response.status === 200 &&
      forgotHtml.includes("Kirim tautan") &&
      !forgotHtml.includes("Minta lewat WhatsApp"),
  );

  response = await page("/atur-password");
  check("/atur-password is served", response.status === 200);
}

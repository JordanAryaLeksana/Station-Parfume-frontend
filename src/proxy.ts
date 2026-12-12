import { NextResponse, type NextRequest } from "next/server";

import { AUTH_PAGES, safeNext } from "@/features/auth/return-to";
import { SESSION_COOKIE } from "@/features/auth/session";
import { isUnknownProduct } from "@/features/catalog/slug";

const PRODUCT_PAGE = "/produk/";

// Route Protection
// An optimistic check: it only looks for the session cookie. The backend still
// verifies the access token on every API call.
export async function proxy(request: NextRequest) {
  const { pathname, search, searchParams } = request.nextUrl;

  if (pathname.startsWith(PRODUCT_PAGE)) {
    const fullPage =
      (request.headers.get("sec-fetch-dest") ?? "document") === "document";

    return fullPage &&
      (await isUnknownProduct(pathname.slice(PRODUCT_PAGE.length)))
      ? NextResponse.rewrite(new URL("/_not-found", request.url))
      : NextResponse.next();
  }

  const hasSession = request.cookies.has(SESSION_COOKIE);
  const isLoginPage = AUTH_PAGES.includes(pathname);

  if (!hasSession && !isLoginPage) {
    const login = new URL("/login", request.url);
    login.searchParams.set("next", pathname + search);
    return NextResponse.redirect(login);
  }

  if (hasSession && isLoginPage) {
    return NextResponse.redirect(
      new URL(safeNext(searchParams.get("next")), request.url),
    );
  }

  return NextResponse.next();
}

// Pages that need a session, the login and sign-up pages, and product pages.
export const config = {
  matcher: [
    "/akun/:path*",
    "/checkout",
    "/pesanan/:path*",
    "/pembayaran",
    "/admin/:path*",
    "/login",
    "/daftar",
    "/produk/:slug",
  ],
};

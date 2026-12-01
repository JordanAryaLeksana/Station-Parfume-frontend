import { NextResponse, type NextRequest } from "next/server";

import { AUTH_PAGES, safeNext } from "@/features/auth/return-to";
import { SESSION_COOKIE } from "@/features/auth/session";

// Route Protection
// An optimistic check: it only looks for the session cookie. The backend still
// verifies the access token on every API call.
export function proxy(request: NextRequest) {
  const hasSession = request.cookies.has(SESSION_COOKIE);
  const { pathname, search, searchParams } = request.nextUrl;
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

// Pages that need a session, plus the login and sign-up pages.
export const config = {
  matcher: [
    "/akun/:path*",
    "/checkout",
    "/pesanan/:path*",
    "/pembayaran",
    "/admin/:path*",
    "/login",
    "/daftar",
  ],
};

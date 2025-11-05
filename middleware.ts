import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(req: NextRequest) {
  const token = req.cookies.get("sg_token")?.value;
  const configured = req.cookies.get("sg_configured")?.value;

  const { pathname } = req.nextUrl;

  // Public route: /auth
  if (pathname.startsWith("/auth")) {
    // If logged in, send to config or dashboard
    if (token && configured === "true") {
      return NextResponse.redirect(new URL("/dashboard", req.url));
    }
    if (token && configured !== "true") {
      return NextResponse.redirect(new URL("/config", req.url));
    }
    return NextResponse.next();
  }

  // Protect /config and /dashboard
  if (pathname.startsWith("/config") || pathname.startsWith("/dashboard")) {
    if (!token) {
      return NextResponse.redirect(new URL("/auth", req.url));
    }
    if (pathname.startsWith("/dashboard") && configured !== "true") {
      return NextResponse.redirect(new URL("/config", req.url));
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/auth/:path*", "/config/:path*", "/dashboard/:path*"],
};

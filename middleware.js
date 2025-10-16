import { NextResponse } from "next/server";

export function middleware(request) {
  const { pathname } = request.nextUrl;

  // Allow clean routing for practitioner and member
  if (pathname === "/practitioner" || pathname === "/practitioner/") {
    return NextResponse.next();
  }
  if (pathname === "/member" || pathname === "/member/") {
    return NextResponse.next();
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/practitioner/:path*", "/member/:path*"],
};

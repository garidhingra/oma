import { NextResponse } from "next/server";
import { createMiddlewareClient } from "@supabase/auth-helpers-nextjs";

export async function middleware(req) {
  const res = NextResponse.next();
  const supabase = createMiddlewareClient({ req, res });

  const {
    data: { session },
  } = await supabase.auth.getSession();

  const pathname = req.nextUrl.pathname;

  // Allow unauthenticated access to these routes
  const publicPaths = ["/", "/login", "/signup"];
  const isPublic = publicPaths.some((p) => pathname.startsWith(p));

  // 🛑 1. Redirect unauthenticated users
  if (!session && !isPublic) {
    const redirectUrl = req.nextUrl.clone();
    redirectUrl.pathname = "/login";
    redirectUrl.searchParams.set("from", pathname);
    return NextResponse.redirect(redirectUrl);
  }

  // ✅ 2. Role-based redirect
  if (session) {
    const role = session.user.user_metadata?.role || "member";

    // clinician / nutritionist / coach → practitioner dashboard
    if (
      ["/", "/login", "/signup", "/member/my-plan"].includes(pathname) &&
      ["clinician", "nutritionist", "coach"].includes(role)
    ) {
      return NextResponse.redirect(
        new URL("/practitioner/dashboard", req.url)
      );
    }

    // member → member dashboard
    if (
      ["/", "/login", "/signup", "/practitioner/dashboard"].includes(pathname) &&
      role === "member"
    ) {
      return NextResponse.redirect(new URL("/member/my-plan", req.url));
    }
  }

  return res;
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|assets).*)",
  ],
};

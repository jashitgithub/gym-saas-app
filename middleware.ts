import { auth } from "@/auth";
import { NextResponse } from "next/server";

export default auth((req) => {
  const { nextUrl, auth: session } = req;
  const isLoggedIn = !!session?.user;

  const isAuthRoute = nextUrl.pathname.startsWith("/login") || 
                      nextUrl.pathname.startsWith("/register");
  const isAdminRoute = nextUrl.pathname.startsWith("/admin");
  const isTrainerRoute = nextUrl.pathname.startsWith("/trainer");
  const isMemberRoute = nextUrl.pathname.startsWith("/member");

  // Redirect authenticated users away from auth pages
  if (isLoggedIn && isAuthRoute) {
    const role = session?.user?.role;
    if (role === "ADMIN") return NextResponse.redirect(new URL("/admin/dashboard", nextUrl));
    if (role === "TRAINER") return NextResponse.redirect(new URL("/trainer/dashboard", nextUrl));
    return NextResponse.redirect(new URL("/member/dashboard", nextUrl));
  }

  // Protect private routes
  if (!isLoggedIn && (isAdminRoute || isTrainerRoute || isMemberRoute)) {
    return NextResponse.redirect(new URL("/login", nextUrl));
  }

  // Role-based access control
  if (isLoggedIn) {
    const role = session?.user?.role;
    if (isAdminRoute && role !== "ADMIN") {
      return NextResponse.redirect(new URL("/unauthorized", nextUrl));
    }
    if (isTrainerRoute && role !== "TRAINER" && role !== "ADMIN") {
      return NextResponse.redirect(new URL("/unauthorized", nextUrl));
    }
  }

  return NextResponse.next();
});

export const config = {
  matcher: [
    "/((?!api|_next/static|_next/image|favicon.ico|.*\\.png$).*)",
  ],
};

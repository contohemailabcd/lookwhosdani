import { NextRequest, NextResponse } from "next/server";

export function middleware(request: NextRequest) {
  // Middleware diaktifkan tetapi tidak melakukan blocking untuk saat ini
  return NextResponse.next();
}

// Jika error masih terjadi, comment config ini
export const config = {
  matcher: ["/dashboard/:path*"],
};

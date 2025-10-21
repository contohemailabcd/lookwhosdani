import { createClient } from "@supabase/supabase-js";
import { NextRequest, NextResponse } from "next/server";

export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  const requestUrl = new URL(request.url);
  const code = requestUrl.searchParams.get("code");

  if (code) {
    try {
      const supabase = createClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL || "",
        process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || ""
      );

      const { error } = await supabase.auth.exchangeCodeForSession(code);

      if (!error) {
        // Redirect ke dashboard setelah login berhasil
        return NextResponse.redirect(new URL("/dashboard", requestUrl.origin));
      }
    } catch (err) {
      console.error("Auth callback error:", err);
    }
  }

  // Redirect ke login jika ada error
  return NextResponse.redirect(
    new URL("/login?error=auth_failed", requestUrl.origin)
  );
}

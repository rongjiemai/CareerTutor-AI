import { NextResponse, type NextRequest } from "next/server";
import { createServerSupabaseClient } from "@/lib/supabase/server";

export async function GET(request: NextRequest) {
  const code = request.nextUrl.searchParams.get("code");
  const next = request.nextUrl.searchParams.get("next") ?? "/dashboard";
  const destination = new URL(next, request.url);
  if (destination.origin !== request.nextUrl.origin) return new Response("Invalid redirect", { status: 400 });

  const supabase = await createServerSupabaseClient();
  if (!supabase) return NextResponse.redirect(new URL("/login?error=configuration", request.url));

  if (code) {
    const { error } = await supabase.auth.exchangeCodeForSession(code);
    if (!error) return NextResponse.redirect(destination);
  }

  return NextResponse.redirect(new URL("/login?error=confirmation", request.url));
}

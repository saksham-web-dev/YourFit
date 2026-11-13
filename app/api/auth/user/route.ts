import { createServerSupabaseClient } from "@/lib/supabase/server";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    const supabase = await createServerSupabaseClient();
    const { data: { user }, error } = await supabase.auth.getUser();

    if (error || !user) {
      return NextResponse.json({ user: null }, { status: 401 });
    }

    const { data: profile } = await supabase
      .from("profiles")
      .select("id, email, full_name, avatar_url, currency")
      .eq("id", user.id)
      .single();

    return NextResponse.json({
      user: {
        id: user.id,
        email: user.email,
        fullName: profile?.full_name || user.user_metadata?.full_name || null,
        avatarUrl: profile?.avatar_url || user.user_metadata?.avatar_url || null,
        currency: profile?.currency || "INR",
      },
    });
  } catch (error) {
    // Handle prerendering case gracefully
    if (error instanceof Error && error.message.includes("cookies")) {
      return NextResponse.json({ user: null }, { status: 200 });
    }
    console.error("Get user error:", error);
    return NextResponse.json({ user: null }, { status: 500 });
  }
}
import { createAdminSupabaseClient } from "@/lib/supabase/admin";
import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { email, password, fullName } = body;

    if (!email || !password) {
      return NextResponse.json(
        { error: "Email and password are required" },
        { status: 400 }
      );
    }

    if (password.length < 8) {
      return NextResponse.json(
        { error: "Password must be at least 8 characters" },
        { status: 400 }
      );
    }

    const admin = createAdminSupabaseClient();

    const { data: authData, error: authError } = await admin.auth.admin.createUser({
      email,
      password,
      email_confirm: true,
      user_metadata: { full_name: fullName || "" },
    });

    if (authError) {
      if (authError.message.includes("already registered")) {
        return NextResponse.json(
          { error: "An account with this email already exists" },
          { status: 400 }
        );
      }
      return NextResponse.json(
        { error: authError.message },
        { status: 400 }
      );
    }

    const user = authData.user;

    const { error: profileError } = await admin
      .from("profiles")
      .upsert({
        id: user.id,
        email: user.email!,
        full_name: fullName || null,
        currency: "INR",
      }, { onConflict: "id" });

    if (profileError) {
      console.error("Profile creation error:", profileError);
    }

    await Promise.all([
      admin.from("body_profiles").upsert({ user_id: user.id }, { onConflict: "user_id" }),
      admin.from("fit_preferences").upsert({ user_id: user.id }, { onConflict: "user_id" }),
    ]);

    return NextResponse.json({
      user: {
        id: user.id,
        email: user.email,
        fullName: fullName,
      },
    });
  } catch (error) {
    console.error("Signup error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
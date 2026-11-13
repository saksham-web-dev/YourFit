"use server";

import { createAdminSupabaseClient } from "@/lib/supabase/admin";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

export async function signupAction(formData: FormData) {
  const email = formData.get("email") as string;
  const password = formData.get("password") as string;
  const fullName = formData.get("fullName") as string;

  if (!email || !password) {
    return { error: "Email and password are required" };
  }

  if (password.length < 8) {
    return { error: "Password must be at least 8 characters" };
  }

  const admin = createAdminSupabaseClient();

  let authData: { user: { id: string; email: string | null } } | null = null;
  let authError: { message: string } | null = null;
  try {
    const result = await admin.auth.admin.createUser({
      email,
      password,
      email_confirm: true,
      user_metadata: { full_name: fullName || "" },
    });
    authData = result.data as { user: { id: string; email: string | null } };
    authError = result.error as { message: string } | null;
  } catch (err: unknown) {
    console.error("Signup createUser error:", err);
    return { error: "Signup failed. Please try again." };
  }

  if (authError) {
    if (authError.message.includes("already registered")) {
      return { error: "An account with this email already exists" };
    }
    return { error: authError.message };
  }

  const user = authData?.user;
  if (!user) {
    return { error: "Failed to create user account" };
  }

  // Establish session via cookie-aware server client so auth cookies are persisted
  const supabase = await createServerSupabaseClient();
  let signInError: { message: string } | null = null;
  try {
    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });
    signInError = error;
  } catch (err: unknown) {
    console.error("Signup signIn error:", err);
    signInError = { message: "Sign-in failed" };
  }

  if (signInError) {
    // Email confirmation may be required; session not immediately available.
    // Account still exists — create profile data so it is ready on confirmed sign-in.
    try {
      await Promise.all([
        admin.from("profiles").upsert({
          id: user.id,
          email: user.email!,
          full_name: fullName || null,
          currency: "INR",
        }, { onConflict: "id" }),
        admin.from("body_profiles").upsert({ user_id: user.id }, { onConflict: "user_id" }),
        admin.from("fit_preferences").upsert({ user_id: user.id }, { onConflict: "user_id" }),
      ]);
    } catch (profileErr: unknown) {
      console.error("Profile creation error:", profileErr);
    }
    revalidatePath("/");
    return { error: "Account created. Please confirm your email before signing in." };
  }

  // Session established; create profile data
  try {
    await Promise.all([
      admin.from("profiles").upsert({
        id: user.id,
        email: user.email!,
        full_name: fullName || null,
        currency: "INR",
      }, { onConflict: "id" }),
      admin.from("body_profiles").upsert({ user_id: user.id }, { onConflict: "user_id" }),
      admin.from("fit_preferences").upsert({ user_id: user.id }, { onConflict: "user_id" }),
    ]);
  } catch (profileErr: unknown) {
    console.error("Profile creation error:", profileErr);
  }

  revalidatePath("/");
  redirect("/dashboard");
}

export async function loginAction(formData: FormData) {
  const email = formData.get("email") as string;
  const password = formData.get("password") as string;

  if (!email || !password) {
    return { error: "Email and password are required" };
  }

  const admin = createAdminSupabaseClient();

  let error: { message: string } | null = null;
  try {
    const result = await admin.auth.signInWithPassword({
      email,
      password,
    });
    error = result.error as { message: string } | null;
  } catch (err: unknown) {
    console.error("Login error:", err);
    return { error: "Login failed. Please try again." };
  }

  if (error) {
    return { error: "Invalid email or password" };
  }

  revalidatePath("/");
  redirect("/dashboard");
}

export async function logoutAction() {
  const admin = createAdminSupabaseClient();

  try {
    await admin.auth.signOut();
  } catch (err: unknown) {
    console.error("Logout error:", err);
  }

  revalidatePath("/");
  redirect("/auth/login");
}

export async function resetPasswordAction(formData: FormData) {
  const email = formData.get("email") as string;

  if (!email) {
    return { error: "Email is required" };
  }

  const admin = createAdminSupabaseClient();

  let error: { message: string } | null = null;
  try {
    const result = await admin.auth.admin.generateLink({
      type: "recovery",
      email,
    });
    error = result.error as { message: string } | null;
  } catch (err: unknown) {
    console.error("Reset password error:", err);
    return { error: "Reset password failed. Please try again." };
  }

  if (error) {
    return { error: error.message };
  }

  return { success: true };
}

export async function updatePasswordAction(formData: FormData) {
  const password = formData.get("password") as string;
  const confirmPassword = formData.get("confirmPassword") as string;

  if (password !== confirmPassword) {
    return { error: "Passwords do not match" };
  }

  if (password.length < 8) {
    return { error: "Password must be at least 8 characters" };
  }

  const admin = createAdminSupabaseClient();

  let user: { id: string } | null = null;
  try {
    const result = await admin.auth.getUser();
    user = result.data?.user as { id: string } | null;
  } catch (err: unknown) {
    console.error("Get user error:", err);
    return { error: "Update failed. Please try again." };
  }

  if (!user) {
    return { error: "Not authenticated" };
  }

  let updateError: { message: string } | null = null;
  try {
    const result = await admin.auth.admin.updateUserById(user.id, {
      password,
    });
    updateError = result.error as { message: string } | null;
  } catch (err: unknown) {
    console.error("Update password error:", err);
    return { error: "Password update failed. Please try again." };
  }

  if (updateError) {
    return { error: updateError.message };
  }

  revalidatePath("/");
  redirect("/dashboard");
}

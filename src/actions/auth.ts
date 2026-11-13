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

  const { data: authData, error: authError } = await admin.auth.admin.createUser({
    email,
    password,
    email_confirm: true,
    user_metadata: { full_name: fullName || "" },
  });

  if (authError) {
    if (authError.message.includes("already registered")) {
      return { error: "An account with this email already exists" };
    }
    return { error: authError.message };
  }

  const user = authData.user;

  // Establish session via cookie-aware server client so auth cookies are persisted
  const supabase = await createServerSupabaseClient();
  const { error: signInError } = await supabase.auth.signInWithPassword({
    email,
    password,
  });

  if (signInError) {
    // Email confirmation may be required; session not immediately available.
    // Account still exists — create profile data so it is ready on confirmed sign-in.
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
    revalidatePath("/");
    return { error: "Account created. Please confirm your email before signing in." };
  }

  // Session established; create profile data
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

  const { error } = await admin.auth.signInWithPassword({
    email,
    password,
  });

  if (error) {
    return { error: "Invalid email or password" };
  }

  revalidatePath("/");
  redirect("/dashboard");
}

export async function logoutAction() {
  const admin = createAdminSupabaseClient();
  await admin.auth.signOut();
  revalidatePath("/");
  redirect("/auth/login");
}

export async function resetPasswordAction(formData: FormData) {
  const email = formData.get("email") as string;

  if (!email) {
    return { error: "Email is required" };
  }

  const admin = createAdminSupabaseClient();

  const { error } = await admin.auth.admin.generateLink({
    type: "recovery",
    email,
  });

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
  const { data: { user } } = await admin.auth.getUser();

  if (!user) {
    return { error: "Not authenticated" };
  }

  const { error } = await admin.auth.admin.updateUserById(user.id, {
    password,
  });

  if (error) {
    return { error: error.message };
  }

  revalidatePath("/");
  redirect("/dashboard");
}
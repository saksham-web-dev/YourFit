"use server";

import { createServerSupabaseClient } from "@/lib/supabase/server";
import { createAdminSupabaseClient } from "@/lib/supabase/admin";
import { revalidatePath } from "next/cache";
import type { FitPreference } from "@/lib/types";

export async function saveFitPreferencesAction(formData: FormData) {
  const supabase = await createServerSupabaseClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    return { error: "Not authenticated" };
  }

  const defaultFit = formData.get("default_fit") as FitPreference;
  const categoryPrefs: Record<string, FitPreference> = {};

  for (const [key, value] of formData.entries()) {
    if (key.startsWith("category_")) {
      const category = key.replace("category_", "");
      categoryPrefs[category] = value as FitPreference;
    }
  }

  const admin = createAdminSupabaseClient();

  const { error } = await admin
    .from("fit_preferences")
    .upsert({
      user_id: user.id,
      default_fit: defaultFit || "regular",
      category_preferences: categoryPrefs,
    }, { onConflict: "user_id" });

  if (error) {
    return { error: error.message };
  }

  revalidatePath("/profile/preferences");
  revalidatePath("/dashboard");
  return { success: true };
}

export async function getFitPreferencesAction() {
  const supabase = await createServerSupabaseClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    return { error: "Not authenticated" };
  }

  const admin = createAdminSupabaseClient();
  const { data, error } = await admin
    .from("fit_preferences")
    .select("*")
    .eq("user_id", user.id)
    .single();

  if (error) {
    return { error: error.message };
  }

  return {
    preferences: data ? {
      defaultFit: data.default_fit,
      categoryPreferences: data.category_preferences || {},
    } : {
      defaultFit: "regular" as FitPreference,
      categoryPreferences: {},
    },
  };
}
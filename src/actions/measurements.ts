"use server";

import { createServerSupabaseClient } from "@/lib/supabase/server";
import { createAdminSupabaseClient } from "@/lib/supabase/admin";
import { revalidatePath } from "next/cache";
import type { BodyMeasurements } from "@/lib/types";

export async function saveMeasurementsAction(formData: FormData) {
  const supabase = await createServerSupabaseClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    return { error: "Not authenticated" };
  }

  const measurements: Partial<BodyMeasurements> = {
    height: formData.get("height") ? parseFloat(formData.get("height") as string) : undefined,
    weight: formData.get("weight") ? parseFloat(formData.get("weight") as string) : undefined,
    chest: formData.get("chest") ? parseFloat(formData.get("chest") as string) : undefined,
    waist: formData.get("waist") ? parseFloat(formData.get("waist") as string) : undefined,
    hips: formData.get("hips") ? parseFloat(formData.get("hips") as string) : undefined,
    shoulderWidth: formData.get("shoulderWidth") ? parseFloat(formData.get("shoulderWidth") as string) : undefined,
    neck: formData.get("neck") ? parseFloat(formData.get("neck") as string) : undefined,
    sleeveLength: formData.get("sleeveLength") ? parseFloat(formData.get("sleeveLength") as string) : undefined,
    inseam: formData.get("inseam") ? parseFloat(formData.get("inseam") as string) : undefined,
    unit: (formData.get("unit") as "cm" | "in") || "cm",
  };

  const admin = createAdminSupabaseClient();

  const updateData: Record<string, string | number> = { user_id: user.id };
  const fieldMap: Record<string, string> = {
    height: "height_cm",
    weight: "weight_kg",
    chest: "chest_cm",
    waist: "waist_cm",
    hips: "hips_cm",
    shoulderWidth: "shoulder_width_cm",
    neck: "neck_cm",
    sleeveLength: "sleeve_length_cm",
    inseam: "inseam_cm",
  };

  for (const [key, value] of Object.entries(measurements)) {
    if (key === "unit") {
      updateData.unit_preference = value;
    } else if (value !== undefined && fieldMap[key]) {
      updateData[fieldMap[key]] = value;
    }
  }

  const { error } = await admin
    .from("body_profiles")
    .upsert(updateData, { onConflict: "user_id" });

  if (error) {
    return { error: error.message };
  }

  revalidatePath("/profile/measurements");
  revalidatePath("/dashboard");
  return { success: true };
}

export async function getMeasurementsAction() {
  const supabase = await createServerSupabaseClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    return { error: "Not authenticated" };
  }

  const admin = createAdminSupabaseClient();
  const { data, error } = await admin
    .from("body_profiles")
    .select("*")
    .eq("user_id", user.id)
    .single();

  if (error) {
    return { error: error.message };
  }

  return {
    measurements: data ? {
      height: data.height_cm,
      weight: data.weight_kg,
      chest: data.chest_cm,
      waist: data.waist_cm,
      hips: data.hips_cm,
      shoulderWidth: data.shoulder_width_cm,
      neck: data.neck_cm,
      sleeveLength: data.sleeve_length_cm,
      inseam: data.inseam_cm,
      unit: data.unit_preference,
    } : {
      height: undefined,
      weight: undefined,
      chest: undefined,
      waist: undefined,
      hips: undefined,
      shoulderWidth: undefined,
      neck: undefined,
      sleeveLength: undefined,
      inseam: undefined,
      unit: "cm" as const,
    },
  };
}
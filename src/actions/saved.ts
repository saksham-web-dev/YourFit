"use server";

import { createServerSupabaseClient } from "@/lib/supabase/server";
import { createAdminSupabaseClient } from "@/lib/supabase/admin";
import { revalidatePath } from "next/cache";

export async function saveProductAction(formData: FormData) {
  const supabase = await createServerSupabaseClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    return { error: "Not authenticated" };
  }

  const productId = formData.get("productId") as string;
  const action = formData.get("action") as "save" | "unsave";

  if (!productId) {
    return { error: "Product ID required" };
  }

  const admin = createAdminSupabaseClient();

  if (action === "save") {
    const { error } = await admin
      .from("saved_products")
      .upsert({ user_id: user.id, product_id: productId }, { onConflict: "user_id,product_id" });
    if (error) return { error: error.message };
  } else {
    const { error } = await admin
      .from("saved_products")
      .delete()
      .eq("user_id", user.id)
      .eq("product_id", productId);
    if (error) return { error: error.message };
  }

  revalidatePath("/saved");
  revalidatePath("/dashboard");
  return { success: true };
}

export async function getSavedProductsAction() {
  const supabase = await createServerSupabaseClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    return { error: "Not authenticated" };
  }

  const admin = createAdminSupabaseClient();
  const { data, error } = await admin
    .from("saved_products")
    .select(`
      product_id,
      created_at,
      products (
        id, name, brand, price_minor_units, currency, category, platform, image_url, recommended_size, confidence
      )
    `)
    .eq("user_id", user.id)
    .order("created_at", { ascending: false });

  if (error) {
    return { error: error.message };
  }

  return { savedProducts: data || [] };
}
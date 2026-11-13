"use server";

import { createAdminSupabaseClient } from "@/lib/supabase/admin";

export interface MockProduct {
  id: string;
  brand_id: string;
  platform_id: string;
  category_id: string;
  external_id: string;
  name: string;
  slug: string;
  description: string | null;
  image_url: string | null;
  product_url: string;
  price_minor_units: number;
  currency: string;
  available_sizes: string[];
  is_active: boolean;
  data_source: "mock";
  last_verified_at: string | null;
  brand?: { name: string; slug: string };
  platform?: { name: string; slug: string };
  category?: { name: string; slug: string; displayName: string };
  sizeCharts?: { size: string; measurements: Record<string, number> }[];
}

export async function getProductsAction(filters: {
  category?: string;
  brand?: string;
  platform?: string;
  priceMin?: number;
  priceMax?: number;
  size?: string;
  search?: string;
  page?: number;
  limit?: number;
  sortBy?: string;
} = {}): Promise<{ products: MockProduct[]; total: number }> {
  const admin = createAdminSupabaseClient();

  let query = admin
    .from("products")
    .select(`
      *,
      brand:brands(name, slug),
      platform:shopping_platforms(name, slug),
      category:clothing_categories(name, slug, display_name),
      sizeCharts(size, measurements)
    `, { count: "exact" })
    .eq("is_active", true)
    .eq("data_source", "mock");

  if (filters.category) {
    query = query.eq("category_id", filters.category);
  }
  if (filters.brand) {
    query = query.eq("brand_id", filters.brand);
  }
  if (filters.platform) {
    query = query.eq("platform_id", filters.platform);
  }
  if (filters.priceMin) {
    query = query.gte("price_minor_units", filters.priceMin);
  }
  if (filters.priceMax) {
    query = query.lte("price_minor_units", filters.priceMax);
  }
  if (filters.size) {
    query = query.contains("available_sizes", [filters.size]);
  }
  if (filters.search) {
    query = query.ilike("name", `%${filters.search}%`);
  }

  const page = filters.page || 1;
  const limit = filters.limit || 12;
  const from = (page - 1) * limit;
  const to = from + limit - 1;

  query = query.range(from, to);

  if (filters.sortBy === "price_asc") {
    query = query.order("price_minor_units", { ascending: true });
  } else if (filters.sortBy === "price_desc") {
    query = query.order("price_minor_units", { ascending: false });
  } else if (filters.sortBy === "newest") {
    query = query.order("created_at", { ascending: false });
  } else {
    query = query.order("created_at", { ascending: false });
  }

  const { data, error, count } = await query;

  if (error) {
    return { products: [], total: 0 };
  }

  return { products: (data as MockProduct[]) || [], total: count || 0 };
}

export async function getProductByIdAction(id: string): Promise<MockProduct | null> {
  const admin = createAdminSupabaseClient();

  const { data, error } = await admin
    .from("products")
    .select(`
      *,
      brand:brands(name, slug),
      platform:shopping_platforms(name, slug),
      category:clothing_categories(name, slug, display_name),
      sizeCharts(size, measurements)
    `)
    .eq("id", id)
    .eq("is_active", true)
    .single();

  if (error || !data) return null;
  return data as MockProduct;
}

export async function getCategoriesAction() {
  const admin = createAdminSupabaseClient();
  const { data } = await admin
    .from("clothing_categories")
    .select("*")
    .order("sort_order");
  return data || [];
}

export async function getBrandsAction() {
  const admin = createAdminSupabaseClient();
  const { data } = await admin.from("brands").select("*").order("name");
  return data || [];
}

export async function getPlatformsAction() {
  const admin = createAdminSupabaseClient();
  const { data } = await admin.from("shopping_platforms").select("*").eq("is_active", true).order("name");
  return data || [];
}
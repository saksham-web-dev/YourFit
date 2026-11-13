export interface Profile {
  id: string;
  email: string;
  full_name: string | null;
  avatar_url: string | null;
  currency: "INR" | "USD" | "EUR" | "GBP";
  created_at: string;
  updated_at: string;
}

export interface User {
  id: string;
  email: string;
  fullName?: string | null;
  name?: string | null;
  avatarUrl?: string | null;
  currency?: string;
}

export interface BodyProfile {
  id: string;
  user_id: string;
  height_cm: number | null;
  weight_kg: number | null;
  chest_cm: number | null;
  waist_cm: number | null;
  hips_cm: number | null;
  shoulder_width_cm: number | null;
  neck_cm: number | null;
  sleeve_length_cm: number | null;
  inseam_cm: number | null;
  unit_preference: "cm" | "in";
  created_at: string;
  updated_at: string;
}

export interface FitPreference {
  id: string;
  user_id: string;
  default_fit: "slim" | "regular" | "relaxed" | "oversized";
  category_preferences: Record<string, "slim" | "regular" | "relaxed" | "oversized">;
  created_at: string;
  updated_at: string;
}

export interface Brand {
  id: string;
  name: string;
  slug: string;
  logo_url: string | null;
  website_url: string | null;
  created_at: string;
}

export interface ShoppingPlatform {
  id: string;
  name: string;
  slug: string;
  logo_url: string | null;
  base_url: string;
  is_active: boolean;
  created_at: string;
}

export interface ClothingCategory {
  id: string;
  name: string;
  slug: string;
  display_name: string;
  description: string | null;
  icon_name: string | null;
  required_body_measurements: string[];
  base_ease_allowance: Record<string, { min: number; max: number }>;
  measurement_weights: Record<string, number>;
  typical_fabric_stretch: string;
  typical_cut: string;
  sort_order: number;
  created_at: string;
}

export interface Product {
  id: string;
  brand_id: string;
  platform_id: string;
  category_id: string;
  external_id: string | null;
  name: string;
  slug: string;
  description: string | null;
  image_url: string | null;
  product_url: string;
  price_minor_units: number;
  currency: string;
  available_sizes: string[];
  is_active: boolean;
  data_source: string;
  last_verified_at: string | null;
  created_at: string;
  updated_at: string;
}

export interface SizeChart {
  id: string;
  product_id: string;
  size: string;
  measurements: Record<string, number>;
  created_at: string;
}

export interface GarmentMeasurement {
  id: string;
  product_id: string;
  size: string;
  measurement_type: string;
  value_cm: number;
  tolerance_cm: number;
  created_at: string;
}

export interface Recommendation {
  id: string;
  user_id: string;
  product_id: string;
  recommended_size: string | null;
  confidence_level: "high" | "medium" | "low" | "insufficient";
  explanation: string;
  missing_measurements: string[];
  deviation_scores: Record<string, number>;
  target_garment_measurements: Record<string, number>;
  created_at: string;
}

export interface SavedProduct {
  id: string;
  user_id: string;
  product_id: string;
  created_at: string;
}

export interface FitFeedback {
  id: string;
  user_id: string;
  product_id: string;
  purchased_size: string;
  fit_rating: number;
  fit_notes: string | null;
  created_at: string;
}

export interface AffiliateClick {
  id: string;
  user_id: string | null;
  product_id: string;
  platform_id: string;
  clicked_at: string;
}
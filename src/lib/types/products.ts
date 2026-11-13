export interface Product {
  id: string;
  brandId: string;
  platformId: string;
  categoryId: string;
  name: string;
  slug: string;
  description: string | null;
  imageUrl: string | null;
  productUrl: string;
  priceMinorUnits: number;
  currency: string;
  availableSizes: string[];
  isActive: boolean;
  dataSource: "mock" | "api" | "feed";
  lastVerifiedAt: string | null;
  createdAt: string;
  updatedAt: string;
  brand?: Brand;
  platform?: ShoppingPlatform;
  category?: ClothingCategory;
  sizeCharts?: ProductSizeChart[];
}

export interface Brand {
  id: string;
  name: string;
  slug: string;
  logoUrl: string | null;
  websiteUrl: string | null;
}

export interface ShoppingPlatform {
  id: string;
  name: string;
  slug: string;
  logoUrl: string | null;
  baseUrl: string;
  isActive: boolean;
}

export interface ClothingCategory {
  id: string;
  name: string;
  slug: string;
  displayName: string;
  description: string | null;
  iconName: string | null;
  requiredBodyMeasurements: string[];
  optionalBodyMeasurements: string[];
  baseEaseAllowance: Record<string, { min: number; max: number }>;
  measurementWeights: Record<string, number>;
  typicalFabricStretch: string;
  typicalCut: string;
  garmentMeasurementKeys: string[];
  bodyToGarmentKeyMap: Record<string, string>;
  sortOrder: number;
}

export interface ProductSizeChart {
  id: string;
  productId: string;
  size: string;
  measurements: Record<string, number>;
  createdAt: string;
}

export interface GarmentMeasurement {
  id: string;
  productId: string;
  size: string;
  measurementType: string;
  valueCm: number;
  toleranceCm: number;
  createdAt: string;
}

export interface ProductFilters {
  category?: string;
  brand?: string;
  platform?: string;
  priceMin?: number;
  priceMax?: number;
  size?: string;
  fitPreference?: string;
  search?: string;
  page?: number;
  limit?: number;
  sortBy?: "price_asc" | "price_desc" | "newest" | "popularity";
}

export interface PaginatedProducts {
  products: Product[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}
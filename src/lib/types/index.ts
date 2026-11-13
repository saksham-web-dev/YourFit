export type {
  MeasurementUnit,
  BodyMeasurements,
  FitPreference,
  ProductSizeChart,
  CategoryConfig,
} from "./measurements";

export type {
  Product,
  Brand,
  ShoppingPlatform,
  ClothingCategory,
  ProductSizeChart as ProductSizeChartType,
  GarmentMeasurement,
  ProductFilters,
  PaginatedProducts,
} from "./products";

export type {
  ConfidenceLevel,
  SizeDeviation,
  RecommendationResult,
  RecommendationInput,
  CachedRecommendation,
} from "./recommendations";

export type {
  Profile,
  BodyProfile,
  FitPreference as FitPreferenceDB,
  Brand as BrandDB,
  ShoppingPlatform as ShoppingPlatformDB,
  ClothingCategory as ClothingCategoryDB,
  Product as ProductDB,
  SizeChart,
  GarmentMeasurement as GarmentMeasurementDB,
  Recommendation as RecommendationDB,
  SavedProduct,
  FitFeedback,
  AffiliateClick,
  User,
} from "./database";
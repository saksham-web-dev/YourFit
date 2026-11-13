export type ConfidenceLevel = "high" | "medium" | "low" | "insufficient";

export interface SizeDeviation {
  size: string;
  totalWeightedDeviation: number;
  measurementDeviations: Record<string, {
    target: number;
    actual: number;
    deviation: number;
    weight: number;
    weightedDeviation: number;
  }>;
  missingCriticalMeasurements: string[];
  missingOptionalMeasurements: string[];
}

export interface RecommendationResult {
  recommendedSize: string | null;
  confidence: ConfidenceLevel;
  explanation: string;
  missingMeasurements: string[];
  sizeDeviations: SizeDeviation[];
  targetGarmentMeasurements: Record<string, number>;
  dataQualityScore: number;
}

export interface RecommendationInput {
  userMeasurements: BodyMeasurements;
  fitPreference: FitPreference;
  categorySlug: string;
  sizeChart: ProductSizeChart[];
  productFabricStretch?: "none" | "low" | "medium" | "high";
  productCutType?: "fitted" | "regular" | "relaxed";
}

export interface CachedRecommendation {
  id: string;
  userId: string;
  productId: string;
  recommendedSize: string | null;
  confidenceLevel: ConfidenceLevel;
  explanation: string;
  missingMeasurements: string[];
  deviationScores: Record<string, number>;
  targetGarmentMeasurements: Record<string, number>;
  createdAt: string;
}

import type { BodyMeasurements, FitPreference, ProductSizeChart } from "./measurements";
"use server";

import { createServerSupabaseClient } from "@/lib/supabase/server";
import { createAdminSupabaseClient } from "@/lib/supabase/admin";
import { normalizeToCm } from "@/lib/utils/measurements";
import { CATEGORY_CONFIGS } from "@/lib/constants/categories";
import { FIT_PREFERENCE_EASE_ADJUSTMENTS, FABRIC_STRETCH_COMPENSATION, CUT_TYPE_COMPENSATION } from "@/lib/constants/measurements";
import type { BodyMeasurements, FitPreference, ProductSizeChart, RecommendationResult, CategoryConfig } from "@/lib/types";

interface ProductCategory {
  slug: string;
  typical_fabric_stretch: "none" | "low" | "medium" | "high";
  typical_cut: "fitted" | "regular" | "relaxed";
}

interface ProductWithCategory {
  category: ProductCategory;
  sizeCharts: { size: string; measurements: Record<string, number> }[];
}

interface MeasurementDeviation {
  target: number;
  actual: number;
  deviation: number;
  weight: number;
  weightedDeviation: number;
}

interface SizeDeviationWithMeasurements {
  size: string;
  totalWeightedDeviation: number;
  measurementDeviations: Record<string, MeasurementDeviation>;
  missingCriticalMeasurements: string[];
  missingOptionalMeasurements: string[];
}

type BestSize = SizeDeviationWithMeasurements;
type ViableSize = SizeDeviationWithMeasurements;

interface CategoryConfigWithMap extends CategoryConfig {
  bodyToGarmentKeyMap: Record<string, string>;
}

export async function getRecommendationAction(productId: string): Promise<RecommendationResult | { error: string }> {
  const supabase = await createServerSupabaseClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    return { error: "Not authenticated" };
  }

  const admin = createAdminSupabaseClient();

  const [userMeasurementsResult, userPrefsResult, productResult] = await Promise.all([
    admin.from("body_profiles").select("*").eq("user_id", user.id).single(),
    admin.from("fit_preferences").select("*").eq("user_id", user.id).single(),
    admin
      .from("products")
      .select(`
        *,
        category:clothing_categories(*),
        sizeCharts(size, measurements)
      `)
      .eq("id", productId)
      .eq("is_active", true)
      .single(),
  ]);

  if (userMeasurementsResult.error || !userMeasurementsResult.data) {
    return { error: "No body measurements found. Please add your measurements first." };
  }

  if (productResult.error || !productResult.data) {
    return { error: "Product not found" };
  }

  const userMeasurements = userMeasurementsResult.data;
  const userPrefs = userPrefsResult.data || { default_fit: "regular", category_preferences: {} };
  const product = productResult.data as ProductWithCategory;

  const categoryConfig = CATEGORY_CONFIGS[product.category.slug];
  if (!categoryConfig) {
    return { error: "Category not supported" };
  }

  const categoryFit = userPrefs.category_preferences?.[product.category.slug] || userPrefs.default_fit || "regular";

  const measurementsCm: BodyMeasurements = {
    height: userMeasurements.height_cm,
    weight: userMeasurements.weight_kg,
    chest: userMeasurements.chest_cm,
    waist: userMeasurements.waist_cm,
    hips: userMeasurements.hips_cm,
    shoulderWidth: userMeasurements.shoulder_width_cm,
    neck: userMeasurements.neck_cm,
    sleeveLength: userMeasurements.sleeve_length_cm,
    inseam: userMeasurements.inseam_cm,
    unit: "cm",
  };

  const sizeChart: ProductSizeChart[] = product.sizeCharts?.map((sc) => ({
    size: sc.size,
    measurements: sc.measurements,
  })) || [];

  if (sizeChart.length === 0) {
    return {
      recommendedSize: null,
      confidence: "insufficient",
      explanation: "This product does not have a size chart available.",
      missingMeasurements: [],
      sizeDeviations: [],
      targetGarmentMeasurements: {},
      dataQualityScore: 0,
    };
  }

  const result = calculateRecommendation({
    userMeasurements: measurementsCm,
    fitPreference: categoryFit as FitPreference,
    categorySlug: product.category.slug,
    sizeChart,
    productFabricStretch: product.category.typical_fabric_stretch,
    productCutType: product.category.typical_cut,
  });

  await admin.from("recommendations").upsert({
    user_id: user.id,
    product_id: productId,
    recommended_size: result.recommendedSize,
    confidence_level: result.confidence,
    explanation: result.explanation,
    missing_measurements: result.missingMeasurements,
    deviation_scores: Object.fromEntries(
      Object.entries(result.sizeDeviations[0]?.measurementDeviations || {}).map(([k, v]) => [k, v.weightedDeviation])
    ),
    target_garment_measurements: result.targetGarmentMeasurements,
  }, { onConflict: "user_id,product_id" });

  return result;
}

function calculateRecommendation(input: {
  userMeasurements: BodyMeasurements;
  fitPreference: FitPreference;
  categorySlug: string;
  sizeChart: ProductSizeChart[];
  productFabricStretch?: "none" | "low" | "medium" | "high";
  productCutType?: "fitted" | "regular" | "relaxed";
}): RecommendationResult {
  const category = CATEGORY_CONFIGS[input.categorySlug] as CategoryConfigWithMap;
  if (!category) {
    return insufficientResult("Unknown category");
  }

  const userMeasurementsCm = normalizeToCm(input.userMeasurements);
  const missingCritical = category.requiredBodyMeasurements.filter(
    (m) => userMeasurementsCm[m] === undefined
  );

  if (missingCritical.length > 0) {
    return {
      recommendedSize: null,
      confidence: "insufficient",
      explanation: `Missing required body measurements: ${missingCritical.join(", ")}. Please add these to your profile for accurate recommendations.`,
      missingMeasurements: missingCritical,
      sizeDeviations: [],
      targetGarmentMeasurements: {},
      dataQualityScore: 0,
    };
  }

  const targetGarmentMeasurements: Record<string, number> = {};
  const fitAdjustments = FIT_PREFERENCE_EASE_ADJUSTMENTS[input.categorySlug]?.[input.fitPreference] || {};

  for (const bodyKey of [...category.requiredBodyMeasurements, ...category.optionalBodyMeasurements]) {
    const bodyValue = userMeasurementsCm[bodyKey];
    if (bodyValue === undefined) continue;

    const easeRange = category.baseEaseAllowance[bodyKey];
    if (!easeRange) continue;

    const baseEase = (easeRange.min + easeRange.max) / 2;
    const fitAdjustment = fitAdjustments[bodyKey] || 0;
    const fabricCompensation = FABRIC_STRETCH_COMPENSATION[input.productFabricStretch || category.typicalFabricStretch] || 0;
    const cutCompensation = CUT_TYPE_COMPENSATION[input.productCutType || category.typicalCut] || 0;

    const totalEase = baseEase + fitAdjustment - fabricCompensation + cutCompensation;
    targetGarmentMeasurements[bodyKey] = bodyValue + totalEase;
  }

  const sizeDeviations: SizeDeviationWithMeasurements[] = input.sizeChart.map((sizeEntry) => {
    const measurementDeviations: Record<string, MeasurementDeviation> = {};
    let totalWeightedDeviation = 0;
    const missingCritical: string[] = [];
    const missingOptional: string[] = [];

    for (const [bodyKey, weight] of Object.entries(category.measurementWeights)) {
      const target = targetGarmentMeasurements[bodyKey];
      const garmentKey = category.bodyToGarmentKeyMap[bodyKey] || bodyKey;
      const garmentValue = sizeEntry.measurements[garmentKey];

      if (target === undefined) {
        if (category.requiredBodyMeasurements.includes(bodyKey)) missingCritical.push(bodyKey);
        else missingOptional.push(bodyKey);
        continue;
      }

      if (garmentValue === undefined) {
        if (category.requiredBodyMeasurements.includes(bodyKey)) missingCritical.push(bodyKey);
        else missingOptional.push(bodyKey);
        continue;
      }

      const deviation = Math.abs(garmentValue - target);
      const weightedDeviation = deviation * weight;

      measurementDeviations[bodyKey] = {
        target,
        actual: garmentValue,
        deviation,
        weight,
        weightedDeviation,
      };

      totalWeightedDeviation += weightedDeviation;
    }

    return {
      size: sizeEntry.size,
      totalWeightedDeviation,
      measurementDeviations,
      missingCriticalMeasurements: missingCritical,
      missingOptionalMeasurements: missingOptional,
    };
  });

  const viableSizes = sizeDeviations.filter((s) => s.missingCriticalMeasurements.length === 0);

  if (viableSizes.length === 0) {
    return {
      recommendedSize: null,
      confidence: "insufficient",
      explanation: "No available sizes have complete critical measurement data in the size chart.",
      missingMeasurements: [...new Set(sizeDeviations.flatMap((s) => s.missingCriticalMeasurements))],
      sizeDeviations,
      targetGarmentMeasurements,
      dataQualityScore: calculateDataQualityScore(sizeDeviations, category),
    };
  }

  const bestSize = viableSizes.reduce((best, current) =>
    current.totalWeightedDeviation < best.totalWeightedDeviation ? current : best
  );

  const confidence = calculateConfidence(bestSize, viableSizes, category, input);

  return {
    recommendedSize: bestSize.size,
    confidence,
    explanation: generateExplanation(bestSize, category, input.fitPreference, confidence),
    missingMeasurements: [...bestSize.missingOptionalMeasurements],
    sizeDeviations,
    targetGarmentMeasurements,
    dataQualityScore: calculateDataQualityScore(sizeDeviations, category),
  };
}

function calculateConfidence(
  bestSize: BestSize,
  viableSizes: ViableSize[],
  category: CategoryConfigWithMap,
  input: {
    userMeasurements: BodyMeasurements;
    productFabricStretch?: "none" | "low" | "medium" | "high";
  }
): "high" | "medium" | "low" | "insufficient" {
  const userMeasurementsCm = normalizeToCm(input.userMeasurements);
  const userHasAllRequired = category.requiredBodyMeasurements.every(
    (m: string) => userMeasurementsCm[m] !== undefined
  );
  const sizeChartComplete = category.requiredBodyMeasurements.every(
    (m: string) => bestSize.measurementDeviations[m] !== undefined
  );
  const userHasOptional = category.optionalBodyMeasurements.filter(
    (m: string) => userMeasurementsCm[m] !== undefined
  ).length / Math.max(1, category.optionalBodyMeasurements.length);

  const deviationEntries = Object.values(bestSize.measurementDeviations);
  const avgDeviation = deviationEntries.length > 0
    ? deviationEntries.reduce((sum: number, d: MeasurementDeviation) => sum + d.deviation, 0) / deviationEntries.length
    : Infinity;

  const sortedSizes = [...viableSizes].sort((a, b) => a.totalWeightedDeviation - b.totalWeightedDeviation);
  const separation = sortedSizes.length > 1
    ? sortedSizes[1].totalWeightedDeviation - sortedSizes[0].totalWeightedDeviation
    : 0;

  const stretchReliability = input.productFabricStretch === "high" ? 0.8 :
    input.productFabricStretch === "medium" ? 0.9 : 1.0;

  let score = 0;
  if (!userHasAllRequired || !sizeChartComplete) return "insufficient";

  score += userHasOptional * 0.2;
  score += Math.max(0, 1 - avgDeviation / 5) * 0.3;
  score += Math.min(1, separation / 3) * 0.3;
  score += stretchReliability * 0.2;

  if (score >= 0.75) return "high";
  if (score >= 0.55) return "medium";
  if (score >= 0.35) return "low";
  return "insufficient";
}

function calculateDataQualityScore(sizeDeviations: SizeDeviationWithMeasurements[], category: CategoryConfigWithMap): number {
  const mappedGarmentKeys = Object.values(category.bodyToGarmentKeyMap);
  let totalAvailable = 0;
  let totalPossible = 0;

  for (const size of sizeDeviations) {
    for (const garmentKey of mappedGarmentKeys) {
      totalPossible++;
      const bodyKey = Object.keys(category.bodyToGarmentKeyMap).find(
        (k) => category.bodyToGarmentKeyMap[k] === garmentKey
      );
      const hasData = bodyKey && size.measurementDeviations[bodyKey] !== undefined;
      if (hasData) totalAvailable++;
    }
  }

  return totalPossible > 0 ? totalAvailable / totalPossible : 0;
}

function generateExplanation(
  bestSize: BestSize,
  category: CategoryConfigWithMap,
  fitPreference: string,
  confidence: string
): string {
  const fitLabels = { slim: "slim", regular: "regular", relaxed: "relaxed", oversized: "oversized" };
  const confidenceLabels = {
    high: "high confidence",
    medium: "moderate confidence",
    low: "low confidence",
    insufficient: "insufficient data",
  };

  const deviations = Object.entries(bestSize.measurementDeviations)
    .filter(([, d]) => d.deviation > 0.5)
    .map(([key, d]) => `${key} ${d.actual.toFixed(1)}cm vs target ${d.target.toFixed(1)}cm (${d.deviation.toFixed(1)}cm off)`);

  let explanation = `Recommended ${fitLabels[fitPreference as keyof typeof fitLabels]} fit: Size ${bestSize.size} (${confidenceLabels[confidence as keyof typeof confidenceLabels]}). `;

  if (deviations.length > 0) {
    explanation += `Notable differences: ${deviations.slice(0, 2).join("; ")}. `;
  }

  if (bestSize.missingOptionalMeasurements.length > 0) {
    explanation += `Optional measurements not provided: ${bestSize.missingOptionalMeasurements.join(", ")}. `;
  }

  explanation += "This recommendation is based on garment measurements from the brand's size chart, adjusted for your fit preference and typical fabric behavior.";
  return explanation;
}

function insufficientResult(explanation: string): RecommendationResult {
  return {
    recommendedSize: null,
    confidence: "insufficient",
    explanation,
    missingMeasurements: [],
    sizeDeviations: [],
    targetGarmentMeasurements: {},
    dataQualityScore: 0,
  };
}
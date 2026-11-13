import type { CategoryConfig } from "@/lib/types";

export const CATEGORY_CONFIGS: Record<string, CategoryConfig> = {
  "t-shirts": {
    slug: "t-shirts",
    displayName: "T-Shirts",
    requiredBodyMeasurements: ["chest"],
    optionalBodyMeasurements: ["shoulderWidth"],
    baseEaseAllowance: {
      chest: { min: 4, max: 6 },
      shoulderWidth: { min: 1, max: 3 },
    },
    measurementWeights: {
      chest: 0.8,
      shoulderWidth: 0.2,
    },
    typicalFabricStretch: "medium",
    typicalCut: "regular",
    garmentMeasurementKeys: ["chest", "shoulder", "length", "sleeve"],
    bodyToGarmentKeyMap: {
      chest: "chest",
      shoulderWidth: "shoulder",
    },
  },
  shirts: {
    slug: "shirts",
    displayName: "Shirts",
    requiredBodyMeasurements: ["chest", "neck"],
    optionalBodyMeasurements: ["shoulderWidth", "sleeveLength"],
    baseEaseAllowance: {
      chest: { min: 6, max: 10 },
      neck: { min: 1, max: 2 },
      shoulderWidth: { min: 2, max: 4 },
      sleeveLength: { min: 1, max: 3 },
    },
    measurementWeights: {
      chest: 0.45,
      neck: 0.25,
      shoulderWidth: 0.15,
      sleeveLength: 0.15,
    },
    typicalFabricStretch: "low",
    typicalCut: "regular",
    garmentMeasurementKeys: ["chest", "neck", "shoulder", "sleeve", "length"],
    bodyToGarmentKeyMap: {
      chest: "chest",
      neck: "neck",
      shoulderWidth: "shoulder",
      sleeveLength: "sleeve",
    },
  },
  jeans: {
    slug: "jeans",
    displayName: "Jeans",
    requiredBodyMeasurements: ["waist", "hips"],
    optionalBodyMeasurements: ["inseam"],
    baseEaseAllowance: {
      waist: { min: 2, max: 4 },
      hips: { min: 2, max: 4 },
      inseam: { min: 0, max: 1 },
    },
    measurementWeights: {
      waist: 0.55,
      hips: 0.35,
      inseam: 0.1,
    },
    typicalFabricStretch: "low",
    typicalCut: "regular",
    garmentMeasurementKeys: ["waist", "hips", "inseam", "thigh", "rise"],
    bodyToGarmentKeyMap: {
      waist: "waist",
      hips: "hips",
      inseam: "inseam",
    },
  },
  trousers: {
    slug: "trousers",
    displayName: "Trousers",
    requiredBodyMeasurements: ["waist", "hips"],
    optionalBodyMeasurements: ["inseam"],
    baseEaseAllowance: {
      waist: { min: 2, max: 4 },
      hips: { min: 3, max: 5 },
      inseam: { min: 0, max: 1 },
    },
    measurementWeights: {
      waist: 0.5,
      hips: 0.4,
      inseam: 0.1,
    },
    typicalFabricStretch: "low",
    typicalCut: "regular",
    garmentMeasurementKeys: ["waist", "hips", "inseam", "thigh", "rise"],
    bodyToGarmentKeyMap: {
      waist: "waist",
      hips: "hips",
      inseam: "inseam",
    },
  },
  jackets: {
    slug: "jackets",
    displayName: "Jackets",
    requiredBodyMeasurements: ["chest", "shoulderWidth"],
    optionalBodyMeasurements: ["sleeveLength"],
    baseEaseAllowance: {
      chest: { min: 8, max: 14 },
      shoulderWidth: { min: 2, max: 5 },
      sleeveLength: { min: 2, max: 4 },
    },
    measurementWeights: {
      chest: 0.45,
      shoulderWidth: 0.35,
      sleeveLength: 0.2,
    },
    typicalFabricStretch: "none",
    typicalCut: "regular",
    garmentMeasurementKeys: ["chest", "shoulder", "sleeve", "length"],
    bodyToGarmentKeyMap: {
      chest: "chest",
      shoulderWidth: "shoulder",
      sleeveLength: "sleeve",
    },
  },
  dresses: {
    slug: "dresses",
    displayName: "Dresses",
    requiredBodyMeasurements: ["chest", "waist", "hips"],
    optionalBodyMeasurements: ["shoulderWidth"],
    baseEaseAllowance: {
      chest: { min: 4, max: 8 },
      waist: { min: 2, max: 6 },
      hips: { min: 3, max: 6 },
    },
    measurementWeights: {
      chest: 0.4,
      waist: 0.35,
      hips: 0.25,
    },
    typicalFabricStretch: "low",
    typicalCut: "regular",
    garmentMeasurementKeys: ["bust", "waist", "hips", "shoulder", "length"],
    bodyToGarmentKeyMap: {
      chest: "bust",
      waist: "waist",
      hips: "hips",
      shoulderWidth: "shoulder",
    },
  },
};

export const CATEGORY_SLUGS = Object.keys(CATEGORY_CONFIGS);

export function getCategoryConfig(slug: string): CategoryConfig | undefined {
  return CATEGORY_CONFIGS[slug];
}

export function getAllCategories(): CategoryConfig[] {
  return Object.values(CATEGORY_CONFIGS).sort((a, b) => a.displayName.localeCompare(b.displayName));
}
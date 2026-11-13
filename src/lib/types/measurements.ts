export type MeasurementUnit = "cm" | "in";

export interface BodyMeasurements {
  height?: number;
  weight?: number;
  chest?: number;
  waist?: number;
  hips?: number;
  shoulderWidth?: number;
  neck?: number;
  sleeveLength?: number;
  inseam?: number;
  unit: MeasurementUnit;
}

export type FitPreference = "slim" | "regular" | "relaxed" | "oversized";

export interface ProductSizeChart {
  size: string;
  measurements: Record<string, number>;
}

export interface CategoryConfig {
  slug: string;
  displayName: string;
  requiredBodyMeasurements: string[];
  optionalBodyMeasurements: string[];
  baseEaseAllowance: Record<string, { min: number; max: number }>;
  measurementWeights: Record<string, number>;
  typicalFabricStretch: "none" | "low" | "medium" | "high";
  typicalCut: "fitted" | "regular" | "relaxed";
  garmentMeasurementKeys: string[];
  bodyToGarmentKeyMap: Record<string, string>;
}
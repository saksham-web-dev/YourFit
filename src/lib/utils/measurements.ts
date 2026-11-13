import type { MeasurementUnit, BodyMeasurements } from "@/lib/types";

export const MEASUREMENT_FIELDS: (keyof BodyMeasurements)[] = [
  "height",
  "weight",
  "chest",
  "waist",
  "hips",
  "shoulderWidth",
  "neck",
  "sleeveLength",
  "inseam",
];

export const MEASUREMENT_LABELS: Record<keyof BodyMeasurements, string> = {
  height: "Height",
  weight: "Weight",
  chest: "Chest",
  waist: "Waist",
  hips: "Hips",
  shoulderWidth: "Shoulder Width",
  neck: "Neck",
  sleeveLength: "Sleeve Length",
  inseam: "Inseam",
  unit: "Unit",
};

export const MEASUREMENT_KEYS = [
  "height",
  "weight",
  "chest",
  "waist",
  "hips",
  "shoulderWidth",
  "neck",
  "sleeveLength",
  "inseam",
] as const;

export type MeasurementKey = typeof MEASUREMENT_KEYS[number];

export const MEASUREMENT_UNITS: Record<MeasurementKey, { cm: string; in: string }> = {
  height: { cm: "cm", in: "in" },
  weight: { cm: "kg", in: "lb" },
  chest: { cm: "cm", in: "in" },
  waist: { cm: "cm", in: "in" },
  hips: { cm: "cm", in: "in" },
  shoulderWidth: { cm: "cm", in: "in" },
  neck: { cm: "cm", in: "in" },
  sleeveLength: { cm: "cm", in: "in" },
  inseam: { cm: "cm", in: "in" },
};

export const MEASUREMENT_RANGES: Record<MeasurementKey, { cm: { min: number; max: number }; in: { min: number; max: number } }> = {
  height: { cm: { min: 100, max: 250 }, in: { min: 40, max: 98 } },
  weight: { cm: { min: 30, max: 200 }, in: { min: 66, max: 440 } },
  chest: { cm: { min: 60, max: 150 }, in: { min: 24, max: 59 } },
  waist: { cm: { min: 50, max: 150 }, in: { min: 20, max: 59 } },
  hips: { cm: { min: 60, max: 160 }, in: { min: 24, max: 63 } },
  shoulderWidth: { cm: { min: 30, max: 60 }, in: { min: 12, max: 24 } },
  neck: { cm: { min: 25, max: 50 }, in: { min: 10, max: 20 } },
  sleeveLength: { cm: { min: 40, max: 90 }, in: { min: 16, max: 35 } },
  inseam: { cm: { min: 50, max: 100 }, in: { min: 20, max: 39 } },
};

export const LENGTH_KEYS = [
  "height",
  "chest",
  "waist",
  "hips",
  "shoulderWidth",
  "neck",
  "sleeveLength",
  "inseam",
] as const;

export type LengthKey = typeof LENGTH_KEYS[number];

export function normalizeToCm(measurements: BodyMeasurements): Record<string, number> {
  const result: Record<string, number> = {};
  const toCm = measurements.unit === "in" ? 2.54 : 1;

  for (const [key, value] of Object.entries(measurements)) {
    if (key === "unit" || value === undefined) continue;
    const isLength = LENGTH_KEYS.includes(key as LengthKey);
    result[key] = isLength ? value * toCm : value;
  }
  return result;
}

export function convertLength(value: number, fromUnit: MeasurementUnit, toUnit: MeasurementUnit): number {
  if (fromUnit === toUnit) return value;
  return fromUnit === "in" ? value * 2.54 : value / 2.54;
}

export function convertWeight(value: number, fromUnit: MeasurementUnit, toUnit: MeasurementUnit): number {
  if (fromUnit === toUnit) return value;
  return fromUnit === "in" ? value * 2.20462 : value / 2.20462;
}

export function convertMeasurement(
  value: number,
  key: MeasurementKey,
  fromUnit: MeasurementUnit,
  toUnit: MeasurementUnit
): number {
  if (fromUnit === toUnit) return value;
  if (key === "weight") return convertWeight(value, fromUnit, toUnit);
  return convertLength(value, fromUnit, toUnit);
}

export function formatMeasurement(
  value: number | undefined,
  key: MeasurementKey,
  unit: MeasurementUnit,
  precision = 1
): string {
  if (value === undefined) return "--";
  const unitLabel = MEASUREMENT_UNITS[key]?.[unit] || unit;
  return `${value.toFixed(precision)} ${unitLabel}`;
}

export function validateMeasurement(
  value: number | undefined,
  key: MeasurementKey,
  unit: MeasurementUnit
): { valid: boolean; error?: string } {
  if (value === undefined) return { valid: true };
  const range = MEASUREMENT_RANGES[key]?.[unit];
  if (!range) return { valid: true };
  if (value < range.min || value > range.max) {
    return {
      valid: false,
      error: `${MEASUREMENT_LABELS[key]} must be between ${range.min} and ${range.max} ${MEASUREMENT_UNITS[key][unit]}`,
    };
  }
  return { valid: true };
}

export function getMeasurementGuide(key: MeasurementKey): string {
  const guides: Record<MeasurementKey, string> = {
    height: "Stand straight against a wall, measure from floor to top of head.",
    weight: "Weigh yourself in light clothing, preferably in the morning.",
    chest: "Measure around the fullest part of your chest, under armpits, tape parallel to floor.",
    waist: "Measure around your natural waistline (narrowest part), typically above belly button.",
    hips: "Measure around the fullest part of your hips/buttocks, tape parallel to floor.",
    shoulderWidth: "Measure from one shoulder bone to the other across your back.",
    neck: "Measure around the base of your neck where a collar would sit.",
    sleeveLength: "Measure from shoulder bone to wrist with arm slightly bent.",
    inseam: "Measure from crotch to ankle bone along inner leg.",
  };
  return guides[key] || "";
}
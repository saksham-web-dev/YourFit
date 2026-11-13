import { z } from "zod";
import type { MeasurementUnit } from "@/lib/types";
import { MEASUREMENT_RANGES, MeasurementKey } from "@/lib/utils/measurements";

const lengthSchema = (key: MeasurementKey, unit: MeasurementUnit) => {
  const range = (MEASUREMENT_RANGES as Record<MeasurementKey, { cm: { min: number; max: number }; in: { min: number; max: number } }>)[key]?.[unit];
  if (!range) return z.number().optional();
  return z.number()
    .min(range.min, `${key} must be at least ${range.min} ${unit}`)
    .max(range.max, `${key} must be at most ${range.max} ${unit}`)
    .optional();
};

const weightSchema = (unit: MeasurementUnit) => {
  const range = MEASUREMENT_RANGES.weight[unit];
  return z.number()
    .min(range.min, `Weight must be at least ${range.min} ${unit}`)
    .max(range.max, `Weight must be at most ${range.max} ${unit}`)
    .optional();
};

export const measurementSchema = (unit: MeasurementUnit) => z.object({
  height: lengthSchema("height", unit),
  weight: weightSchema(unit),
  chest: lengthSchema("chest", unit),
  waist: lengthSchema("waist", unit),
  hips: lengthSchema("hips", unit),
  shoulderWidth: lengthSchema("shoulderWidth", unit),
  neck: lengthSchema("neck", unit),
  sleeveLength: lengthSchema("sleeveLength", unit),
  inseam: lengthSchema("inseam", unit),
  unit: z.enum(["cm", "in"]),
});

export const partialMeasurementSchema = (unit: MeasurementUnit) => measurementSchema(unit).partial();

export type MeasurementFormData = z.infer<ReturnType<typeof measurementSchema>>;
export type PartialMeasurementFormData = z.infer<ReturnType<typeof partialMeasurementSchema>>;
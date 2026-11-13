import type { FitPreference } from "@/lib/types";

export const FIT_PREFERENCE_EASE_ADJUSTMENTS: Record<string, Record<FitPreference, Record<string, number>>> = {
  "t-shirts": {
    slim: { chest: -2, shoulderWidth: -1 },
    regular: { chest: 0, shoulderWidth: 0 },
    relaxed: { chest: 2, shoulderWidth: 1 },
    oversized: { chest: 6, shoulderWidth: 3 },
  },
  shirts: {
    slim: { chest: -2, neck: -1, shoulderWidth: -1, sleeveLength: -1 },
    regular: { chest: 0, neck: 0, shoulderWidth: 0, sleeveLength: 0 },
    relaxed: { chest: 3, neck: 1, shoulderWidth: 1, sleeveLength: 1 },
    oversized: { chest: 8, neck: 2, shoulderWidth: 3, sleeveLength: 2 },
  },
  jeans: {
    slim: { waist: -2, hips: -1, inseam: 0 },
    regular: { waist: 0, hips: 0, inseam: 0 },
    relaxed: { waist: 2, hips: 2, inseam: 0 },
    oversized: { waist: 5, hips: 4, inseam: 0 },
  },
  trousers: {
    slim: { waist: -2, hips: -1, inseam: 0 },
    regular: { waist: 0, hips: 0, inseam: 0 },
    relaxed: { waist: 2, hips: 2, inseam: 0 },
    oversized: { waist: 5, hips: 4, inseam: 0 },
  },
  jackets: {
    slim: { chest: -3, shoulderWidth: -2, sleeveLength: -1 },
    regular: { chest: 0, shoulderWidth: 0, sleeveLength: 0 },
    relaxed: { chest: 3, shoulderWidth: 2, sleeveLength: 1 },
    oversized: { chest: 8, shoulderWidth: 4, sleeveLength: 2 },
  },
  dresses: {
    slim: { chest: -2, waist: -2, hips: -1, shoulderWidth: -1 },
    regular: { chest: 0, waist: 0, hips: 0, shoulderWidth: 0 },
    relaxed: { chest: 3, waist: 2, hips: 2, shoulderWidth: 1 },
    oversized: { chest: 8, waist: 6, hips: 4, shoulderWidth: 2 },
  },
};

export const FABRIC_STRETCH_COMPENSATION: Record<string, number> = {
  none: 0,
  low: 0.5,
  medium: 1.5,
  high: 3,
};

export const CUT_TYPE_COMPENSATION: Record<string, number> = {
  fitted: -1,
  regular: 0,
  relaxed: 2,
};

export const FIT_PREFERENCE_LABELS: Record<FitPreference, string> = {
  slim: "Slim",
  regular: "Regular",
  relaxed: "Relaxed",
  oversized: "Oversized",
};

export const FIT_PREFERENCE_DESCRIPTIONS: Record<FitPreference, string> = {
  slim: "Close to body, minimal ease",
  regular: "Classic fit, comfortable ease",
  relaxed: "Loose fit, extra room",
  oversized: "Intentionally large, maximum ease",
};
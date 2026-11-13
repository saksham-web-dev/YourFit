"use client";

import { useState, useEffect } from "react";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { Tooltip } from "@/components/ui/tooltip";
import { MEASUREMENT_FIELDS, MEASUREMENT_LABELS, MEASUREMENT_UNITS, getMeasurementGuide, convertMeasurement, MeasurementKey } from "@/lib/utils/measurements";
import { measurementSchema } from "@/lib/validations/measurements";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { saveMeasurementsAction, getMeasurementsAction } from "@/actions/measurements";
import type { MeasurementUnit, BodyMeasurements } from "@/lib/types";

const measurementFields = MEASUREMENT_FIELDS.filter((f): f is MeasurementKey => f !== "unit");
const requiredFields: MeasurementKey[] = ["chest", "waist", "hips", "height"];
const optionalFields = measurementFields.filter(f => !requiredFields.includes(f));

export default function MeasurementsPage() {
  const [unit, setUnit] = useState<MeasurementUnit>("cm");
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    getValues,
    formState: { errors, isSubmitting },
  } = useForm<BodyMeasurements>({
    resolver: zodResolver(measurementSchema(unit)),
    defaultValues: {
      unit,
      height: undefined,
      weight: undefined,
      chest: undefined,
      waist: undefined,
      hips: undefined,
      shoulderWidth: undefined,
      neck: undefined,
      sleeveLength: undefined,
      inseam: undefined,
    },
  });

  // eslint-disable-next-line react-hooks/incompatible-library
  const watchedValues = watch();
  const isEmpty = (v: unknown) => v === undefined || v === null || v === "";
  const completedCount = measurementFields.filter(f => !isEmpty(watchedValues[f])).length;
  const requiredCompleted = requiredFields.filter(f => !isEmpty(watchedValues[f])).length;

  // Load existing measurements on mount
  useEffect(() => {
    const loadMeasurements = async () => {
      try {
        const result = await getMeasurementsAction();
        if (result.measurements) {
          const m = result.measurements;
          setUnit(m.unit);
          Object.entries(m).forEach(([key, value]) => {
            if (key !== "unit" && value !== undefined && measurementFields.includes(key as MeasurementKey)) {
              setValue(key as MeasurementKey, value, { shouldValidate: true });
            }
          });
        }
      } catch {
        // Ignore load errors
      }
    };
    loadMeasurements();
  }, [setValue]);

  const onSubmit = async (data: BodyMeasurements) => {
    setError("");
    setLoading(true);
    try {
      const fd = new FormData();
      Object.entries(data).forEach(([key, value]) => {
        if (value !== undefined) fd.append(key, String(value));
      });
      const result = await saveMeasurementsAction(fd);
      if (result.error) {
        setError(result.error);
      } else {
        setSaved(true);
        setTimeout(() => setSaved(false), 2000);
      }
    } catch {
      setError("Failed to save measurements");
    } finally {
      setLoading(false);
    }
  };

  const handleUnitChange = (newUnit: MeasurementUnit) => {
    const currentValues = getValues();
    measurementFields.forEach(field => {
      const value = currentValues[field];
      if (!isEmpty(value)) {
        const converted = convertMeasurement(Number(value), field, unit, newUnit);
        setValue(field, Math.round(converted * 10) / 10, { shouldValidate: true });
      }
    });
    setUnit(newUnit);
  };

  return (
    <div className="max-w-3xl mx-auto space-y-8 section-gap-top">
      {/* Page Header */}
      <div className="flex items-center justify-between mb-8 md:mb-12">
        <div>
          <h1 className="font-display uppercase text-3xl md:text-4xl font-normal text-ink mb-2">
            Body Measurements
          </h1>
          <p className="text-body-md text-mute">
            Enter your measurements for accurate size recommendations
          </p>
        </div>
        {/* Unit Toggle - Nike Segmented Control */}
        <div className="flex items-center gap-2 bg-soft-cloud rounded-full p-1">
          <button
            onClick={() => handleUnitChange("cm")}
            className={`px-4 py-2 rounded-full text-caption-md font-medium transition-colors ${
              unit === "cm"
                ? "bg-ink text-on-primary"
                : "text-mute hover:text-ink"
            }`}
          >
            cm
          </button>
          <button
            onClick={() => handleUnitChange("in")}
            className={`px-4 py-2 rounded-full text-caption-md font-medium transition-colors ${
              unit === "in"
                ? "bg-ink text-on-primary"
                : "text-mute hover:text-ink"
            }`}
          >
            in
          </button>
        </div>
      </div>

      {saved && (
        <div className="bg-success-light border border-success/20 rounded-none p-4 text-success text-caption-md animate-fade-in">
          Measurements saved successfully!
        </div>
      )}

      {error && (
        <div className="bg-error-light border border-error/20 rounded-none p-4 text-error text-caption-md animate-fade-in">
          {error}
        </div>
      )}

      <article className="bg-canvas rounded-none p-6 md:p-8 border border-hairline">
        {/* Profile Completion Header */}
        <div className="flex items-center justify-between mb-6 md:mb-8">
          <div>
            <h2 className="font-display uppercase text-heading-md font-normal text-ink mb-1">
              Profile Completion
            </h2>
            <p className="text-caption-md text-mute">
              {requiredCompleted}/{requiredFields.length} required • {completedCount}/{measurementFields.length} total
            </p>
          </div>
          <div className="w-32 md:w-40 h-2 md:h-3 bg-soft-cloud rounded-full overflow-hidden">
            <div
              className="h-full bg-ink rounded-full transition-all duration-300"
              style={{ width: `${(requiredCompleted / requiredFields.length) * 100}%` }}
            />
          </div>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6 md:space-y-8">
          {/* Required Measurements */}
          <div>
            <h3 className="font-body-strong text-ink uppercase tracking-wider mb-4 md:mb-5">
              Required Measurements
            </h3>
            <div className="grid sm:grid-cols-2 gap-4 md:gap-5">
              {requiredFields.map((field) => (
                <Tooltip key={field} content={getMeasurementGuide(field)} position="top">
                  <Input
                    label={MEASUREMENT_LABELS[field]}
                    type="number"
                    step="0.1"
                    min={0}
                    placeholder={MEASUREMENT_UNITS[field]?.[unit]}
                    {...register(field, { valueAsNumber: true })}
                    error={errors[field]?.message}
                    trailingIcon={
                      <span className="text-caption-xs text-mute">{MEASUREMENT_UNITS[field]?.[unit]}</span>
                    }
                  />
                </Tooltip>
              ))}
            </div>
          </div>

          <Separator className="my-6 md:my-8" />

          {/* Optional Measurements */}
          <div>
            <h3 className="font-body-strong text-ink uppercase tracking-wider mb-4 md:mb-5">
              Optional Measurements
            </h3>
            <p className="text-caption-md text-mute mb-4 md:mb-5">
              Improve recommendation accuracy for specific categories
            </p>
            <div className="grid sm:grid-cols-2 gap-4 md:gap-5">
              {optionalFields.map((field) => (
                <Tooltip key={field} content={getMeasurementGuide(field)} position="top">
                  <Input
                    label={MEASUREMENT_LABELS[field]}
                    type="number"
                    step="0.1"
                    min={0}
                    placeholder={MEASUREMENT_UNITS[field]?.[unit]}
                    {...register(field, { valueAsNumber: true })}
                    error={errors[field]?.message}
                    trailingIcon={
                      <span className="text-caption-xs text-mute">{MEASUREMENT_UNITS[field]?.[unit]}</span>
                    }
                  />
                </Tooltip>
              ))}
            </div>
          </div>

          {/* Actions */}
          <div className="pt-4 md:pt-6 border-t border-hairline flex justify-end gap-3">
            <button
              type="button"
              className="rounded-full h-10 px-4 text-caption-md font-medium bg-canvas text-ink border border-hairline hover:bg-soft-cloud transition-colors"
              onClick={() => measurementFields.forEach(f => setValue(f, undefined))}
            >
              Clear All
            </button>
            <button
              type="submit"
              className="rounded-full h-12 px-8 text-button-md font-medium bg-ink text-on-primary hover:bg-ink/90 active:scale-[0.95] active:opacity-50 transition-all duration-150"
              disabled={isSubmitting || loading}
            >
              {saved ? "Saved!" : "Save Measurements"}
            </button>
          </div>
        </form>
      </article>

      {/* Measurement Guide */}
      <article className="bg-soft-cloud rounded-none p-6 md:p-8 border border-hairline mt-8 md:mt-12">
        <h3 className="font-display uppercase text-heading-md font-normal text-ink mb-4 md:mb-5">
          Measurement Guide
        </h3>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5 text-caption-md text-charcoal">
          {measurementFields.slice(0, 6).map((field) => (
            <div key={field} className="space-y-1">
              <p className="font-body-strong text-ink">{MEASUREMENT_LABELS[field]}</p>
              <p>{getMeasurementGuide(field)}</p>
            </div>
          ))}
        </div>
      </article>
    </div>
  );
}
"use client";

import { useState, useEffect } from "react";
import { cn } from "@/lib/utils/cn";
import type { FitPreference } from "@/lib/types";
import { saveFitPreferencesAction, getFitPreferencesAction } from "@/actions/preferences";

const fitVisuals: Record<FitPreference, string> = {
  slim: "████░░",
  regular: "██████",
  relaxed: "██████░░",
  oversized: "██████████",
};

const fitDescriptions: Record<FitPreference, string> = {
  slim: "Close to body, minimal ease",
  regular: "Classic fit, comfortable ease",
  relaxed: "Loose fit, extra room",
  oversized: "Intentionally large, maximum ease",
};

export default function PreferencesPage() {
  const [defaultFit, setDefaultFit] = useState<FitPreference>("regular");
  const [categoryPrefs, setCategoryPrefs] = useState<Record<string, FitPreference>>({});
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  // Load existing preferences on mount
  useEffect(() => {
    const loadPrefs = async () => {
      try {
        const result = await getFitPreferencesAction();
        if (result.preferences) {
          setDefaultFit(result.preferences.defaultFit);
          setCategoryPrefs(result.preferences.categoryPreferences || {});
        }
      } catch {
        // Ignore load errors
      }
    };
    loadPrefs();
  }, []);

  const handleCategoryChange = (category: string, fit: FitPreference) => {
    setCategoryPrefs(prev => ({ ...prev, [category]: fit }));
  };

  const handleSave = async () => {
    setError("");
    setLoading(true);
    try {
      const formData = new FormData();
      formData.append("default_fit", defaultFit);
      Object.entries(categoryPrefs).forEach(([cat, fit]) => {
        formData.append(`category_${cat}`, fit);
      });

      const result = await saveFitPreferencesAction(formData);
      if (result.error) {
        setError(result.error);
      } else {
        setSaved(true);
        setTimeout(() => setSaved(false), 2000);
      }
    } catch {
      setError("Failed to save preferences");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto space-y-8 section-gap-top">
      {/* Page Header */}
      <div>
        <h1 className="font-display uppercase text-3xl md:text-4xl font-normal text-ink mb-2">
          Fit Preferences
        </h1>
        <p className="text-body-md text-mute">Choose how you like your clothes to fit</p>
      </div>

      {saved && (
        <div className="bg-success-light border border-success/20 rounded-none p-4 text-success text-caption-md animate-fade-in">
          Preferences saved successfully!
        </div>
      )}

      {error && (
        <div className="bg-error-light border border-error/20 rounded-none p-4 text-error text-caption-md animate-fade-in">
          {error}
        </div>
      )}

      {/* Default Fit Preference */}
      <article className="bg-canvas rounded-none p-6 md:p-8 border border-hairline">
        <h2 className="font-display uppercase text-heading-md font-normal text-ink mb-4 md:mb-5">
          Default Fit Preference
        </h2>
        <p className="text-caption-md text-mute mb-6 md:mb-8">
          Applied to all categories unless overridden below
        </p>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4 mb-6 md:mb-8">
          {(["slim", "regular", "relaxed", "oversized"] as const).map((fit) => (
            <button
              key={fit}
              type="button"
              onClick={() => setDefaultFit(fit)}
              className={cn(
                "p-4 md:p-6 rounded-none border-2 transition-all text-left",
                defaultFit === fit
                  ? "border-ink bg-soft-cloud"
                  : "border-hairline hover:border-ink hover:bg-soft-cloud"
              )}
            >
              <div className="font-body-strong text-ink capitalize mb-2 md:mb-3">{fit}</div>
              <div className="text-caption-xs font-mono text-ink mb-2 md:mb-3">{fitVisuals[fit]}</div>
              <div className="text-caption-xs text-mute">{fitDescriptions[fit]}</div>
            </button>
          ))}
        </div>

        <div className="p-4 md:p-5 bg-soft-cloud">
          <p className="text-caption-md text-charcoal">
            Current default: <span className="font-body-strong capitalize">{defaultFit}</span>{" "}
            — {fitDescriptions[defaultFit]}
          </p>
        </div>
      </article>

      {/* Category-Specific Preferences */}
      <article className="bg-canvas rounded-none p-6 md:p-8 border border-hairline mt-8 md:mt-12">
        <div className="flex items-center justify-between mb-6 md:mb-8">
          <div>
            <h2 className="font-display uppercase text-heading-md font-normal text-ink mb-2">
              Category-Specific Preferences
            </h2>
            <p className="text-caption-md text-mute">Override default for specific clothing types</p>
          </div>
          <button
            type="button"
            onClick={() => setCategoryPrefs({})}
            className="rounded-full h-10 px-4 text-caption-md font-medium bg-canvas text-ink border border-hairline hover:bg-soft-cloud transition-colors"
          >
            Reset All
          </button>
        </div>

        <div className="space-y-4 md:space-y-5">
          {[
            { slug: "t-shirts", name: "T-Shirts" },
            { slug: "shirts", name: "Shirts" },
            { slug: "jeans", name: "Jeans" },
            { slug: "trousers", name: "Trousers" },
            { slug: "jackets", name: "Jackets" },
            { slug: "dresses", name: "Dresses" },
          ].map((cat) => (
            <div key={cat.slug} className="p-4 md:p-5 bg-soft-cloud rounded-none">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-none bg-canvas flex items-center justify-center">
                    <span className="font-body-strong text-ink">{cat.name.charAt(0)}</span>
                  </div>
                  <div>
                    <p className="font-body-strong text-ink">{cat.name}</p>
                    <p className="text-caption-xs text-mute">
                      {categoryPrefs[cat.slug]
                        ? `Set to ${categoryPrefs[cat.slug]}`
                        : `Using default (${defaultFit})`}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2 flex-wrap">
                  {(["slim", "regular", "relaxed", "oversized"] as const).map((fit) => (
                    <button
                      key={fit}
                      type="button"
                      onClick={() => handleCategoryChange(cat.slug, fit)}
                      className={cn(
                        "px-3 py-2 rounded-full text-caption-xs font-medium transition-all capitalize",
                        categoryPrefs[cat.slug] === fit
                          ? "bg-ink text-on-primary"
                          : "bg-canvas text-charcoal hover:bg-soft-cloud hover:text-ink border border-hairline"
                      )}
                    >
                      {fit}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </article>

      {/* How Fit Preferences Work */}
      <article className="bg-soft-cloud rounded-none p-6 md:p-8 border border-hairline mt-8 md:mt-12">
        <h3 className="font-display uppercase text-heading-md font-normal text-ink mb-4 md:mb-5">
          How Fit Preferences Work
        </h3>
        <div className="space-y-3 text-caption-md text-charcoal">
          <p>• <strong>Default preference</strong> applies to all categories unless overridden</p>
          <p>• <strong>Category overrides</strong> let you prefer slim tees but relaxed jeans</p>
          <p>• Preferences adjust <strong>ease allowance</strong> per measurement (e.g., oversized adds +6cm to chest for tees, but 0cm to inseam for jeans)</p>
          <p>• Changes apply immediately to future recommendations</p>
        </div>
      </article>

      {/* Save Button */}
      <div className="flex justify-end mt-8 md:mt-12">
        <button
          type="button"
          onClick={handleSave}
          className="rounded-full h-12 px-8 text-button-md font-medium bg-ink text-on-primary hover:bg-ink/90 active:scale-[0.95] active:opacity-50 transition-all duration-150"
          disabled={loading}
        >
          {saved ? "Saved!" : "Save Preferences"}
        </button>
      </div>
    </div>
  );
}
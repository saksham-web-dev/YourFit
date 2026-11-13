import Link from "next/link";
import { Avatar } from "@/components/ui/avatar";
import { Separator } from "@/components/ui/separator";
import { getMeasurementsAction } from "@/actions/measurements";
import { getFitPreferencesAction } from "@/actions/preferences";
import { getSavedProductsAction } from "@/actions/saved";

interface DashboardMeasurement {
  field: string;
  label: string;
  value: number | undefined;
  unit: string;
}

const MEASUREMENT_DISPLAY: Record<string, DashboardMeasurement> = {
  height: { field: "height", label: "Height", value: undefined, unit: "cm" },
  weight: { field: "weight", label: "Weight", value: undefined, unit: "kg" },
  chest: { field: "chest", label: "Chest", value: undefined, unit: "cm" },
  waist: { field: "waist", label: "Waist", value: undefined, unit: "cm" },
  hips: { field: "hips", label: "Hips", value: undefined, unit: "cm" },
  shoulderWidth: { field: "shoulderWidth", label: "Shoulder Width", value: undefined, unit: "cm" },
  neck: { field: "neck", label: "Neck", value: undefined, unit: "cm" },
  sleeveLength: { field: "sleeveLength", label: "Sleeve Length", value: undefined, unit: "cm" },
  inseam: { field: "inseam", label: "Inseam", value: undefined, unit: "cm" },
};

export default async function DashboardPage() {
  const [measurementsResult, preferencesResult, savedResult] = await Promise.all([
    getMeasurementsAction(),
    getFitPreferencesAction(),
    getSavedProductsAction(),
  ]);

  const userMeasurements = measurementsResult.measurements || null;
  const userPreferences = preferencesResult.preferences || null;
  const savedProducts = savedResult.savedProducts || [];

  const measurementsData: DashboardMeasurement[] = Object.values(MEASUREMENT_DISPLAY).map((m) => ({
    ...m,
    value: userMeasurements?.[m.field as keyof typeof userMeasurements],
  }));

  const completedCount = measurementsData.filter((m) => m.value !== undefined).length;
  const completionPercent = measurementsData.length > 0 ? Math.round((completedCount / measurementsData.length) * 100) : 0;

  return (
    <div className="max-w-6xl mx-auto space-y-8 section-gap-top">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8 md:mb-12">
        <div>
          <h1 className="font-display uppercase text-3xl md:text-4xl font-normal text-ink mb-2">
            Dashboard
          </h1>
          <p className="text-body-md text-mute">
            Your fit profile overview.
          </p>
        </div>
        <div className="flex gap-3">
          <Link href="/profile/measurements">
            <button className="rounded-full h-10 px-4 text-caption-md font-medium bg-canvas text-ink border border-hairline hover:bg-soft-cloud transition-colors">
              Edit Measurements
            </button>
          </Link>
          <Link href="/products">
            <button className="rounded-full h-10 px-4 text-caption-md font-medium bg-ink text-on-primary hover:bg-ink/90 active:scale-[0.95] transition-all duration-150">
              Browse Products
            </button>
          </Link>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-6 md:gap-8">
        <div className="lg:col-span-2 space-y-6">
          {/* Profile Card */}
          <article className="bg-canvas rounded-none p-6 md:p-8 border border-hairline">
            <div className="flex items-start gap-6 mb-6 md:mb-8">
              <Avatar src={null} fallback={userMeasurements ? "U" : "?"} size="2xl" />
              <div className="flex-1">
                <p className="text-body-md text-mute">Signed in</p>
                <p className="text-caption-md text-stone mt-1">
                  {userPreferences?.defaultFit ? `Default fit: ${userPreferences.defaultFit}` : "No fit preference set"}
                </p>
              </div>
            </div>

            <Separator className="my-6 md:my-8" />

            {/* Stats Grid */}
            <div className="grid sm:grid-cols-3 gap-4 md:gap-6 mb-6 md:mb-8">
              <div className="text-center p-4 md:p-5 bg-soft-cloud rounded-none">
                <p className="font-display text-3xl md:text-4xl font-normal text-ink mb-1">{savedProducts.length}</p>
                <p className="text-caption-md text-mute">Saved Products</p>
              </div>
              <div className="text-center p-4 md:p-5 bg-soft-cloud rounded-none">
                <p className="font-display text-3xl md:text-4xl font-normal text-ink mb-1">{userMeasurements ? "Yes" : "No"}</p>
                <p className="text-caption-md text-mute">Body Measurements</p>
              </div>
              <div className="text-center p-4 md:p-5 bg-soft-cloud rounded-none">
                <p className="font-display text-3xl md:text-4xl font-normal text-ink mb-1">{completionPercent}%</p>
                <p className="text-caption-md text-mute">Profile Complete</p>
              </div>
            </div>

            {/* Saved Products */}
            {savedProducts.length > 0 && (
              <div className="mb-6 md:mb-8">
                <div className="flex items-center justify-between mb-4 md:mb-5">
                  <h3 className="font-display uppercase text-heading-md font-normal text-ink">Saved Products</h3>
                  <Link href="/saved" className="text-caption-md text-mute hover:text-ink transition-colors">View all →</Link>
                </div>
                <div className="space-y-3">
                  {savedProducts.map((product) => {
                    const productDataArray = (product as { products: { id: string; name: string; brand: string; price_minor_units: number; currency: string; category: string; platform: string; image_url: string | null; recommended_size: string; confidence: string }[] }).products || [];
                    const productData = productDataArray[0];
                    return (
                      <Link key={product.product_id} href={`/products/item/${productData?.id || product.product_id}`} className="block p-4 bg-soft-cloud rounded-none hover:bg-soft-cloud/80 transition-colors">
                        <div className="flex items-center gap-4">
                          <div className="w-16 h-16 bg-canvas rounded-none flex items-center justify-center">
                            <span className="text-caption-md text-stone">Image</span>
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="font-body-strong text-ink truncate">{productData?.name || "Saved Product"}</p>
                            <p className="text-caption-md text-mute">{productData?.brand || ""} • {productData?.category || ""}</p>
                          </div>
                          <div className="text-right">
                            {productData?.price_minor_units !== undefined && (
                              <p className="font-display text-heading-lg font-normal text-ink">₹{(productData.price_minor_units / 100).toLocaleString()}</p>
                            )}
                          </div>
                        </div>
                      </Link>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Recently Viewed - placeholder section */}
            <div>
              <div className="flex items-center justify-between mb-4 md:mb-5">
                <h3 className="font-display uppercase text-heading-md font-normal text-ink">Browse Products</h3>
                <Link href="/products" className="text-caption-md text-mute hover:text-ink transition-colors">Explore all →</Link>
              </div>
              <p className="text-body-md text-mute">
                Browse products across categories to find your perfect fit.
              </p>
            </div>
          </article>
        </div>

        <div className="space-y-6">
          {/* Body Measurement Status */}
          <article className="bg-canvas rounded-none p-6 md:p-8 border border-hairline">
            <div className="flex items-center justify-between mb-4 md:mb-5">
              <h3 className="font-display uppercase text-heading-md font-normal text-ink">Body Measurement Status</h3>
              <Link href="/profile/measurements" className="text-caption-md text-mute hover:text-ink transition-colors">Edit →</Link>
            </div>
            <div className="mb-4 md:mb-5">
              <div className="flex items-center justify-between mb-2">
                <span className="font-body-strong text-ink">Profile Completion</span>
                <span className="font-display text-heading-lg font-normal text-ink">{completionPercent}%</span>
              </div>
              <div className="h-2 md:h-3 bg-soft-cloud rounded-full overflow-hidden">
                <div className={`h-full bg-ink rounded-full transition-all duration-300`} style={{ width: `${completionPercent}%` }} />
              </div>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 text-sm">
              {measurementsData.map(({ field, label, value, unit }) => (
                <div key={field} className="p-3 md:p-4 bg-soft-cloud rounded-none text-center">
                  <p className="font-body-strong capitalize text-ink">{label}</p>
                  {value !== undefined ? (
                    <p className="text-caption-sm text-ink">{value} {unit}</p>
                  ) : (
                    <p className="text-caption-sm text-mute">--</p>
                  )}
                </div>
              ))}
            </div>
            {userMeasurements ? (
              <p className="text-center mt-4 md:mt-5 text-mute hover:text-ink transition-colors font-medium cursor-pointer" onClick={() => {}}>
                Update your measurements →
              </p>
            ) : (
              <Link href="/profile/measurements" className="block text-center mt-4 md:mt-5 text-mute hover:text-ink transition-colors font-medium">
                Complete your profile →
              </Link>
            )}
          </article>

          {/* Fit Preference */}
          {userPreferences && (
            <article className="bg-canvas rounded-none p-6 md:p-8 border border-hairline">
              <div className="flex items-center justify-between mb-4 md:mb-5">
                <h3 className="font-display uppercase text-heading-md font-normal text-ink">Fit Preference</h3>
                <Link href="/profile/preferences" className="text-caption-md text-mute hover:text-ink transition-colors">Edit →</Link>
              </div>
              <div className="p-4 bg-soft-cloud rounded-none">
                <p className="font-display text-2xl font-normal text-ink mb-2">{userPreferences.defaultFit}</p>
                <p className="text-caption-md text-mute">
                  {userPreferences.defaultFit === "slim" ? "Close to body, minimal ease" :
                   userPreferences.defaultFit === "regular" ? "Classic fit, comfortable ease" :
                   userPreferences.defaultFit === "relaxed" ? "Loose fit, extra room" :
                   "Intentionally large, maximum ease"}
                </p>
                {Object.keys(userPreferences.categoryPreferences || {}).length > 0 && (
                  <div className="mt-4">
                    <p className="text-caption-xs text-mute uppercase tracking-wider mb-2">Category Preferences</p>
                    <div className="flex flex-wrap gap-2">
                      {Object.entries(userPreferences.categoryPreferences as Record<string, string>).map(([category, fit]) => (
                        <span key={category} className="badge-promo text-[10px]">
                          {category}: {fit}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </article>
          )}
        </div>
      </div>
    </div>
  );
}

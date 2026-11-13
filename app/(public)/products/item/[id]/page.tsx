import Link from "next/link";
import { getProductByIdAction } from "@/actions/products";
import { getProductsAction } from "@/actions/products";
import { getRecommendationAction } from "@/actions/recommendations";
import type { SizeDeviation } from "@/lib/types/recommendations";

interface ProductData {
  id: string;
  name: string;
  brand?: { name: string };
  platform?: { name: string };
  category?: { name: string; slug: string };
  price_minor_units: number;
  currency: string;
  image_url: string | null;
  product_url: string;
  available_sizes: string[];
  description: string | null;
  sizeCharts?: { size: string; measurements: Record<string, number> }[];
  data_source?: string;
}

const confidenceLabels = {
  high: "High Confidence",
  medium: "Moderate Confidence",
  low: "Low Confidence",
  insufficient: "Insufficient Data",
};

const confidenceClasses: Record<string, string> = {
  high: "badge-confidence-high",
  medium: "badge-confidence-medium",
  low: "badge-confidence-low",
  insufficient: "badge-confidence-insufficient",
};

interface RecommendationResult {
  recommendedSize: string | null;
  confidence: "high" | "medium" | "low" | "insufficient";
  explanation: string;
  missingMeasurements: string[];
  sizeDeviations: SizeDeviation[];
  targetGarmentMeasurements: Record<string, number>;
  dataQualityScore: number;
}

function ProductDetailContent({ product, recommendation }: { product: ProductData | null; recommendation: RecommendationResult | { error: string } | null }) {
  const isError = recommendation && "error" in recommendation;
  const errorMessage = isError ? (recommendation as { error: string }).error : null;
  const rec = !isError && recommendation ? recommendation as RecommendationResult : null;

  const sizeChart = product?.sizeCharts?.length ? product.sizeCharts : [];
  const sizes = sizeChart.map((sc) => sc.size);
  const recommendedSize = rec?.recommendedSize || (sizes.length > 0 ? sizes[Math.floor(sizes.length / 2)] : null);
  const confidence = rec?.confidence || "insufficient";

  const price = product?.price_minor_units !== undefined ? (product.price_minor_units / 100) : 0;
  const brandName = product?.brand?.name || "Brand";
  const platformName = product?.platform?.name || "Platform";
  const categoryName = product?.category?.name || "Product";

  if (!product) {
    return (
      <div className="min-h-screen bg-canvas flex items-center justify-center px-4">
        <div className="text-center">
          <h1 className="font-display uppercase text-heading-xl font-normal text-ink mb-4">
            Product not found
          </h1>
          <Link href="/products" className="btn-primary">
            Browse All Products
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-canvas">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
        {/* Breadcrumb - Nike Style */}
        <nav className="mb-6 md:mb-8" aria-label="Breadcrumb">
          <ol className="flex items-center gap-2 text-caption-md text-mute">
            <li>
              <Link href="/products" className="hover:text-ink transition-colors">
                Products
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li>
              <Link href={`/products/category/${product.category?.slug || ""}`} className="hover:text-ink transition-colors">
                {categoryName}
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li className="text-ink font-medium" aria-current="page">
              {product.name}
            </li>
          </ol>
        </nav>

        <div className="grid lg:grid-cols-2 gap-8 md:gap-12 section-gap-top">
          {/* Gallery - Left Column */}
          <div className="space-y-4">
            {/* Main Image - Square Primary */}
            <div className="aspect-square bg-soft-cloud rounded-none overflow-hidden relative">
              <div className="absolute inset-0 bg-soft-cloud flex items-center justify-center">
                <span className="text-caption-md text-stone">Product Image</span>
              </div>

              {/* Category Badge */}
              <div className="absolute top-3 left-3 flex flex-col gap-2">
                <span className="badge-promo text-caption-xs">{categoryName}</span>
                <span className="badge-promo border border-stone">{product.data_source || "Data"}</span>
              </div>

              {/* Platform Badge on Image */}
              <div className="absolute top-3 right-3">
                <span className="btn-outline-on-image text-caption-sm px-3 py-1">{platformName}</span>
              </div>
            </div>

            {/* Thumbnail Rail - Vertical on Left */}
            <div className="flex gap-3">
              {Array.from({ length: 1 }).map((_, i) => (
                <button
                  key={i}
                  className="aspect-square w-20 md:w-24 flex-shrink-0 bg-soft-cloud rounded-none overflow-hidden border-2 border-transparent hover:border-ink transition-colors cursor-pointer"
                >
                  <span className="text-caption-sm text-stone block py-8 text-center">Thumb {i + 1}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Meta + CTA - Right Column */}
          <div className="space-y-6">
            {/* Meta Badges */}
            <div className="flex flex-wrap items-center gap-2 mb-4">
              <span className="text-caption-xs font-medium text-mute uppercase tracking-wider">{categoryName}</span>
              <span className="badge-promo border border-stone text-caption-xs">{product.data_source || "Data"}</span>
            </div>

            {/* Product Name */}
            <h1 className="font-display uppercase text-3xl md:text-4xl lg:text-5xl font-normal text-ink tracking-tight mb-2">
              {product.name}
            </h1>

            {/* Brand */}
            <p className="text-body-md text-mute mb-6">{brandName}</p>

            {/* Price Row */}
            <div className="flex items-baseline gap-4 mb-6">
              <span className="font-display text-heading-xl font-normal text-ink">
                ₹{price.toLocaleString()}
              </span>
            </div>

            {/* Recommendation Panel - Nike Style */}
            <div className="p-5 bg-soft-cloud rounded-none border border-hairline mb-6">
              {isError ? (
                <div className="p-4 bg-error-light border border-error/20 rounded-xl text-error text-sm">
                  {errorMessage}
                  <div className="mt-3">
                    <Link href="/profile/measurements" className="text-sm font-medium text-primary-700 underline underline-offset-4 hover:text-primary-900">
                      Create your fit profile to get personalized recommendations
                    </Link>
                  </div>
                </div>
              ) : rec ? (
                <>
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-12 h-12 rounded-full bg-success-light flex items-center justify-center flex-shrink-0">
                      <svg className="w-6 h-6 text-success" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    </div>
                    <div>
                      <p className="font-body-strong text-ink">
                        Recommended Size: <span className="text-ink font-display uppercase text-heading-lg">{recommendedSize}</span>
                      </p>
                      <p className="text-caption-md text-charcoal mt-1">
                        {rec?.explanation || `Based on your measurements and this brand&apos;s size chart`}
                      </p>
                    </div>
                  </div>
                  <span className={`badge-confidence ${confidenceClasses[confidence] || "badge-confidence-insufficient"}`}>
                    {confidenceLabels[confidence]}
                  </span>
                </>
              ) : null}
            </div>

            {/* Missing Data Warning */}
            {rec?.missingMeasurements && rec.missingMeasurements.length > 0 && (
              <div className="border-t border-hairline pt-6 mb-6">
                <h3 className="font-display uppercase text-heading-md font-normal text-ink mb-4">
                  Add Measurements for Better Recommendations
                </h3>
                <div className="text-caption-md text-charcoal space-y-3">
                  <p>Add these measurements to your profile for more accurate recommendations:</p>
                  <ul className="list-disc list-inside text-charcoal mt-2">
                    {rec.missingMeasurements.map((m) => (
                      <li key={m}>{m}</li>
                    ))}
                  </ul>
                  <Link href="/profile/measurements" className="inline-flex items-center gap-2 text-sm font-medium text-primary-700 underline underline-offset-4 hover:text-primary-900 mt-3">
                    Go to Measurements &rarr;
                  </Link>
                </div>
              </div>
            )}

            {/* Size Selector - 48x48px Pills */}
            <div className="border-t border-hairline pt-6 mb-6">
              <h3 className="font-display uppercase text-heading-md font-normal text-ink mb-4">
                Select Size
              </h3>
              {sizes.length > 0 ? (
                <>
                  <div className="flex flex-wrap gap-3 mb-4">
                    {sizes.map((size) => (
                      <button
                        key={size}
                        className={`w-12 h-12 rounded-full border-2 text-caption-md font-medium transition-all ${
                          size === recommendedSize
                            ? "border-ink bg-soft-cloud text-ink"
                            : "border-hairline text-ash hover:border-ink hover:bg-soft-cloud"
                        }`}
                      >
                        {size}
                      </button>
                    ))}
                  </div>
                  {recommendedSize && (
                    <p className="text-caption-md text-success font-medium">Your recommended size</p>
                  )}
                </>
              ) : (
                <p className="text-caption-md text-mute">No sizes available</p>
              )}
            </div>

            {/* CTAs - Primary + Secondary */}
            <div className="flex gap-3 mb-6">
              <Link
                href={product.product_url || "#"}
                className="btn-primary flex-1 text-center"
              >
                Buy on {platformName}
              </Link>
              <button
                onClick={() => {}}
                className="btn-secondary text-center"
              >
                Save for Later
              </button>
            </div>

            {/* Size Chart Table - Sticky Header */}
            {sizeChart.length > 0 && (
              <div className="border-t border-hairline pt-6 mb-6">
                <h3 className="font-display uppercase text-heading-md font-normal text-ink mb-4">
                  Size Chart (cm)
                </h3>
                <div className="overflow-x-auto">
                  <table className="w-full text-caption-md">
                    <thead className="sticky top-0 z-10">
                      <tr className="border-b border-hairline">
                        <th className="text-left py-3 px-4 font-body-strong text-ink bg-canvas sticky top-0">
                          Size
                        </th>
                        {Object.keys(Object.values(sizeChart)[0]?.measurements || {}).map((key) => (
                          <th key={key} className="text-left py-3 px-4 font-body-strong text-ink bg-canvas sticky top-0 capitalize">
                            {key}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {sizeChart.map((entry) => (
                        <tr key={entry.size} className={`border-b border-hairline/50 ${entry.size === recommendedSize ? "bg-soft-cloud" : ""}`}>
                          <td className={`py-3 px-4 font-body-strong ${entry.size === recommendedSize ? "text-ink" : "text-ash"}`}>
                            {entry.size} {entry.size === recommendedSize && <span className="ml-2 text-success">✓</span>}
                          </td>
                          {Object.values(entry.measurements).map((val, idx) => (
                            <td key={idx} className="py-3 px-4 text-charcoal">{val}</td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* Product Details */}
            <div className="border-t border-hairline pt-6">
              <h3 className="font-display uppercase text-heading-md font-normal text-ink mb-4">
                Product Details
              </h3>
              <dl className="space-y-3 divide-y divide-hairline/50">
                <div className="py-3 flex justify-between">
                  <dt className="text-body-md text-charcoal">Material</dt>
                  <dd className="text-body-md text-ink text-right">{product.description || "See product page for details"}</dd>
                </div>
                <div className="py-3 flex justify-between">
                  <dt className="text-body-md text-charcoal">Platform</dt>
                  <dd className="text-body-md text-ink text-right">{platformName}</dd>
                </div>
                <div className="py-3 flex justify-between">
                  <dt className="text-body-md text-charcoal">Available Sizes</dt>
                  <dd className="text-body-md text-ink text-right">{product.available_sizes?.join(", ") || "N/A"}</dd>
                </div>
                <div className="py-3 flex justify-between">
                  <dt className="text-body-md text-charcoal">Data Source</dt>
                  <dd className="text-body-md text-ink text-right">{product.data_source || "Unknown"}</dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export async function generateStaticParams() {
  const { products } = await getProductsAction({ limit: 100 });
  return products.map((p) => ({ id: p.id }));
}

export default async function ProductDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = await params;
  const [product, recommendation] = await Promise.all([
    getProductByIdAction(resolvedParams.id),
    getRecommendationAction(resolvedParams.id),
  ]);
  return (
    <ProductDetailContent product={product} recommendation={recommendation} />
  );
}

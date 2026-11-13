import Link from "next/link";
import { getRecommendationAction } from "@/actions/recommendations";
import type { SizeDeviation } from "@/lib/types/recommendations";

interface ProductData {
  category: string;
  name: string;
  brand: string;
  platform: string;
  price: number;
  colors: string[];
  images: number;
}

const productsData: Record<string, ProductData> = {
  "t-shirts": { category: "t-shirts", name: "Classic Cotton T-Shirt", brand: "Levi's", platform: "Amazon", price: 999, colors: ["White", "Black", "Navy", "Grey"], images: 4 },
  "shirts": { category: "shirts", name: "Oxford Cotton Shirt", brand: "Van Heusen", platform: "Myntra", price: 1499, colors: ["White", "Light Blue", "Pink"], images: 3 },
  "jeans": { category: "jeans", name: "Slim Fit Stretch Jeans", brand: "Wrangler", platform: "Flipkart", price: 1899, colors: ["Blue", "Black", "Dark Blue"], images: 4 },
  "trousers": { category: "trousers", name: "Chino Trousers", brand: "Allen Solly", platform: "AJIO", price: 1699, colors: ["Beige", "Navy", "Olive", "Black"], images: 3 },
  "jackets": { category: "jackets", name: "Denim Jacket", brand: "Lee", platform: "Tata CLiQ", price: 2499, colors: ["Blue", "Black"], images: 4 },
  "dresses": { category: "dresses", name: "Floral Midi Dress", brand: "Max Fashion", platform: "Nykaa Fashion", price: 1299, colors: ["Floral Blue", "Floral Red"], images: 3 },
};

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

function ProductDetailContent({ productId, recommendation }: { productId: string; recommendation: RecommendationResult | { error: string } | null }) {
  const category = productId.split("-")[0];
  const product = productsData[category] || productsData["t-shirts"];

  const isError = recommendation && "error" in recommendation;
  const errorMessage = isError ? (recommendation as { error: string }).error : null;
  const rec = !isError && recommendation ? recommendation as RecommendationResult : null;

  const sizeCharts: Record<string, Record<string, Record<string, number>>> = {
    "t-shirts": {
      "S": { chest: 92, shoulder: 40, length: 68 },
      "M": { chest: 98, shoulder: 42, length: 70 },
      "L": { chest: 104, shoulder: 44, length: 72 },
      "XL": { chest: 110, shoulder: 46, length: 74 },
      "XXL": { chest: 116, shoulder: 48, length: 76 },
    },
    "shirts": {
      "S": { chest: 96, neck: 38, shoulder: 41, sleeve: 62 },
      "M": { chest: 102, neck: 40, shoulder: 43, sleeve: 63 },
      "L": { chest: 108, neck: 42, shoulder: 45, sleeve: 64 },
      "XL": { chest: 114, neck: 44, shoulder: 47, sleeve: 65 },
    },
    "jeans": {
      "28": { waist: 71, hips: 94, inseam: 80 },
      "30": { waist: 76, hips: 99, inseam: 81 },
      "32": { waist: 81, hips: 104, inseam: 82 },
      "34": { waist: 86, hips: 109, inseam: 83 },
      "36": { waist: 91, hips: 114, inseam: 84 },
    },
    "trousers": {
      "28": { waist: 71, hips: 96, inseam: 80 },
      "30": { waist: 76, hips: 101, inseam: 81 },
      "32": { waist: 81, hips: 106, inseam: 82 },
      "34": { waist: 86, hips: 111, inseam: 83 },
    },
    "jackets": {
      "S": { chest: 104, shoulder: 44, sleeve: 63, length: 68 },
      "M": { chest: 110, shoulder: 46, sleeve: 64, length: 70 },
      "L": { chest: 116, shoulder: 48, sleeve: 65, length: 72 },
      "XL": { chest: 122, shoulder: 50, sleeve: 66, length: 74 },
    },
    "dresses": {
      "S": { bust: 90, waist: 72, hips: 96, shoulder: 38 },
      "M": { bust: 96, waist: 78, hips: 102, shoulder: 40 },
      "L": { bust: 102, waist: 84, hips: 108, shoulder: 42 },
      "XL": { bust: 108, waist: 90, hips: 114, shoulder: 44 },
    },
  };

  const sizeChart = sizeCharts[category] || sizeCharts["t-shirts"];
  const sizes = Object.keys(sizeChart);
  const recommendedSize = rec?.recommendedSize || sizes[Math.floor(sizes.length / 2)];
  const confidence = rec?.confidence || "insufficient";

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
              <Link href={`/products/category/${category}`} className="hover:text-ink transition-colors">
                {product.category}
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

              {/* Badges on Image */}
              <div className="absolute top-3 left-3 flex flex-col gap-2">
                <span className="badge-promo text-caption-xs">{product.category}</span>
                <span className="badge-promo border border-stone">Mock Data</span>
              </div>

              {/* Platform Badge on Image */}
              <div className="absolute top-3 right-3">
                <span className="btn-outline-on-image text-caption-sm px-3 py-1">{product.platform}</span>
              </div>
            </div>

            {/* Thumbnail Rail - Vertical on Left */}
            <div className="flex gap-3">
              {Array.from({ length: product.images }).map((_, i) => (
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
              <span className="text-caption-xs font-medium text-mute uppercase tracking-wider">{product.category}</span>
              <span className="badge-promo border border-stone text-caption-xs">Mock Data</span>
            </div>

            {/* Product Name */}
            <h1 className="font-display uppercase text-3xl md:text-4xl lg:text-5xl font-normal text-ink tracking-tight mb-2">
              {product.name}
            </h1>

            {/* Brand */}
            <p className="text-body-md text-mute mb-6">{product.brand}</p>

            {/* Price Row */}
            <div className="flex items-baseline gap-4 mb-6">
              <span className="font-display text-heading-xl font-normal text-ink">
                ₹{product.price.toLocaleString()}
              </span>
              <span className="text-mute line-through">₹{Math.floor(product.price * 1.3).toLocaleString()}</span>
              <span className="badge-sale text-caption-md">
                {Math.floor((1 - product.price / (product.price * 1.3)) * 100)}% OFF
              </span>
            </div>

            {/* Recommendation Panel - Nike Style */}
            <div className="p-5 bg-soft-cloud rounded-none border border-hairline mb-6">
              {isError ? (
                <div className="p-4 bg-error-light border border-error/20 rounded-xl text-error text-sm">
                  {errorMessage}
                  <div className="mt-3 mt-3">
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
                <p className="text-caption-md text-success font-medium">✓ Your recommended size</p>
              )}
            </div>

            {/* CTAs - Primary + Secondary */}
            <div className="flex gap-3 mb-6">
              <Link
                href={`/${product.platform.toLowerCase()}`}
                className="btn-primary flex-1 text-center"
              >
                Buy on {product.platform}
              </Link>
              <Link
                href="#"
                className="btn-secondary text-center"
              >
                Save for Later
              </Link>
            </div>

            {/* Size Chart Table - Sticky Header */}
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
                      {Object.keys(Object.values(sizeChart)[0]).map((key) => (
                        <th key={key} className="text-left py-3 px-4 font-body-strong text-ink bg-canvas sticky top-0 capitalize">
                          {key}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {Object.entries(sizeChart).map(([size, measurements]) => (
                      <tr key={size} className={`border-b border-hairline/50 ${size === recommendedSize ? "bg-soft-cloud" : ""}`}>
                        <td className={`py-3 px-4 font-body-strong ${size === recommendedSize ? "text-ink" : "text-ash"}`}>
                          {size} {size === recommendedSize && <span className="ml-2 text-success">✓</span>}
                        </td>
                        {Object.values(measurements).map((val, idx) => (
                          <td key={idx} className="py-3 px-4 text-charcoal">{val}</td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Product Details - Accordion Style */}
            <div className="border-t border-hairline pt-6">
              <h3 className="font-display uppercase text-heading-md font-normal text-ink mb-4">
                Product Details
              </h3>
              <dl className="space-y-3 divide-y divide-hairline/50">
                <div className="py-3 flex justify-between">
                  <dt className="text-body-md text-charcoal">Material</dt>
                  <dd className="text-body-md text-ink text-right">100% Cotton (Medium stretch)</dd>
                </div>
                <div className="py-3 flex justify-between">
                  <dt className="text-body-md text-charcoal">Fit</dt>
                  <dd className="text-body-md text-ink text-right">Regular</dd>
                </div>
                <div className="py-3 flex justify-between">
                  <dt className="text-body-md text-charcoal">Care</dt>
                  <dd className="text-body-md text-ink text-right">Machine wash cold, tumble dry low</dd>
                </div>
                <div className="py-3 flex justify-between">
                  <dt className="text-body-md text-charcoal">Origin</dt>
                  <dd className="text-body-md text-ink text-right">Made in India</dd>
                </div>
                <div className="py-3 flex justify-between">
                  <dt className="text-body-md text-charcoal">Colors available</dt>
                  <dd className="text-body-md text-ink text-right">{product.colors.join(", ")}</dd>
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
  const params: { id: string }[] = [];
  const categories = Object.keys(productsData);
  categories.forEach(cat => {
    for (let i = 1; i <= 12; i++) {
      params.push({ id: `${cat}-${i}` });
    }
  });
  return params;
}

export default async function ProductDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = await params;
  const recommendation = await getRecommendationAction(resolvedParams.id);
  return (
    <ProductDetailContent productId={resolvedParams.id} recommendation={recommendation} />
  );
}
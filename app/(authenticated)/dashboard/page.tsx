"use client";

import Link from "next/link";
import { Avatar } from "@/components/ui/avatar";
import { Separator } from "@/components/ui/separator";

export default function DashboardPage() {

  return (
    <div className="max-w-6xl mx-auto space-y-8 section-gap-top">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8 md:mb-12">
        <div>
          <h1 className="font-display uppercase text-3xl md:text-4xl font-normal text-ink mb-2">
            Dashboard
          </h1>
          <p className="text-body-md text-mute">
            Welcome back! Here&apos;s your fit profile overview.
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
              <Avatar src={null} fallback="JD" size="2xl" />
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <h2 className="font-display uppercase text-2xl md:text-3xl font-normal text-ink">John Doe</h2>
                  <span className="badge-promo border border-stone text-caption-xs">Premium</span>
                </div>
                <p className="text-body-md text-mute">john.doe@example.com</p>
                <p className="text-caption-md text-stone mt-1">Member since January 2024</p>
              </div>
            </div>

            <Separator className="my-6 md:my-8" />

            {/* Stats Grid */}
            <div className="grid sm:grid-cols-3 gap-4 md:gap-6 mb-6 md:mb-8">
              <div className="text-center p-4 md:p-5 bg-soft-cloud rounded-none">
                <p className="font-display text-3xl md:text-4xl font-normal text-ink mb-1">3</p>
                <p className="text-caption-md text-mute">Saved Products</p>
              </div>
              <div className="text-center p-4 md:p-5 bg-soft-cloud rounded-none">
                <p className="font-display text-3xl md:text-4xl font-normal text-ink mb-1">2</p>
                <p className="text-caption-md text-mute">Recently Viewed</p>
              </div>
              <div className="text-center p-4 md:p-5 bg-soft-cloud rounded-none">
                <p className="font-display text-3xl md:text-4xl font-normal text-ink mb-1">6</p>
                <p className="text-caption-md text-mute">Categories Ready</p>
              </div>
            </div>

            {/* Saved Products */}
            <div className="mb-6 md:mb-8">
              <div className="flex items-center justify-between mb-4 md:mb-5">
                <h3 className="font-display uppercase text-heading-md font-normal text-ink">Saved Products</h3>
                <Link href="/saved" className="text-caption-md text-mute hover:text-ink transition-colors">View all →</Link>
              </div>
              <div className="space-y-3">
                {[
                  { id: 1, name: "Classic Cotton T-Shirt", brand: "Levi's", price: 999, recommendedSize: "M", confidence: "high", category: "t-shirts" },
                  { id: 2, name: "Slim Fit Jeans", brand: "Wrangler", price: 1899, recommendedSize: "32", confidence: "high", category: "jeans" },
                  { id: 3, name: "Oxford Shirt", brand: "Van Heusen", price: 1499, recommendedSize: "L", confidence: "medium", category: "shirts" },
                ].map((product) => (
                  <Link key={product.id} href={`/products/item/${product.id}`} className="block p-4 bg-soft-cloud rounded-none hover:bg-soft-cloud/80 transition-colors">
                    <div className="flex items-center gap-4">
                      <div className="w-16 h-16 bg-canvas rounded-none flex items-center justify-center">
                        <span className="text-caption-md text-stone">Image</span>
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-body-strong text-ink truncate">{product.name}</p>
                        <p className="text-caption-md text-mute">{product.brand} • {product.category}</p>
                      </div>
                      <div className="text-right">
                        <p className="font-display text-heading-lg font-normal text-ink">₹{product.price.toLocaleString()}</p>
                        <span className={`badge-confidence text-caption-xs ${
                          product.confidence === "high" ? "badge-confidence-high" :
                          product.confidence === "medium" ? "badge-confidence-medium" :
                          "badge-confidence-low"
                        }`}>
                          Size {product.recommendedSize}
                        </span>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>

            {/* Recently Viewed */}
            <div>
              <div className="flex items-center justify-between mb-4 md:mb-5">
                <h3 className="font-display uppercase text-heading-md font-normal text-ink">Recently Viewed</h3>
                <Link href="/products" className="text-caption-md text-mute hover:text-ink transition-colors">Browse more →</Link>
              </div>
              <div className="grid sm:grid-cols-2 gap-4">
                {[
                  { id: 4, name: "Denim Jacket", brand: "Lee", price: 2499, category: "jackets" },
                  { id: 5, name: "Chino Trousers", brand: "Allen Solly", price: 1699, category: "trousers" },
                ].map((product) => (
                  <Link key={product.id} href={`/products/item/${product.id}`} className="p-4 bg-soft-cloud rounded-none hover:bg-soft-cloud/80 transition-colors">
                    <p className="font-body-strong text-ink truncate">{product.name}</p>
                    <p className="text-caption-md text-mute">{product.brand} • {product.category}</p>
                    <p className="font-display text-heading-lg font-normal text-ink mt-2">₹{product.price.toLocaleString()}</p>
                  </Link>
                ))}
              </div>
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
                <span className="font-display text-heading-lg font-normal text-ink">{Math.round((9 / 9) * 100)}%</span>
              </div>
              <div className="h-2 md:h-3 bg-soft-cloud rounded-full overflow-hidden">
                <div className="h-full bg-ink rounded-full transition-all duration-300" style={{ width: "100%" }} />
              </div>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 text-sm">
              {[
                { field: "height", value: 175 },
                { field: "weight", value: 70 },
                { field: "chest", value: 96 },
                { field: "waist", value: 82 },
                { field: "hips", value: 98 },
                { field: "shoulderWidth", value: 42 },
                { field: "neck", value: 39 },
                { field: "sleeveLength", value: 62 },
                { field: "inseam", value: 80 },
              ].map(({ field, value }) => (
                <div key={field} className="p-3 md:p-4 bg-soft-cloud rounded-none text-center">
                  <p className="font-body-strong capitalize text-ink">{field}</p>
                  <p className="text-caption-sm text-ink">{value} cm</p>
                </div>
              ))}
            </div>
            <Link href="/profile/measurements" className="block text-center mt-4 md:mt-5 text-mute hover:text-ink transition-colors font-medium">
              Complete your profile →
            </Link>
          </article>
        </div>
      </div>
    </div>
  );
}
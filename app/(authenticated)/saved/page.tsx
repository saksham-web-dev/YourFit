"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { getSavedProductsAction } from "@/actions/saved";
import { formatPrice } from "@/lib/utils/formatting";

interface Product {
  id: string;
  name: string;
  brand: string;
  price_minor_units: number;
  currency: string;
  category: string;
  platform: string;
  confidence: ConfidenceLevel;
  recommended_size: string;
}

interface SavedItem {
  product_id: string;
  created_at: string;
  products: Product[];
}

type ConfidenceLevel = "high" | "medium" | "low" | "insufficient";

function SavedProductCard({ item }: { item: SavedItem }) {
  const product = item.products[0];
  const confidenceColors = {
    high: "badge-confidence-high",
    medium: "badge-confidence-medium",
    low: "badge-confidence-low",
    insufficient: "badge-confidence-insufficient",
  };

  return (
    <Link key={product.id} href={`/products/item/${product.id}`} className="group">
      <article className="product-card group">
        {/* Image - Full bleed on soft-cloud */}
        <div className="product-card-image relative overflow-hidden">
          <div className="absolute inset-0 bg-soft-cloud flex items-center justify-center">
            <span className="text-caption-md text-stone">Product Image</span>
          </div>

          {/* Category Badge */}
          <div className="absolute top-2 left-2 animate-slide-up">
            <span className="badge-promo text-caption-xs">
              {product.category}
            </span>
          </div>

          {/* Confidence Badge */}
          <div className="absolute top-2 right-2 animate-slide-up delay-1">
            <span className={`badge-confidence ${confidenceColors[product.confidence]}`}>
              {product.confidence === "high" ? "High" :
               product.confidence === "medium" ? "Medium" :
               product.confidence === "low" ? "Low" : "Insufficient"}
            </span>
          </div>

          {/* Swatch Dots */}
          <div className="absolute bottom-2 left-2 right-2 flex justify-center gap-1 animate-slide-up delay-2">
            <span className="swatch-dot bg-ink" />
            <span className="swatch-dot bg-stone" />
            <span className="swatch-dot bg-soft-cloud border border-hairline" />
            <span className="swatch-dot bg-sale" />
          </div>
        </div>

        {/* Content */}
        <div className="p-4 md:p-5">
          <h3 className="font-display uppercase text-heading-md font-normal text-ink mb-1 line-clamp-1 group-hover:text-ink transition-colors">
            {product.name}
          </h3>
          <p className="text-caption-md text-mute mb-2">{product.brand}</p>
          <div className="flex items-baseline justify-between">
            <span className="font-display text-heading-lg font-normal text-ink">
              {formatPrice(product.price_minor_units, product.currency)}
            </span>
            <span className="badge-confidence-high text-caption-sm">
              Your size: {product.recommended_size}
            </span>
          </div>
          <p className="text-caption-xs text-stone mt-2">
            Saved {new Date(item.created_at).toLocaleDateString()}
          </p>
        </div>
      </article>
    </Link>
  );
}

function SavedEmptyState() {
  return (
    <div className="text-center py-12 md:py-16">
      <svg className="w-16 h-16 mx-auto text-stone mb-4 md:mb-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
      </svg>
      <h3 className="font-display uppercase text-heading-lg font-normal text-ink mb-2 md:mb-3">
        No saved products yet
      </h3>
      <p className="text-body-md text-mute mb-6 md:mb-8">
        Start browsing and save items you like
      </p>
      <Link href="/products">
        <button className="rounded-full h-12 px-8 text-button-md font-medium bg-ink text-on-primary hover:bg-ink/90 active:scale-[0.95] active:opacity-50 transition-all duration-150">
          Browse Products
        </button>
      </Link>
    </div>
  );
}

function SavedLoading() {
  const loadingItems = [1, 2, 3, 4, 5, 6].map((_, i) => (
    <article key={i} className="animate-pulse product-card">
      <div className="product-card-image" />
      <div className="p-4 md:p-5">
        <div className="h-5 bg-soft-cloud rounded-none w-3/4 mb-2"></div>
        <div className="h-4 bg-soft-cloud rounded-none w-1/2 mb-2"></div>
        <div className="h-6 bg-soft-cloud rounded-none w-1/3"></div>
      </div>
    </article>
  ));

  return (
    <div className="max-w-4xl mx-auto space-y-8 section-gap-top">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8 md:mb-12">
        <div>
          <h1 className="font-display uppercase text-3xl md:text-4xl font-normal text-ink mb-2">
            Saved Products
          </h1>
          <p className="text-body-md text-mute">Loading...</p>
        </div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6">
        {loadingItems}
      </div>
    </div>
  );
}

export default function SavedPage() {
  const [savedProducts, setSavedProducts] = useState<SavedItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadSaved = async () => {
      try {
        const result = await getSavedProductsAction();
        if (result.savedProducts) {
          setSavedProducts(result.savedProducts as SavedItem[]);
          setError(null);
        } else if (result.error) {
          setError(result.error);
        }
      } catch (err) {
        setError("Failed to load saved products. Please try again.");
        console.error("Saved products load error:", err);
      } finally {
        setLoading(false);
      }
    };
    loadSaved();
  }, []);

  if (loading) return <SavedLoading />;

  if (error) {
    return (
      <div className="max-w-4xl mx-auto space-y-8 section-gap-top">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8 md:mb-12">
          <div>
            <h1 className="font-display uppercase text-3xl md:text-4xl font-normal text-ink mb-2">
              Saved Products
            </h1>
            <p className="text-body-md text-mute">Something went wrong</p>
          </div>
          <Link href="/products">
            <button className="rounded-full h-12 px-8 text-button-md font-medium bg-ink text-on-primary hover:bg-ink/90 active:scale-[0.95] active:opacity-50 transition-all duration-150">
              Continue Shopping
            </button>
          </Link>
        </div>
        <div className="text-center py-12 md:py-16">
          <div className="p-4 bg-error-light border border-error/20 rounded-xl text-error text-sm inline-block mx-auto">
            {error}
          </div>
          <Link href="/products" className="mt-6 inline-block">
            <button className="rounded-full h-12 px-8 text-button-md font-medium bg-ink text-on-primary hover:bg-ink/90 active:scale-[0.95] active:opacity-50 transition-all duration-150">
              Browse Products
            </button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-8 section-gap-top">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8 md:mb-12">
        <div>
          <h1 className="font-display uppercase text-3xl md:text-4xl font-normal text-ink mb-2">
            Saved Products
          </h1>
          <p className="text-body-md text-mute">{savedProducts.length} items saved for later</p>
        </div>
        <Link href="/products">
          <button className="rounded-full h-12 px-8 text-button-md font-medium bg-ink text-on-primary hover:bg-ink/90 active:scale-[0.95] active:opacity-50 transition-all duration-150">
            Continue Shopping
          </button>
        </Link>
      </div>

      {savedProducts.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6">
          {savedProducts.map((item: SavedItem) => (
            <SavedProductCard key={item.products[0].id} item={item} />
          ))}
        </div>
      ) : (
        <SavedEmptyState />
      )}
    </div>
  );
}
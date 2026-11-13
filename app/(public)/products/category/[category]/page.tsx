import { Suspense } from "react";
import Link from "next/link";

const categories = [
  { slug: "t-shirts", name: "T-Shirts", description: "Everyday essentials with perfect shoulder and chest fit" },
  { slug: "shirts", name: "Shirts", description: "Formal and casual shirts with precise neck and sleeve measurements" },
  { slug: "jeans", name: "Jeans", description: "Denim that fits your waist, hips, and inseam perfectly" },
  { slug: "trousers", name: "Trousers", description: "Work and casual trousers tailored to your measurements" },
  { slug: "jackets", name: "Jackets", description: "Outerwear with layering allowance for chest and shoulders" },
  { slug: "dresses", name: "Dresses", description: "Dresses fitted at bust, waist, and hips for your silhouette" },
];

function CategoryContent({ categorySlug }: { categorySlug: string }) {
  const category = categories.find(c => c.slug === categorySlug);

  if (!category) {
    return (
      <div className="min-h-screen bg-canvas flex items-center justify-center px-4">
        <div className="text-center">
          <h1 className="font-display uppercase text-heading-xl font-normal text-ink mb-4">
            Category not found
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
        <nav className="mb-8 md:mb-12" aria-label="Breadcrumb">
          <ol className="flex items-center gap-2 text-caption-md text-mute">
            <li>
              <Link href="/products" className="hover:text-ink transition-colors">
                Products
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li className="text-ink font-medium" aria-current="page">
              {category.name}
            </li>
          </ol>
        </nav>

        {/* Category Hero */}
        <div className="mb-8 md:mb-12 section-gap-bottom">
          <h1 className="font-display uppercase text-3xl md:text-4xl lg:text-5xl font-normal text-ink tracking-tight mb-3 md:mb-4">
            {category.name}
          </h1>
          <p className="text-body-md text-mute max-w-2xl">
            {category.description}
          </p>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6">
          {Array.from({ length: 12 }).map((_, i) => (
            <Link key={i} href={`/products/item/${category.slug}-${i + 1}`}>
              <article className="product-card group">
                {/* Image - Full bleed on soft-cloud */}
                <div className="product-card-image relative overflow-hidden">
                  <div className="absolute inset-0 bg-soft-cloud flex items-center justify-center">
                    <span className="text-caption-md text-stone">Product Image</span>
                  </div>

                  {/* Category Badge */}
                  <div className="absolute top-2 left-2 animate-slide-up">
                    <span className="badge-promo text-caption-xs">
                      {category.name}
                    </span>
                  </div>

                  {/* Swatch Dots */}
                  <div className="absolute bottom-2 left-2 right-2 flex justify-center gap-1 animate-slide-up delay-1">
                    <span className="swatch-dot bg-ink" />
                    <span className="swatch-dot bg-stone" />
                    <span className="swatch-dot bg-soft-cloud border border-hairline" />
                    <span className="swatch-dot bg-sale" />
                  </div>
                </div>

                {/* Content */}
                <div className="p-4 md:p-5">
                  <h3 className="font-display uppercase text-heading-md font-normal text-ink mb-1 line-clamp-1 group-hover:text-ink transition-colors">
                    {category.name} #{i + 1}
                  </h3>
                  <p className="text-caption-md text-mute mb-2">Brand Name</p>
                  <div className="flex items-baseline justify-between">
                    <span className="font-display text-heading-lg font-normal text-ink">
                      ₹{(i * 173) % 3000 + 799}
                    </span>
                    <span className="badge-confidence-high text-caption-sm">
                      Your size: M
                    </span>
                  </div>
                </div>
              </article>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

export async function generateStaticParams() {
  return categories.map(c => ({ category: c.slug }));
}

export default async function CategoryPage({ params }: { params: Promise<{ category: string }> }) {
  const resolvedParams = await params;
  return (
    <Suspense fallback={<div className="min-h-screen bg-canvas flex items-center justify-center">Loading...</div>}>
      <CategoryContent categorySlug={resolvedParams.category} />
    </Suspense>
  );
}
import Link from "next/link";
import { getProductsAction } from "@/actions/products";

interface CategoryInfo {
  slug: string;
  name: string;
  description: string;
}

const CATEGORIES: Record<string, CategoryInfo> = {
  "t-shirts": { slug: "t-shirts", name: "T-Shirts", description: "Everyday essentials with perfect shoulder and chest fit" },
  "shirts": { slug: "shirts", name: "Shirts", description: "Formal and casual shirts with precise neck and sleeve measurements" },
  "jeans": { slug: "jeans", name: "Jeans", description: "Denim that fits your waist, hips, and inseam perfectly" },
  "trousers": { slug: "trousers", name: "Trousers", description: "Work and casual trousers tailored to your measurements" },
  "jackets": { slug: "jackets", name: "Jackets", description: "Outerwear with layering allowance for chest and shoulders" },
  "dresses": { slug: "dresses", name: "Dresses", description: "Dresses fitted at bust, waist, and hips for your silhouette" },
};

function ProductCard({ product }: { product: { id: string; name: string; brand?: { name: string }; price_minor_units: number; category?: { name: string } } }) {
  const brandName = product.brand?.name || "Brand";
  const price = product.price_minor_units !== undefined ? (product.price_minor_units / 100) : 0;

  return (
    <Link href={`/products/item/${product.id}`}>
      <article className="product-card group">
        {/* Image - Full bleed on soft-cloud */}
        <div className="product-card-image relative overflow-hidden">
          <div className="absolute inset-0 bg-soft-cloud flex items-center justify-center">
            <span className="text-caption-md text-stone">Product Image</span>
          </div>

          {/* Category Badge */}
          <div className="absolute top-2 left-2 animate-slide-up">
            <span className="badge-promo text-caption-xs">
              {product.category?.name || "Product"}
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
            {product.name}
          </h3>
          <p className="text-caption-md text-mute mb-2">{brandName}</p>
          <div className="flex items-baseline justify-between">
            <span className="font-display text-heading-lg font-normal text-ink">
              ₹{price.toLocaleString()}
            </span>
          </div>
        </div>
      </article>
    </Link>
  );
}

export default async function CategoryPage({ params }: { params: Promise<{ category: string }> }) {
  const resolvedParams = await params;
  const categorySlug = resolvedParams.category;
  const category = CATEGORIES[categorySlug];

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

  const { products: productList, total } = await getProductsAction({ category: categorySlug, limit: 24 });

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
            {category.description} ({total} products available)
          </p>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6">
          {productList.length > 0 ? (
            productList.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))
          ) : (
            <div className="lg:col-span-4 text-center py-12">
              <p className="text-body-md text-mute">No products available in this category yet.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

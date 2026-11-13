import Link from "next/link";
import { getProductsAction, getCategoriesAction, getBrandsAction, getPlatformsAction } from "@/actions/products";
import { formatPrice } from "@/lib/utils/formatting";

interface Product {
  id: string;
  name: string;
  brand?: { name: string; slug: string } | null;
  platform?: { name: string; slug: string } | null;
  category?: { slug: string; name: string } | null;
  price_minor_units: number;
  currency: string;
  available_sizes: string[];
  sizeCharts?: { size: string; measurements: Record<string, number> }[];
  confidence?: string;
  recommended_size?: string;
}

async function getFilterOptions() {
  const [categories, brands, platforms] = await Promise.all([
    getCategoriesAction(),
    getBrandsAction(),
    getPlatformsAction(),
  ]);

  return {
    categories: categories.map(c => ({ slug: c.slug, name: c.display_name })),
    brands: brands.map(b => ({ slug: b.slug, name: b.name })),
    platforms: platforms.map(p => ({ slug: p.slug, name: p.name })),
  };
}

async function ProductsContent({
  searchParams,
}: {
  searchParams: Promise<{
    category?: string;
    brand?: string;
    platform?: string;
    priceMin?: string;
    priceMax?: string;
    size?: string;
    search?: string;
    page?: string;
    sortBy?: string;
  }>;
}) {
  const resolvedParams = await searchParams;
  const page = parseInt(resolvedParams.page || "1");
  const limit = 12;

  const { products, total } = await getProductsAction({
    category: resolvedParams.category,
    brand: resolvedParams.brand,
    platform: resolvedParams.platform,
    priceMin: resolvedParams.priceMin ? parseInt(resolvedParams.priceMin) : undefined,
    priceMax: resolvedParams.priceMax ? parseInt(resolvedParams.priceMax) : undefined,
    size: resolvedParams.size,
    search: resolvedParams.search,
    page,
    limit,
    sortBy: resolvedParams.sortBy,
  });

  const filterOptions = await getFilterOptions();
  const totalPages = Math.ceil(total / limit);

  return (
    <ProductsClient
      initialProducts={products}
      initialTotal={total}
      initialPage={page}
      totalPages={totalPages}
      filterOptions={filterOptions}
      initialParams={resolvedParams}
    />
  );
}

function ProductsClient({
  initialProducts,
  initialPage,
  totalPages,
  filterOptions,
  initialParams,
}: {
  initialProducts: Product[];
  initialTotal: number;
  initialPage: number;
  totalPages: number;
  filterOptions: {
    categories: { slug: string; name: string }[];
    brands: { slug: string; name: string }[];
    platforms: { slug: string; name: string }[];
  };
  initialParams: Record<string, string | undefined>;
}) {
  return (
    <div className="min-h-screen bg-canvas">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
        {/* Page Header */}
        <div className="mb-8 md:mb-12 section-gap-bottom">
          <h1 className="font-display uppercase text-3xl md:text-4xl lg:text-5xl font-normal text-ink tracking-tight mb-2">
            Discover Your Fit
          </h1>
          <p className="text-body-md text-mute max-w-2xl">
            Browse products across categories and platforms. See your recommended size instantly.
          </p>
        </div>

        <ProductFiltersClient
          filterOptions={filterOptions}
          initialParams={initialParams}
        />

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6 section-gap-top">
          {initialProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        {initialProducts.length === 0 && (
          <div className="text-center py-16 col-span-full">
            <svg className="w-16 h-16 mx-auto text-stone mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <h3 className="font-display uppercase text-heading-lg font-normal text-ink mb-2">
              No products found
            </h3>
            <p className="text-body-md text-mute">Try adjusting your filters or search terms.</p>
          </div>
        )}

        {totalPages > 1 && (
          <Pagination currentPage={initialPage} totalPages={totalPages} baseParams={initialParams} />
        )}
      </div>
    </div>
  );
}

function ProductCard({ product }: { product: Product }) {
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
              {product.category?.name}
            </span>
          </div>

          {/* Confidence Badge */}
          {product.confidence && product.recommended_size && (
            <div className="absolute top-2 right-2 animate-slide-up delay-1">
              <span className={`badge-confidence ${
                product.confidence === "high" ? "badge-confidence-high" :
                product.confidence === "medium" ? "badge-confidence-medium" :
                product.confidence === "low" ? "badge-confidence-low" :
                "badge-confidence-insufficient"
              }`}>
                {product.confidence === "high" ? "High" :
                 product.confidence === "medium" ? "Medium" :
                 product.confidence === "low" ? "Low" : "Insufficient"}
              </span>
            </div>
          )}

          {/* Swatch Dots - placeholder */}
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
          <p className="text-caption-md text-mute mb-2">{product.brand?.name}</p>

          <div className="flex items-baseline justify-between">
            <span className="font-display text-heading-lg font-normal text-ink">
              {formatPrice(product.price_minor_units, product.currency)}
            </span>
            {product.confidence && product.recommended_size && (
              <span className="badge-confidence-high text-caption-sm">
                Your size: {product.recommended_size}
              </span>
            )}
          </div>
        </div>
      </article>
    </Link>
  );
}

function ProductFiltersClient({
  filterOptions,
  initialParams,
}: {
  filterOptions: {
    categories: { slug: string; name: string }[];
    brands: { slug: string; name: string }[];
    platforms: { slug: string; name: string }[];
  };
  initialParams: Record<string, string | undefined>;
}) {
  return (
    <div className="flex flex-col lg:flex-row gap-6 md:gap-8 section-gap-bottom">
      <aside className="lg:w-64 md:w-72 flex-shrink-0">
        <div className="bg-canvas rounded-none p-0 sticky top-20 md:top-24">
          {/* Search Pill - Nike Style */}
          <form action="/products" method="GET" className="p-4 md:p-5 border-b border-hairline">
            <input
              type="search"
              name="search"
              placeholder="Search products..."
              className="search-pill w-full"
              defaultValue={initialParams.search}
            />
          </form>

          <div className="p-4 md:p-5 space-y-6">
            <FilterSection
              title="Category"
              name="category"
              value={initialParams.category}
              currentParams={initialParams}
              options={[{ slug: "", name: "All" }, ...filterOptions.categories]}
            />

            <FilterSection
              title="Brand"
              name="brand"
              value={initialParams.brand}
              currentParams={initialParams}
              options={[{ slug: "", name: "All" }, ...filterOptions.brands]}
            />

            <FilterSection
              title="Platform"
              name="platform"
              value={initialParams.platform}
              currentParams={initialParams}
              options={[{ slug: "", name: "All" }, ...filterOptions.platforms]}
            />

            <FilterSection
              title="Sort By"
              name="sortBy"
              value={initialParams.sortBy || "newest"}
              currentParams={initialParams}
              options={[
                { slug: "newest", name: "Newest" },
                { slug: "price_asc", name: "Price: Low to High" },
                { slug: "price_desc", name: "Price: High to Low" },
              ]}
            />
          </div>

          {/* Price Range */}
          <div className="border-t border-hairline p-4 md:p-5">
            <h3 className="font-body-strong text-ink mb-3">Price Range (₹)</h3>
            <PriceRangeInputs initialParams={initialParams} />
          </div>

          {/* Clear Filters */}
          <div className="p-4 md:p-5 border-t border-hairline">
            <a
              href="/products"
              className="block text-caption-md text-mute hover:text-ink transition-colors text-center"
            >
              Clear all filters
            </a>
          </div>
        </div>
      </aside>

      <main className="flex-1">
        {/* Toolbar - Mobile Filters Toggle + Results Count */}
        <div className="lg:hidden flex items-center justify-between mb-4 md:mb-6 p-4 bg-canvas border border-hairline">
          <span className="font-body-strong text-ink">Filters</span>
          <button className="btn-icon-circular" aria-label="Open filters">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17a1 1 0 01-1 1H6a1 1 0 01-1-1v-2.586a1 1 0 00-.293.707L4.293 15.707a1 1 0 01-.707-.293V12a1 1 0 011-1h2.586a1 1 0 01.707-.293l6.414-6.414a1 1 0 01.707-.293H10a1 1 0 011-1V5a1 1 0 011-1h4z" />
            </svg>
          </button>
        </div>

        {/* Desktop Toolbar */}
        <div className="hidden lg:flex lg:items-center lg:justify-between mb-4 md:mb-6 p-4 md:p-5 bg-canvas border border-hairline">
          <div className="flex items-center gap-4">
            <span className="font-body-strong text-ink">Results</span>
            <select
              className="search-pill w-auto px-4 text-caption-md"
              defaultValue="newest"
            >
              <option value="newest">Newest</option>
              <option value="price_asc">Price: Low to High</option>
              <option value="price_desc">Price: High to Low</option>
            </select>
          </div>
        </div>
      </main>
    </div>
  );
}

function FilterSection({
  title,
  name,
  value,
  options,
  currentParams,
}: {
  title: string;
  name: string;
  value: string | undefined;
  options: { slug: string; name: string }[];
  currentParams: Record<string, string | undefined>;
}) {
  const buildHref = (val: string) => {
    const params = new URLSearchParams();
    Object.entries(currentParams).forEach(([k, v]) => {
      if (v && k !== "page") params.set(k, v);
    });
    params.delete("page");
    if (val) params.set(name, val);
    else params.delete(name);
    return `?${params.toString()}`;
  };

  return (
    <div className="space-y-2">
      <label className="block font-body-strong text-ink mb-2">{title}</label>
      <div className="space-y-1 max-h-48 overflow-y-auto">
        {options.map((opt) => (
          <Link
            key={opt.slug}
            href={buildHref(opt.slug)}
            className={`block px-3 py-2 rounded-none text-caption-md font-medium transition-colors ${
              value === opt.slug
                ? "bg-ink text-on-primary font-medium"
                : "text-mute hover:bg-soft-cloud hover:text-ink"
            }`}
          >
            {opt.name}
          </Link>
        ))}
      </div>
    </div>
  );
}

function PriceRangeInputs({ initialParams }: { initialParams: Record<string, string | undefined> }) {
  return (
    <form action="/products" method="GET" className="flex gap-2">
      <input
        type="number"
        name="priceMin"
        placeholder="Min"
        defaultValue={initialParams.priceMin || ""}
        className="w-full search-pill text-caption-md"
      />
      <input
        type="number"
        name="priceMax"
        placeholder="Max"
        defaultValue={initialParams.priceMax || ""}
        className="w-full search-pill text-caption-md"
      />
    </form>
  );
}

function Pagination({
  currentPage,
  totalPages,
  baseParams,
}: {
  currentPage: number;
  totalPages: number;
  baseParams: Record<string, string | undefined>;
}) {
  const params = new URLSearchParams();
  Object.entries(baseParams).forEach(([k, v]) => {
    if (v && k !== "page") params.set(k, v);
  });

  const pages = [];
  if (totalPages <= 7) {
    for (let i = 1; i <= totalPages; i++) pages.push(i);
  } else {
    pages.push(1);
    if (currentPage > 3) pages.push("ellipsis");
    for (let i = Math.max(2, currentPage - 1); i <= Math.min(totalPages - 1, currentPage + 1); i++) {
      pages.push(i);
    }
    if (currentPage < totalPages - 2) pages.push("ellipsis");
    pages.push(totalPages);
  }

  return (
    <nav className="flex items-center justify-center gap-2 mt-8 md:mt-12" aria-label="Pagination">
      {pages.map((page) =>
        page === "ellipsis" ? (
          <span key="ellipsis" className="w-10 h-10 flex items-center justify-center text-mute">...</span>
        ) : (
          <Link
            key={page}
            href={`?${params.toString()}&page=${page}`}
            className={`w-10 h-10 flex items-center justify-center text-caption-md font-medium transition-colors rounded-none ${
              page === currentPage
                ? "bg-ink text-on-primary"
                : "text-mute hover:bg-soft-cloud hover:text-ink"
            }`}
          >
            {page}
          </Link>
        )
      )}
    </nav>
  );
}

export default ProductsContent;
export const SHOPPING_PLATFORMS = [
  { name: "Amazon", slug: "amazon", baseUrl: "https://www.amazon.in", logoUrl: "/logos/amazon.svg" },
  { name: "Flipkart", slug: "flipkart", baseUrl: "https://www.flipkart.com", logoUrl: "/logos/flipkart.svg" },
  { name: "Myntra", slug: "myntra", baseUrl: "https://www.myntra.com", logoUrl: "/logos/myntra.svg" },
  { name: "AJIO", slug: "ajio", baseUrl: "https://www.ajio.com", logoUrl: "/logos/ajio.svg" },
  { name: "Tata CLiQ", slug: "tatacliq", baseUrl: "https://www.tatacliq.com", logoUrl: "/logos/tatacliq.svg" },
  { name: "Nykaa Fashion", slug: "nykaa-fashion", baseUrl: "https://www.nykaafashion.com", logoUrl: "/logos/nykaa.svg" },
  { name: "Meesho", slug: "meesho", baseUrl: "https://www.meesho.com", logoUrl: "/logos/meesho.svg" },
  { name: "Snapdeal", slug: "snapdeal", baseUrl: "https://www.snapdeal.com", logoUrl: "/logos/snapdeal.svg" },
];

export const PLATFORM_CATEGORIES: Record<string, string[]> = {
  amazon: ["t-shirts", "shirts", "jeans", "trousers", "jackets", "dresses"],
  flipkart: ["t-shirts", "shirts", "jeans", "trousers", "jackets", "dresses"],
  myntra: ["t-shirts", "shirts", "jeans", "trousers", "jackets", "dresses"],
  ajio: ["t-shirts", "shirts", "jeans", "trousers", "jackets", "dresses"],
  tatacliq: ["t-shirts", "shirts", "jeans", "trousers", "jackets", "dresses"],
  "nykaa-fashion": ["t-shirts", "shirts", "jeans", "trousers", "jackets", "dresses"],
  meesho: ["t-shirts", "shirts", "jeans", "trousers", "jackets", "dresses"],
  snapdeal: ["t-shirts", "shirts", "jeans", "trousers", "jackets", "dresses"],
};

export function getPlatformBySlug(slug: string) {
  return SHOPPING_PLATFORMS.find((p) => p.slug === slug);
}
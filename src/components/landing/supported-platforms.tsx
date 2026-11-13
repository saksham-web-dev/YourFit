"use client";

import Link from "next/link";

const platforms = [
  { name: "Amazon", slug: "amazon" },
  { name: "Flipkart", slug: "flipkart" },
  { name: "Myntra", slug: "myntra" },
  { name: "AJIO", slug: "ajio" },
  { name: "Tata CLiQ", slug: "tatacliq" },
  { name: "Nykaa Fashion", slug: "nykaa-fashion" },
  { name: "Meesho", slug: "meesho" },
  { name: "Snapdeal", slug: "snapdeal" },
];

export function SupportedPlatforms() {
  return (
    <section className="bg-canvas section-gap">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12 md:mb-16">
          <h2 className="font-display uppercase text-3xl md:text-4xl lg:text-5xl font-normal text-ink tracking-tight mb-4">
            Supported Shopping Platforms
          </h2>
<p className="text-body-md text-mute max-w-2xl mx-auto">
              We&apos;re building integrations with India&apos;s leading fashion retailers. Mock data in MVP mirrors real product structures for future authorized API connections.
            </p>
        </div>

        {/* Platform Rail - Nike Sport Category Rail Style */}
        <div className="flex gap-4 md:gap-6 overflow-x-auto pb-4 md:pb-0 snap-x snap-mandatory -mx-4 md:mx-0 px-4 md:px-0">
          {platforms.map((platform, index) => (
            <article
              key={platform.slug}
              className="group flex-shrink-0 snap-start w-[calc(50%-0.5rem)] md:w-[calc(33.333%-0.67rem)] lg:w-[calc(12.5%-0.875rem)] min-w-[180px] animate-slide-up"
              style={{ animationDelay: `${index * 60}ms` }}
            >
              {/* Platform Tile - Nike Category Icon Card Style */}
              <Link
                href={`/products?platform=${platform.slug}`}
                className="group block bg-canvas rounded-none overflow-hidden transition-colors duration-300"
              >
                <div className="aspect-[4/5] bg-soft-cloud relative overflow-hidden">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="font-display text-3xl md:text-4xl font-normal text-ink/40 group-hover:text-ink transition-colors">
                      {platform.name.charAt(0)}
                    </span>
                  </div>

                  {/* CTA on Image - Nike button-outline-on-image */}
                  <div className="absolute bottom-3 left-3 right-3 md:bottom-4 md:left-4 md:right-4 animate-slide-up delay-2">
                    <span className="btn-outline-on-image w-full text-center">
                      Shop {platform.name}
                    </span>
                  </div>
                </div>

                {/* Label */}
                <div className="p-4 md:p-5 bg-canvas">
                  <h3 className="font-display uppercase text-sm md:text-base font-normal text-ink text-center">
                    {platform.name}
                  </h3>
                  <p className="text-caption-sm text-mute text-center mt-1">
                    Mock data ready
                  </p>
                </div>
              </Link>
            </article>
          ))}
        </div>

        {/* Integration Status */}
        <div className="mt-12 md:mt-16 p-6 md:p-8 bg-canvas border border-hairline">
          <div className="max-w-3xl mx-auto text-center">
            <h3 className="font-display uppercase text-lg md:text-xl font-normal text-ink mb-3 md:mb-4">
              Integration Status
            </h3>
            <p className="text-body-md text-mute mb-6 md:mb-8 max-w-2xl mx-auto">
              Current MVP uses realistic mock product data with accurate size charts and Indian pricing.
              Architecture supports future authorized integrations via product feeds and APIs from partner platforms.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3 md:gap-4 text-caption-sm">
              <span className="badge-promo">
                <span className="w-2 h-2 rounded-full bg-warning mr-2 inline-block" /> Mock Data (MVP)
              </span>
              <span className="badge-promo border-stone">
                Authorized API (Future)
              </span>
              <span className="badge-promo border-stone">
                Affiliate Network (Future)
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
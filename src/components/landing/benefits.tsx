"use client";

const benefits = [
  {
    title: "Measure Once, Use Everywhere",
    description: "Your saved body profile works across all categories — T-shirts, shirts, jeans, trousers, jackets, and dresses. No re-measuring for each product.",
    icon: "repeat",
  },
  {
    title: "Transparent Recommendations",
    description: "See exactly why a size was recommended: target garment measurements, actual size chart values, deviation per measurement, and confidence level.",
    icon: "eye",
  },
  {
    title: "Category-Specific Logic",
    description: "Different ease allowances, fit modifiers, and fabric compensations per category. Oversized chest ease doesn't affect jeans inseam.",
    icon: "layers",
  },
  {
    title: "India-First Pricing",
    description: "All prices in ₹ INR with realistic Indian market pricing. No currency conversion surprises. Formatted with proper Indian number grouping (₹2,999).",
    icon: "rupee",
  },
  {
    title: "Privacy by Design",
    description: "Your measurements never leave your control. Row-level security ensures only you can access your data. No body photos stored. Service-role keys never in browser.",
    icon: "shield",
  },
  {
    title: "Future-Ready Architecture",
    description: "Built for authorized API integrations with brands and platforms. Mock data structure mirrors real product feeds for seamless future transitions.",
    icon: "zap",
  },
];

export function Benefits() {
  return (
    <section className="bg-canvas section-gap">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12 md:mb-16">
          <h2 className="font-display uppercase text-3xl md:text-4xl lg:text-5xl font-normal text-ink tracking-tight mb-4">
            Why Choose YourFit
          </h2>
          <p className="text-body-md text-mute max-w-2xl mx-auto">
            Built for shoppers who want accuracy, transparency, and control.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12">
          {benefits.map((benefit, index) => (
            <article
              key={benefit.title}
              className="group p-6 md:p-8 bg-canvas rounded-none animate-slide-up"
              style={{ animationDelay: `${index * 80}ms` }}
            >
              {/* Icon Circle - Nike Style */}
              <div className="mb-5 md:mb-6 w-14 h-14 md:w-16 md:h-16 rounded-full bg-soft-cloud flex items-center justify-center text-ink group-hover:bg-ink group-hover:text-on-primary transition-colors duration-300">
                {benefit.icon === "repeat" && (
                  <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                  </svg>
                )}
                {benefit.icon === "eye" && (
                  <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                  </svg>
                )}
                {benefit.icon === "layers" && (
                  <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5m-13.5-9L12 3m0 0l8.25 4.5M12 3v13.5" />
                  </svg>
                )}
                {benefit.icon === "rupee" && (
                  <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6v12M12 6l4-4m-4 4l-4-4M8 12h8M8 18h8" />
                  </svg>
                )}
                {benefit.icon === "shield" && (
                  <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                )}
                {benefit.icon === "zap" && (
                  <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                )}
              </div>

              <h3 className="font-display uppercase text-lg md:text-xl font-normal text-ink mb-3 md:mb-4">
                {benefit.title}
              </h3>
              <p className="text-body-md text-charcoal leading-relaxed">
                {benefit.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
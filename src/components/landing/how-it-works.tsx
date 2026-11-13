"use client";

const steps = [
  {
    number: "01",
    title: "Measure Once",
    description: "Enter your body measurements (chest, waist, hips, etc.) in centimeters or inches. We guide you through each measurement with clear instructions.",
    icon: "ruler",
  },
  {
    number: "02",
    title: "Set Preferences",
    description: "Choose your fit preference — Slim, Regular, Relaxed, or Oversized — globally or per category (e.g., slim tees, relaxed jeans).",
    icon: "shirt",
  },
  {
    number: "03",
    title: "Browse & Discover",
    description: "Search products across categories and platforms. See your recommended size with confidence level and explanation for every item.",
    icon: "search",
  },
  {
    number: "04",
    title: "Shop with Confidence",
    description: "Click through to the retailer with your size pre-selected. Save favorites, track fit feedback, and update measurements anytime.",
    icon: "shopping-bag",
  },
];

export function HowItWorks() {
  return (
    <section className="bg-canvas section-gap">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12 md:mb-16">
          <h2 className="font-display uppercase text-3xl md:text-4xl lg:text-5xl font-normal text-ink tracking-tight mb-4">
            How It Works
          </h2>
          <p className="text-body-md text-mute max-w-2xl mx-auto">
            Four simple steps to never worry about sizing again.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">
          {steps.map((step, index) => (
            <article
              key={step.number}
              className="group relative p-6 md:p-8 bg-canvas rounded-none animate-slide-up"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {/* Number Badge - Nike Style */}
              <div className="absolute -top-3 -right-3 md:-top-4 md:-right-4 text-ink/10 font-display text-5xl md:text-6xl font-medium group-hover:text-ink/20 transition-opacity">
                {step.number}
              </div>

              {/* Icon Circle - Nike Style */}
              <div className="relative z-10 mb-6 md:mb-8 w-16 h-16 md:w-20 md:h-20 rounded-full bg-soft-cloud flex items-center justify-center text-ink group-hover:bg-ink group-hover:text-on-primary transition-colors duration-300">
                {step.icon === "ruler" && (
                  <svg className="w-8 h-8 md:w-10 md:h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                  </svg>
                )}
                {step.icon === "shirt" && (
                  <svg className="w-8 h-8 md:w-10 md:h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 16V4m0 0L3 8m4-4l4 4m6 0v12m0 0l4-4m-4 4l-4-4" />
                  </svg>
                )}
                {step.icon === "search" && (
                  <svg className="w-8 h-8 md:w-10 md:h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                )}
                {step.icon === "shopping-bag" && (
                  <svg className="w-8 h-8 md:w-10 md:h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                  </svg>
                )}
              </div>

              <h3 className="font-display uppercase text-xl md:text-2xl font-normal text-ink mb-3 md:mb-4">
                {step.title}
              </h3>
              <p className="text-body-md text-charcoal leading-relaxed">
                {step.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
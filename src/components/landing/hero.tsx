"use client";

import Link from "next/link";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-canvas section-gap-top">
      {/* Campaign Hero Tile - Nike Style */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative aspect-[16/9] md:aspect-[21/9] bg-soft-cloud overflow-hidden rounded-none">
          {/* Background Image Placeholder - In production, this would be a full-bleed lifestyle fashion photo */}
          <div className="absolute inset-0 bg-soft-cloud flex items-center justify-center">
            <div className="text-center p-8 max-w-3xl mx-auto">
              <p className="font-display uppercase text-ink text-5xl md:text-6xl lg:text-7xl xl:text-8xl leading-[0.9] tracking-tight text-balance animate-fade-in">
                Your Measurements.
                <br />
                Every Brand.
                <br />
                The Right Fit.
              </p>
            </div>
          </div>

          {/* CTA on Image - Nike button-outline-on-image */}
          <div className="absolute bottom-8 left-8 md:bottom-12 md:left-12 animate-slide-up delay-2">
            <Link href="/auth/signup" className="btn-outline-on-image">
              Create Your Fit Profile
            </Link>
          </div>

          {/* Secondary CTA */}
          <div className="absolute bottom-8 right-8 md:bottom-12 md:right-12 animate-slide-up delay-3">
            <Link href="#how-it-works" className="btn-secondary">
              Explore How It Works
            </Link>
          </div>
        </div>

        {/* Trust Indicators - Platform Logos */}
        <div className="mt-12 md:mt-16 flex flex-wrap items-center justify-center gap-10 md:gap-16 px-4 opacity-50 hover:opacity-100 transition-opacity duration-300 animate-fade-in delay-4">
          <span className="text-caption-sm font-medium text-mute uppercase tracking-wider">Trusted by shoppers on</span>
          <div className="flex items-center gap-8 md:gap-12">
            <span className="font-display text-xl text-ink/60 hover:text-ink transition-colors">Amazon</span>
            <span className="font-display text-xl text-ink/60 hover:text-ink transition-colors">Flipkart</span>
            <span className="font-display text-xl text-ink/60 hover:text-ink transition-colors">Myntra</span>
            <span className="font-display text-xl text-ink/60 hover:text-ink transition-colors">AJIO</span>
            <span className="font-display text-xl text-ink/60 hover:text-ink transition-colors">Tata CLiQ</span>
            <span className="font-display text-xl text-ink/60 hover:text-ink transition-colors">+ more</span>
          </div>
        </div>
      </div>
    </section>
  );
}
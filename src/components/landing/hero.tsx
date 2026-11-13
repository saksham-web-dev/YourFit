"use client";

import Link from "next/link";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-canvas section-gap-top">
      {/* Campaign Hero Tile - Full-bleed photography */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative aspect-[16/9] md:aspect-[21/9] bg-soft-cloud overflow-hidden rounded-none">
          {/* Campaign image placeholder */}
          <div className="absolute inset-0 bg-soft-cloud flex items-center justify-center">
            <div className="text-center p-8 max-w-3xl mx-auto">
              <p className="font-display uppercase text-ink text-[96px] md:text-[64px] lg:text-[48px] leading-[0.9] tracking-tight text-balance animate-fade-in">
                Your Measurements.
                <br />
                Every Brand.
                <br />
                The Right Fit.
              </p>
            </div>
          </div>

          {/* CTA on Image - single button-outline-on-image pill, bottom-left */}
          <div className="absolute bottom-8 left-8 md:bottom-12 md:left-12 animate-slide-up delay-2">
            <Link href="/auth/signup" className="btn-outline-on-image">
              Create Your Fit Profile
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

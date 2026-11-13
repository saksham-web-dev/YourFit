"use client";

import { useState } from "react";

const faqs = [
  {
    question: "How accurate are the size recommendations?",
    answer: "Recommendations are based on your body measurements compared to each brand&apos;s published size chart, adjusted for ease allowance, fabric stretch, garment cut, and your fit preference. Confidence levels (High/Medium/Low/Insufficient) indicate reliability. We never guess — if data is insufficient, we tell you.",
  },
  {
    question: "What measurements do I need to provide?",
    answer: "It depends on the clothing category. T-shirts need chest (required) and shoulder width (optional). Jeans need waist and hips (required) and inseam (optional). Dresses need chest, waist, and hips. You can start with just the required measurements and add more for better accuracy.",
  },
  {
    question: "Can I use inches instead of centimeters?",
    answer: "Yes. You can toggle between cm and inches anytime. All measurements are stored in centimeters internally and converted for display. Your unit preference is saved in your profile.",
  },
  {
    question: "How do fit preferences (Slim/Regular/Relaxed/Oversized) work?",
    answer: "Each category has per-measurement ease adjustments. For example, &apos;Oversized&apos; adds +6cm to chest for T-shirts but 0cm to inseam for jeans. Adjustments are category-specific, not universal.",
  },
  {
    question: "What does &apos;Insufficient data&apos; mean?",
    answer: "It means either you&apos;re missing required body measurements for that category, or the product&apos;s size chart lacks critical garment measurements. We won&apos;t generate a false recommendation — we&apos;ll tell you exactly what&apos;s missing.",
  },
  {
    question: "Are my measurements private?",
    answer: "Yes. Your body profile is protected by row-level security in PostgreSQL. Only you can read or update your data. Service-role keys are server-only and never exposed to the browser. We don&apos;t store body photos.",
  },
  {
    question: "Do you integrate with Amazon, Flipkart, Myntra, AJIO directly?",
    answer: "Not in the MVP. We use realistic mock product data with accurate size charts and Indian pricing. The architecture is designed for future authorized API integrations and product feeds from these platforms.",
  },
  {
    question: "Can I update my measurements later?",
    answer: "Absolutely. Go to Profile → Measurements to edit any value. Changes apply immediately to future recommendations. Your measurement history is not stored — only the current values.",
  },
  {
    question: "What currency is used?",
    answer: "INR (₹) is the primary currency with proper Indian formatting (₹2,999). USD, EUR, and GBP are supported for future international expansion.",
  },
  {
    question: "How is confidence calculated?",
    answer: "Four factors: data completeness (optional measurements), average deviation magnitude, separation from second-best size, and fabric stretch reliability. Scores ≥0.75 = High, ≥0.55 = Medium, ≥0.35 = Low, else Insufficient.",
  },
];

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="bg-canvas section-gap">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 md:mb-16">
          <h2 className="font-display uppercase text-[32px] md:text-[32px] leading-[1.2] font-medium text-ink tracking-tight mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-body-md text-mute max-w-2xl mx-auto">
            Everything you need to know about YourFit.
          </p>
        </div>

        <div className="space-y-0">
          {faqs.map((faq, index) => (
            <details
              key={index}
              className="group animate-slide-up"
              style={{ animationDelay: `${index * 40}ms` }}
              open={openIndex === index}
              onToggle={() => setOpenIndex(openIndex === index ? null : index)}
            >
              <summary className="flex items-center justify-between px-0 py-[24px] bg-canvas cursor-pointer list-none focus:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2 border-b border-hairline transition-colors">
                <h3 className="font-body-strong text-ink pr-8">
                  {faq.question}
                </h3>
                <svg
                  className="w-5 h-5 text-mute flex-shrink-0 transition-transform duration-200 group-open:rotate-180"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </summary>
              <div className="px-0 pb-[24px] animate-fade-in border-t border-hairline">
                <p className="text-body-md text-charcoal leading-relaxed">
                  {faq.answer}
                </p>
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

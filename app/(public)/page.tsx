import { Hero } from "@/components/landing/hero";
import { HowItWorks } from "@/components/landing/how-it-works";
import { Benefits } from "@/components/landing/benefits";
import { SupportedPlatforms } from "@/components/landing/supported-platforms";
import { FAQ } from "@/components/landing/faq";

export default function LandingPage() {
  return (
    <>
      <Hero />
      <HowItWorks />
      <Benefits />
      <SupportedPlatforms />
      <FAQ />
    </>
  );
}
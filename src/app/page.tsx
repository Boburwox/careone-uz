import Hero from "../components/sections/Hero";
import Problem from "../components/sections/Problem";
import Solution from "../components/sections/Solution";
import HowItWorks from "../components/sections/HowItWorks";
import PricingPreview from "../components/sections/PricingPreview";
import ClinicSection from "../components/sections/ClinicSection";
import CTA from "../components/sections/CTA";
export default function Home() {
  return (
    <>
      <Hero />
      <Problem />
      <Solution />
      <HowItWorks />
      <PricingPreview />
      <ClinicSection />
      <CTA />
    </>
  );
}

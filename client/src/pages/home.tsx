import HeroSection from "@/components/HeroSection";
import PainPointsSection from "@/components/PainPointsSection";
import SolutionGrid from "@/components/SolutionGrid";
import SafetySection from "@/components/SafetySection";
import HowItWorksSection from "@/components/HowItWorksSection";
import TestimonialStatsSection from "@/components/TestimonialStatsSection";
import TestimonialCardsSection from "@/components/TestimonialCardsSection";
import PricingSection from "@/components/PricingSection";
import FAQSection from "@/components/FAQSection";
import FounderStorySection from "@/components/FounderStorySection";
import FinalCTASection from "@/components/FinalCTASection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen">
      <HeroSection />
      <PainPointsSection />
      <SolutionGrid />
      <SafetySection />
      <HowItWorksSection />
      <TestimonialStatsSection />
      <TestimonialCardsSection />
      <PricingSection />
      <FAQSection />
      <FounderStorySection />
      <FinalCTASection />
      <Footer />
    </div>
  );
}

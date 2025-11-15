import HeroSection from "@/components/HeroSection";
import SocialProofBar from "@/components/SocialProofBar";
import PainPointsSection from "@/components/PainPointsSection";
import SolutionGrid from "@/components/SolutionGrid";
import HowItWorksSection from "@/components/HowItWorksSection";
import TestimonialStatsSection from "@/components/TestimonialStatsSection";
import TestimonialCardsSection from "@/components/TestimonialCardsSection";
import PricingSection from "@/components/PricingSection";
import FAQSection from "@/components/FAQSection";
import FinalCTASection from "@/components/FinalCTASection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen">
      <HeroSection />
      <SocialProofBar />
      <PainPointsSection />
      <SolutionGrid />
      <HowItWorksSection />
      <TestimonialStatsSection />
      <TestimonialCardsSection />
      <PricingSection />
      <FAQSection />
      <FinalCTASection />
      <Footer />
    </div>
  );
}

import { Button } from "@/components/ui/button";
import ctaBackground from "@assets/generated_images/Peaceful_therapeutic_writing_workspace_1bb0e1aa.png";

export default function FinalCTASection() {
  return (
    <section 
      className="py-[216px] relative bg-cover bg-center bg-fixed"
      style={{ backgroundImage: `url(${ctaBackground})` }}
    >
      <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6 text-white pl-[150px] pr-[150px]" style={{ lineHeight: '1.4' }}>
          This Isn't Just About Finishing a Script
        </h2>
        
        <p className="text-lg md:text-xl text-white/90 mb-8 max-w-2xl mx-auto">
          It's about reclaiming the part of you that still wants to write — and giving it a safe place to begin again.
        </p>
        
        <Button 
          className="px-6 py-3 mb-8 text-[14px] text-white bg-[#3D6B3D] border border-[#3D6B3D] hover:bg-[#2D5B2D] hover:border-[#2D5B2D]"
          data-testid="button-final-cta"
          onClick={() => console.log('Start Your Return to Writing clicked')}
        >
          Start Your Return to Writing
        </Button>
      </div>
    </section>
  );
}

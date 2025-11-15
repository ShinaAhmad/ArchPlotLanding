import { Button } from "@/components/ui/button";
import ctaBackground from "@assets/generated_images/Peaceful_therapeutic_writing_workspace_1bb0e1aa.png";

export default function FinalCTASection() {
  return (
    <section 
      className="py-24 relative bg-cover bg-center"
      style={{ backgroundImage: `url(${ctaBackground})` }}
    >
      <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/40 to-black/50" />
      <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6 text-white">
          Your story is waiting. Don't let it stay untold.
        </h2>
        
        <p className="text-lg md:text-xl text-white/90 mb-8 max-w-2xl mx-auto">
          Join thousands of writers who are finding their voice, healing their past, and creating work that matters.
        </p>
        
        <Button 
          className="px-6 py-3 mb-8 text-[14px] text-white bg-[#3D6B3D] border border-[#3D6B3D] hover:bg-[#2D5B2D] hover:border-[#2D5B2D]"
          data-testid="button-final-cta"
          onClick={() => console.log('Start Writing for Free Today clicked')}
        >
          Start Writing for Free Today
        </Button>
      </div>
    </section>
  );
}

import { Button } from "@/components/ui/button";
import { Star } from "lucide-react";
import heroBackground from "@assets/generated_images/Hero_background_peaceful_writing_0f51b035.png";

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-end justify-center overflow-hidden">
      <div 
        className="absolute inset-0 bg-cover bg-center"
        style={{ 
          backgroundImage: `url(${heroBackground})`,
          filter: 'saturate(1.4) hue-rotate(-5deg)'
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/30 to-black/50" />
      </div>
      <div className="relative z-10 max-w-4xl mx-auto px-6 pb-16 md:pb-20 text-center">
        <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-20 md:mb-32 -mt-[52px] md:-mt-[68px] leading-tight pt-[40px] pb-[40px]">
          Your story is stuck inside you.<br />
          Let's write it out.
        </h1>
        
        <p className="md:text-xl text-white/90 mb-8 max-w-3xl mx-auto text-[18px] pl-[58px] pr-[58px]">
          ARCHPLOT is the AI-powered writing partner that combines the therapeutic power of expressive writing with the creative structure of screenwriting. Write, heal, and finally finish the story only you can tell.
        </p>
        
        <Button 
          className="px-6 py-3 mb-8 text-[14px] text-white bg-[#3D6B3D] border border-[#3D6B3D] hover:bg-[#2D5B2D] hover:border-[#2D5B2D]"
          data-testid="button-hero-cta"
          onClick={() => console.log('Start Writing clicked')}
        >
          Start Writing for Free
        </Button>
        
        <div className="flex items-center justify-center gap-3 text-white">
          <div className="flex">
            {[1, 2, 3, 4, 5].map((i) => (
              <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
            ))}
          </div>
          <span className="text-sm md:text-base">4.9 · Trusted by 1,000+ writers</span>
        </div>
      </div>
    </section>
  );
}

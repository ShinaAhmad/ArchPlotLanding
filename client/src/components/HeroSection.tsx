import { Button } from "@/components/ui/button";
import { Star } from "lucide-react";
import { useState, useEffect } from "react";
import heroBackground from "@assets/generated_images/Hero_background_peaceful_writing_0f51b035.png";

export default function HeroSection() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(true);
    }, 1000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section className="relative min-h-screen flex items-start justify-start overflow-hidden">
      <div 
        className="absolute inset-0 bg-cover bg-center bg-fixed"
        style={{ 
          backgroundImage: `url(${heroBackground})`,
          filter: 'saturate(1.4) hue-rotate(-5deg)'
        }}
      />
      <div 
        className={`relative z-10 max-w-[789px] transition-opacity duration-1000 ${isVisible ? 'opacity-100' : 'opacity-0'} bg-[#00000057] pl-[40px] pr-[40px] pt-[30px] pb-[30px] mt-[85px] mb-[85px] ml-[70px] mr-[70px] rounded-xl`}
      >
        <p 
          className={`text-sm md:text-base text-white/90 mb-3 uppercase tracking-wider font-medium transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
          style={{ transitionDelay: '300ms' }}
        >
          For the writer who can't make themself sit at the desk anymore.
        </p>
        
        <h1 
          className={`text-3xl md:text-4xl lg:text-5xl font-bold text-white pt-[8px] pb-[8px] mt-[10px] mb-[10px] transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
          style={{ lineHeight: '1.4', transitionDelay: '500ms' }}
        >
          You're not blocked because you can't write.<br />
          You're blocked because you've been carrying something alone.
        </h1>
        
        <p 
          className={`md:text-xl mb-8 max-w-3xl text-[18px] pt-[15px] pb-[15px] bg-[#00000000] text-[#ffffff] font-normal transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
          style={{ transitionDelay: '1000ms' }}
        >
          ARCHPLOT is an AI-guided expressive writing space that helps you process what's weighing on you — and turn your story into a screenplay. A therapeutic creative tool for writers who feel stuck, overwhelmed, or scared to even open the document.
        </p>
        
        <Button 
          className={`px-6 py-3 mb-8 text-[14px] text-white bg-[#3D6B3D] border border-[#3D6B3D] hover:bg-[#2D5B2D] hover:border-[#2D5B2D] transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
          style={{ transitionDelay: '1500ms' }}
          data-testid="button-hero-cta"
          onClick={() => console.log('Start Writing clicked')}
        >
          Begin Your Return to Writing
        </Button>
        
        <div 
          className={`flex items-center gap-3 text-white transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
          style={{ transitionDelay: '2000ms' }}
        >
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

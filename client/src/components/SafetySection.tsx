import { Card } from "@/components/ui/card";
import { Shield } from "lucide-react";
import { useState, useEffect, useRef } from "react";
import journalImage from "@assets/generated_images/Journal_desk_warm_light_therapeutic_44ad957c.png";

export default function SafetySection() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
          }
        });
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="py-24 md:py-32 bg-gradient-to-br from-[#8bada4] via-[#75968c] to-[#5f7f76] relative overflow-hidden">
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div 
          className="w-[1200px] h-[1200px] rounded-full"
          style={{ background: 'radial-gradient(circle, rgba(255,255,255,0.35) 0%, rgba(255,255,255,0.15) 40%, transparent 70%)' }}
        ></div>
      </div>
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className={`grid grid-cols-1 md:grid-cols-2 gap-0 md:gap-12 items-center transition-all duration-1000 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}>
          {/* Image Column - Left on Desktop */}
          <div className="mb-8 md:mb-0">
            <div className="relative rounded-lg overflow-hidden shadow-xl">
              <img 
                src={journalImage} 
                alt="Open journal with warm afternoon light - a safe space for therapeutic writing"
                className="w-full h-full object-cover"
                data-testid="img-safety-journal"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-transparent to-black/10"></div>
            </div>
          </div>
          
          {/* Text Column - Right on Desktop */}
          <div className="flex flex-col justify-center py-12 md:py-24">
            <div className="flex mb-6">
              <div className="w-16 h-16 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center">
                <Shield className="w-8 h-8 text-white" />
              </div>
            </div>
            
            <h2 
              className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6 text-white"
              style={{ lineHeight: '1.4' }}
            >
              A Safe Space for the Things You've Been Avoiding
            </h2>
            
            <p className="text-lg md:text-xl text-white/90 mb-6 leading-relaxed">
              ARCHPLOT is designed for the drafts you're scared to write. The ones tangled up with grief, shame, or old stories that won't let go. Here, you get structure, prompts, and support — never judgment.
            </p>
            
            <p className="text-lg md:text-xl italic text-white font-medium">
              You don't have to be 'fine' to start writing here.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

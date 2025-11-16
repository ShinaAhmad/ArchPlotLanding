import { Card } from "@/components/ui/card";
import { Shield } from "lucide-react";
import { useState, useEffect, useRef } from "react";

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
    <section ref={sectionRef} className="py-24 bg-gradient-to-br from-[#8bada4] via-[#75968c] to-[#5f7f76] relative overflow-hidden">
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div 
          className="w-[1200px] h-[1200px] rounded-full"
          style={{ background: 'radial-gradient(circle, rgba(255,255,255,0.35) 0%, rgba(255,255,255,0.15) 40%, transparent 70%)' }}
        ></div>
      </div>
      <div className="max-w-4xl mx-auto px-6 relative z-10">
        <Card 
          className={`p-12 bg-white/95 backdrop-blur-sm transition-all duration-1000 ${
            isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
          }`}
        >
          <div className="flex justify-center mb-6">
            <div className="w-16 h-16 rounded-full bg-accent/20 flex items-center justify-center">
              <Shield className="w-8 h-8 text-accent" />
            </div>
          </div>
          
          <h2 
            className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6 text-center"
            style={{ lineHeight: '1.4' }}
          >
            A Safe Space for the Things You've Been Avoiding
          </h2>
          
          <p className="text-lg md:text-xl text-muted-foreground mb-6 text-center max-w-3xl mx-auto">
            ARCHPLOT is designed for the drafts you're scared to write. The ones tangled up with grief, shame, or old stories that won't let go. Here, you get structure, prompts, and support — never judgment.
          </p>
          
          <p className="text-lg italic text-center text-foreground/80">
            You don't have to be 'fine' to start writing here.
          </p>
        </Card>
      </div>
    </section>
  );
}

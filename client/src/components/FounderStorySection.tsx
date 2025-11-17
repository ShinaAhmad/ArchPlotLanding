import { Card } from "@/components/ui/card";
import { Quote } from "lucide-react";
import { useState, useEffect, useRef } from "react";

export default function FounderStorySection() {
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
    <section ref={sectionRef} className="py-24 bg-[#76978d52]">
      <div className="max-w-4xl mx-auto px-6">
        <Card 
          className="shadcn-card rounded-xl border-card-border text-card-foreground shadow-sm p-12 border-2 transition-all duration-1000 opacity-100 translate-y-0 bg-[#76978d52]"
        >
          <div className="flex justify-center mb-6">
            <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
              <Quote className="w-8 h-8 text-primary" />
            </div>
          </div>
          
          <h2 
            className="text-3xl md:text-4xl font-bold mb-8 text-center"
            style={{ lineHeight: '1.4' }}
          >
            Why I Built ARCHPLOT
          </h2>
          
          <div className="space-y-6 text-lg md:text-xl text-foreground/90">
            <p>
              Years ago, I moved countries to finish a script I believed would change everything. My husband and I went into debt so I could write full-time. But halfway through, I froze. Every time I sat at my desk, it felt too painful to keep going. Eventually, I stopped sitting down at all — and the fallout was devastating.
            </p>
            
            <p>
              I later discovered I wasn't blocked because I couldn't write. I was blocked because I had been carrying too much alone — years of unprocessed trauma and pressure. With nothing but a pen and paper, expressive writing and narrative reframing helped me heal from Complex PTSD and reclaim my voice. ARCHPLOT exists so other writers don't have to hit that same wall alone.
            </p>
          </div>
          
          <div className="mt-8 text-center">
            <p className="text-lg font-semibold text-primary">
              — Founder, ARCHPLOT
            </p>
          </div>
        </Card>
      </div>
    </section>
  );
}

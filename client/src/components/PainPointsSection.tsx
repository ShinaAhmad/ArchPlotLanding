import { useState, useEffect, useRef } from "react";
import { Card } from "@/components/ui/card";
import { X, Check } from "lucide-react";

const beforePoints = [
  "Avoiding your desk and your draft",
  "Shame every time you think about 'that project'",
  "Overwhelm when you see a blank page",
  "Old hurts and stress hijacking your focus"
];

const afterPoints = [
  "Guided questions that unlock what's underneath the block",
  "A safe container to write the hard stuff",
  "Structure that turns life experience into story beats",
  "Real momentum on pages that actually mean something"
];

export default function PainPointsSection() {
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
    <section ref={sectionRef} className="py-24 bg-background">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-12">
          <h2 
            className={`text-3xl md:text-4xl lg:text-5xl font-bold mb-4 transition-all duration-1000 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}
            style={{ lineHeight: '1.4' }}
          >
            From Avoidance and Shame… to Clarity and Momentum
          </h2>
          <p 
            className={`text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto transition-all duration-1000 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}
            style={{ transitionDelay: '200ms' }}
          >
            Writer's block isn't laziness. It's your nervous system trying to protect you. ARCHPLOT gives you a gentle way back to the page — one prompt, one scene, one emotional truth at a time.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <Card 
            className={`p-8 bg-card border-2 border-destructive/20 transition-all duration-1000 ${
              isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'
            }`}
            style={{ transitionDelay: '400ms' }}
          >
            <h3 className="text-2xl font-bold mb-6 text-destructive">Before ARCHPLOT</h3>
            <ul className="space-y-4">
              {beforePoints.map((point, index) => (
                <li key={index} className="flex items-start gap-3">
                  <X className="w-5 h-5 text-destructive flex-shrink-0 mt-0.5" />
                  <span className="text-muted-foreground">{point}</span>
                </li>
              ))}
            </ul>
          </Card>
          
          <Card 
            className={`p-8 bg-card border-2 border-accent transition-all duration-1000 ${
              isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'
            }`}
            style={{ transitionDelay: '600ms' }}
          >
            <h3 className="text-2xl font-bold mb-6 text-accent">With ARCHPLOT</h3>
            <ul className="space-y-4">
              {afterPoints.map((point, index) => (
                <li key={index} className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                  <span className="text-foreground">{point}</span>
                </li>
              ))}
            </ul>
          </Card>
        </div>
      </div>
    </section>
  );
}

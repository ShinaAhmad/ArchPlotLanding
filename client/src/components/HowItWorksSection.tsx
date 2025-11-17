import { Card } from "@/components/ui/card";
import { useState, useEffect, useRef } from "react";
import writeInterface from "@assets/ChatGPT Image Nov 16, 2025, 04_41_59 PM_1763340696200.png";
import structureInterface from "@assets/generated_images/Therapeutic_writing_studio_with_laptop_interface_7939f84e.png";
import healInterface from "@assets/Act III_1763342951157.png";

const steps = [
  {
    title: "Act I — The Block",
    description: "Name what's in the way. ARCHPLOT meets you with gentle, AI-guided prompts that help you say what's hard to say — without forcing you to share it with anyone.",
    image: writeInterface,
    alt: "Act I: The Block - Emotional safety check-in interface on laptop screen showing anxiety level tracker with warm supportive prompts"
  },
  {
    title: "Act II — The Uncovering",
    description: "Follow expressive writing sequences that surface buried emotions, old narratives, and stuck beliefs — all inside a screenplay-inspired structure.",
    image: structureInterface,
    alt: "Act II: The Uncovering - Therapeutic writing studio with laptop displaying ARCHPLOT interface, journal and plants in warm afternoon light"
  },
  {
    title: "Act III — The Breakthrough",
    description: "Turn emotional truth into story. Scene by scene, you build pages that feel honest, powerful, and finally possible.",
    image: healInterface,
    alt: "Act III: The Breakthrough - Laptop with screenplay editor by the ocean, symbolizing creative breakthrough and freedom"
  }
];

export default function HowItWorksSection() {
  const [visibleCards, setVisibleCards] = useState<number[]>([]);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = Number(entry.target.getAttribute('data-index'));
            setVisibleCards((prev) => {
              if (!prev.includes(index)) {
                return [...prev, index];
              }
              return prev;
            });
          }
        });
      },
      { threshold: 0.1 }
    );

    cardRefs.current.forEach((ref) => {
      if (ref) observer.observe(ref);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <section className="py-24 md:py-32 bg-background">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4" style={{ lineHeight: '1.4' }}>
            Your Journey Back to the Page
          </h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-10">
          {steps.map((step, index) => {
            const isVisible = visibleCards.includes(index);
            return (
              <div
                key={index}
                ref={(el) => (cardRefs.current[index] = el)}
                data-index={index}
                className={`transition-all duration-700 ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                }`}
                style={{ transitionDelay: `${index * 500}ms` }}
              >
                <Card className="p-6 bg-[#76978d52] h-full" data-testid={`card-step-${index}`}>
                  <div className="mb-6 flex justify-center">
                    <div className="w-full max-w-md aspect-video bg-muted rounded-lg overflow-hidden">
                      <img 
                        src={step.image} 
                        alt={step.alt}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </div>
                  <h3 className="text-2xl font-bold mb-3 text-center">{step.title}</h3>
                  <p className="text-muted-foreground text-center">{step.description}</p>
                </Card>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

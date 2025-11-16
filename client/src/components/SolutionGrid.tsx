import { Card } from "@/components/ui/card";
import { Sparkles, Lock, TrendingUp, Heart, LineChart, CheckCircle } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const features = [
  {
    icon: Heart,
    title: "AI-Guided Expressive Writing",
    description: "AI-guided expressive writing prompts that respond to your emotional state."
  },
  {
    icon: CheckCircle,
    title: "Screenplay Structure",
    description: "Screenplay-inspired structure (acts, scenes, character arcs) that gives your story a safe container."
  },
  {
    icon: Sparkles,
    title: "Gentle AI Coach",
    description: "A gentle AI coach to help you continue when you get stuck — never judging, always curious."
  },
  {
    icon: LineChart,
    title: "Emotional Awareness",
    description: "Emotional awareness built-in, so you can see how your writing shifts over time."
  },
  {
    icon: Lock,
    title: "Safe & Private",
    description: "Your writing is encrypted and private by default. Share only when you're ready."
  },
  {
    icon: TrendingUp,
    title: "Real Momentum",
    description: "Turn emotional truth into compelling narrative and build pages that actually mean something."
  }
];

export default function SolutionGrid() {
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
    <section className="py-24 relative overflow-hidden bg-gradient-to-br from-[#8bada4] via-[#75968c] to-[#5f7f76]">
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div 
          className="w-[1200px] h-[1200px] rounded-full"
          style={{ background: 'radial-gradient(circle, rgba(255,255,255,0.35) 0%, rgba(255,255,255,0.15) 40%, transparent 70%)' }}
        ></div>
      </div>
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 text-white" style={{ lineHeight: '1.4' }}>
            Part Writing Tool. Part Healing Tool.
          </h2>
          <p className="text-lg md:text-xl max-w-3xl mx-auto text-[#fafbfc]">
            ARCHPLOT combines expressive writing therapy with screenplay structure, so you're not just getting words on the page — you're rewiring the story you believe about yourself.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            const isVisible = visibleCards.includes(index);
            return (
              <div
                key={index}
                ref={(el) => (cardRefs.current[index] = el)}
                data-index={index}
                className={`transition-all duration-700 ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                }`}
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <Card 
                  className="p-6 hover-elevate text-center bg-[#dbeaed] h-full"
                  data-testid={`card-feature-${index}`}
                >
                  <div className="mb-4 flex justify-center">
                    <div className="w-12 h-12 rounded-md bg-accent/20 flex items-center justify-center">
                      <Icon className="w-6 h-6 text-accent" />
                    </div>
                  </div>
                  <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                  <p className="text-muted-foreground">{feature.description}</p>
                </Card>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

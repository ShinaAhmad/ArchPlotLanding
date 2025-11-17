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
    <section ref={sectionRef} className="py-24 md:py-32 bg-[#76978d52] relative overflow-hidden">
      <div className="max-w-5xl mx-auto px-6 relative z-10">
        <div className={`transition-all duration-1000 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}>
          
          {/* Featured Image */}
          <div className="mb-12 md:mb-16">
            <div className="relative rounded-lg overflow-hidden shadow-2xl max-w-3xl mx-auto">
              <img 
                src={journalImage} 
                alt="Open journal with warm afternoon light - a safe space for therapeutic writing"
                className="w-full h-auto object-cover"
                data-testid="img-safety-journal"
              />
            </div>
          </div>

          {/* Content Card */}
          <Card className="bg-card p-8 md:p-12 max-w-3xl mx-auto">
            <div className="flex justify-center mb-8">
              <div className="w-16 h-16 rounded-full bg-[#76978d52] flex items-center justify-center">
                <Shield className="w-8 h-8 text-foreground" />
              </div>
            </div>
            
            <h2 
              className="text-3xl md:text-4xl lg:text-5xl font-bold mb-8 text-center"
              style={{ lineHeight: '1.4' }}
              data-testid="heading-safety"
            >
              A Safe Space for the Things You've Been Avoiding
            </h2>
            
            <p className="text-lg md:text-xl text-muted-foreground mb-6 leading-relaxed text-center">
              ARCHPLOT is designed for the drafts you're scared to write. The ones tangled up with grief, shame, or old stories that won't let go. Here, you get structure, prompts, and support — never judgment.
            </p>
            
            <p className="text-lg md:text-xl italic text-foreground font-medium text-center">
              You don't have to be 'fine' to start writing here.
            </p>
          </Card>
        </div>
      </div>
    </section>
  );
}

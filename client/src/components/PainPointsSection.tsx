import { useState, useEffect, useRef } from "react";

const painPoints = [
  "Self-doubt whispers, \"Who am I to write this?\"",
  "Your inner critic says you're not good enough to write.",
  "You feel isolated in your creative journey.",
  "Journaling feels unstructured and you lose momentum.",
  "Perfectionism stops you before you even start.",
  "You fear judgment from others."
];

export default function PainPointsSection() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const h2Ref = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % painPoints.length);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
          }
        });
      },
      { threshold: 0.3 }
    );

    if (h2Ref.current) {
      observer.observe(h2Ref.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section className="py-24 bg-background flex items-center justify-center">
      <div className="max-w-4xl mx-auto px-6 text-center flex flex-col items-center justify-center">
        <h2 
          ref={h2Ref}
          className={`md:text-4xl lg:text-5xl font-bold mb-12 text-[#55827d] text-[45px] transition-all duration-1000 ${
            isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-50'
          }`}
        >
          The story is in you. But...
        </h2>
        
        <p 
          className="text-muted-foreground transition-opacity duration-500 italic text-[35px]"
          data-testid="text-pain-point"
        >
          {painPoints[currentIndex]}
        </p>
      </div>
    </section>
  );
}

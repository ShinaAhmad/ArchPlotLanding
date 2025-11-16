import { useState, useEffect } from "react";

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

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % painPoints.length);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="py-24 bg-background flex items-center justify-center">
      <div className="max-w-4xl mx-auto px-6 text-center flex flex-col items-center justify-center">
        <h2 
          className="md:text-4xl lg:text-5xl font-bold mb-12 text-[#55827d] text-[45px] transition-all duration-500"
          style={{ 
            transform: `scale(${currentIndex % 2 === 0 ? 0.85 : 1})`,
          }}
        >
          The story is in you. But...
        </h2>
        
        <p 
          className="text-muted-foreground transition-all duration-500 italic text-[35px]"
          style={{ 
            transform: `scale(${currentIndex % 2 === 0 ? 0.95 : 1})`,
          }}
          data-testid="text-pain-point"
        >
          {painPoints[currentIndex]}
        </p>
      </div>
    </section>
  );
}

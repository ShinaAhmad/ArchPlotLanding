import { useState, useEffect } from "react";

const painPoints = [
  "Journaling feels unstructured and you lose momentum."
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
    <section className="py-16 bg-background flex items-center justify-center">
      <div className="max-w-4xl mx-auto px-6 text-center flex flex-col items-center justify-center">
        <h2 className="md:text-4xl lg:text-5xl font-bold mb-12 text-[42px]">
          The story is in you. But...
        </h2>
        
        <p 
          className="md:text-2xl text-muted-foreground transition-opacity duration-500 italic text-[32px]"
          data-testid="text-pain-point"
        >
          {painPoints[currentIndex]}
        </p>
      </div>
    </section>
  );
}

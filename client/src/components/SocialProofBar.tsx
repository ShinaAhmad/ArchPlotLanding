export default function SocialProofBar() {
  const logos = [
    { name: "Psychology Today", width: "w-32" },
    { name: "Writer's Digest", width: "w-36" },
    { name: "Script Magazine", width: "w-32" }
  ];

  return (
    <section className="py-16 bg-accent/10">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-center text-lg md:text-xl text-muted-foreground mb-8">
          A new approach to writing, recommended by therapists and loved by writers.
        </h2>
        
        <div className="flex flex-wrap items-center justify-center gap-8 md:gap-12">
          {logos.map((logo) => (
            <div 
              key={logo.name}
              className={`${logo.width} h-12 bg-muted rounded flex items-center justify-center text-sm font-semibold text-muted-foreground`}
              data-testid={`logo-${logo.name.toLowerCase().replace(/['\s]/g, '-')}`}
            >
              {logo.name}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

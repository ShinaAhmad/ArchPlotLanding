import psychologyTodayLogo from "@assets/generated_images/Psychology_Today_logo_b5a23ca2.png";
import writersDigestLogo from "@assets/generated_images/Writers_Digest_logo_264fa99b.png";
import scriptMagazineLogo from "@assets/generated_images/Script_Magazine_logo_196315b5.png";

export default function SocialProofBar() {
  const logos = [
    { name: "Psychology Today", image: psychologyTodayLogo, width: "w-40" },
    { name: "Writer's Digest", image: writersDigestLogo, width: "w-44" },
    { name: "Script Magazine", image: scriptMagazineLogo, width: "w-40" }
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
              className={`${logo.width} h-16 flex items-center justify-center`}
              data-testid={`logo-${logo.name.toLowerCase().replace(/['\s]/g, '-')}`}
            >
              <img 
                src={logo.image} 
                alt={logo.name}
                className="max-w-full max-h-full object-contain opacity-60 hover:opacity-80 transition-opacity"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

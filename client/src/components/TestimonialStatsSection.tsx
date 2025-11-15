import oceanDeskImage from "@assets/generated_images/Writer_laptop_with_writing_interface_ocean_17af6127.png";

export default function TestimonialStatsSection() {
  return (
    <section 
      className="py-36 relative bg-cover bg-center"
      style={{ backgroundImage: `url(${oceanDeskImage})` }}
    >
      <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-black/40"></div>
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6 text-white">
            Find Your Voice.
          </h2>
          <blockquote className="text-lg md:text-xl mb-6 leading-relaxed text-white/90">
            "I hadn't written a single word in two years. The self-doubt was crippling. On my first day with ARCHPLOT, I wrote three scenes. It felt like magic. I finally feel like a writer again."
          </blockquote>
          <p className="text-sm text-white/70">— Sarah K, Premium Subscriber</p>
        </div>
      </div>
    </section>
  );
}

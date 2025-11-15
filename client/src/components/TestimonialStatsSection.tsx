import parkImage from "@assets/generated_images/Writer_at_picnic_table_park_e21ad3e5.png";

export default function TestimonialStatsSection() {
  return (
    <section 
      className="py-54 relative bg-cover bg-center"
      style={{ backgroundImage: `url(${parkImage})` }}
    >
      <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-black/40"></div>
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="max-w-3xl ml-auto text-left pl-[150px] pr-[150px]">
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

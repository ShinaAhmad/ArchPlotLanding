import { Card } from "@/components/ui/card";
import { TrendingDown, TrendingUp } from "lucide-react";
import oceanDeskImage from "@assets/generated_images/Writer_laptop_with_writing_interface_ocean_17af6127.png";

const stats = [
  { label: "Writer's Block", value: "72%", type: "decrease", description: "report a significant decrease" },
  { label: "Creative Confidence", value: "68%", type: "increase", description: "report an increase" },
  { label: "Anxiety", value: "61%", type: "decrease", description: "report a decrease" },
  { label: "Project Completion", value: "55%", type: "increase", description: "completed a full act of their screenplay" }
];

export default function TestimonialStatsSection() {
  return (
    <section 
      className="py-36 relative bg-cover bg-center"
      style={{ backgroundImage: `url(${oceanDeskImage})` }}
    >
      <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-black/40"></div>
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="flex justify-center lg:justify-end ml-[100px] mr-[100px]">
            <Card className="p-8 backdrop-blur-sm bg-[#f7f5f326] max-w-sm w-full">
              <h3 className="text-2xl font-bold mb-3 text-white">What a Month with ARCHPLOT Can Do</h3>
              <p className="text-white/80 mb-6">We surveyed 500 writers after 30 days</p>
            
            <div className="space-y-4">
              {stats.map((stat, index) => (
                <div key={index} className="flex items-start gap-3" data-testid={`stat-${index}`}>
                  <div className="mt-1">
                    {stat.type === 'decrease' ? (
                      <TrendingDown className="w-5 h-5 text-accent" />
                    ) : (
                      <TrendingUp className="w-5 h-5 text-accent" />
                    )}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-baseline gap-2">
                      <span className="font-semibold text-white">{stat.label}</span>
                      <span className="text-2xl font-bold text-accent">{stat.value}</span>
                    </div>
                    <p className="text-sm text-white/70">{stat.description}</p>
                  </div>
                </div>
              ))}
            </div>
            </Card>
          </div>
          
          <div className="pl-[120px] pr-[120px]">
            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-white">
              Find Your Voice.
            </h2>
            <blockquote className="text-lg md:text-xl mb-6 leading-relaxed text-white/90">
              "I hadn't written a single word in two years. The self-doubt was crippling. On my first day with ARCHPLOT, I wrote three scenes. It felt like magic. I finally feel like a writer again."
            </blockquote>
            <p className="text-sm text-white/70">— Sarah K, Premium Subscriber</p>
          </div>
        </div>
      </div>
    </section>
  );
}

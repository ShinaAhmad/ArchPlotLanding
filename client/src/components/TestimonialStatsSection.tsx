import { Card } from "@/components/ui/card";
import { TrendingDown, TrendingUp } from "lucide-react";

const stats = [
  { label: "Writer's Block", value: "72%", type: "decrease", description: "report a significant decrease" },
  { label: "Creative Confidence", value: "68%", type: "increase", description: "report an increase" },
  { label: "Anxiety", value: "61%", type: "decrease", description: "report a decrease" },
  { label: "Project Completion", value: "55%", type: "increase", description: "completed a full act of their screenplay" }
];

export default function TestimonialStatsSection() {
  return (
    <section className="py-24 bg-[#8bada4]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Find Your Voice.
            </h2>
            <blockquote className="text-lg md:text-xl text-muted-foreground mb-6 leading-relaxed">
              "I hadn't written a single word in two years. The self-doubt was crippling. On my first day with ARCHPLOT, I wrote three scenes. It felt like magic. I finally feel like a writer again."
            </blockquote>
            <p className="text-sm text-muted-foreground">— Sarah K, Premium Subscriber</p>
          </div>
          
          <Card className="p-8">
            <h3 className="text-2xl font-bold mb-3">What a Month with ARCHPLOT Can Do</h3>
            <p className="text-muted-foreground mb-6">We surveyed 500 writers after 30 days</p>
            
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
                      <span className="font-semibold">{stat.label}</span>
                      <span className="text-2xl font-bold text-accent">{stat.value}</span>
                    </div>
                    <p className="text-sm text-muted-foreground">{stat.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
}

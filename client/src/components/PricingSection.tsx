import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Check } from "lucide-react";

const plans = [
  {
    name: "Starter",
    price: "$0",
    period: "",
    features: [
      "3 AI Prompts/Week",
      "1 Project",
      "Read-Only Community Access"
    ],
    cta: "Start for Free",
    highlighted: false
  },
  {
    name: "Creator",
    price: "$12",
    period: "/month",
    note: "or $99/year - Save 30%",
    features: [
      "Unlimited AI Prompts",
      "Unlimited Projects",
      "Full Community Access",
      "Advanced Emotional Insights"
    ],
    cta: "Start My 7-Day Free Trial",
    highlighted: true
  }
];

export default function PricingSection() {
  return (
    <section className="py-24 bg-gradient-to-br from-[#8bada4] via-[#75968c] to-[#5f7f76] relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-white/30 rounded-full blur-3xl"></div>
      <div className="max-w-5xl mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 pl-[50px] pr-[50px] text-[#fcfdff]">
            Start Your Healing Journey Today. For Free.
          </h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {plans.map((plan, index) => (
            <Card 
              key={index} 
              className={`p-8 ${plan.highlighted ? 'border-[#2d5b2d] border-2' : ''}`}
              data-testid={`card-plan-${index}`}
            >
              <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
              <div className="mb-6">
                <span className="text-4xl font-bold">{plan.price}</span>
                {plan.period && <span className="text-muted-foreground">{plan.period}</span>}
                {plan.note && <p className="text-sm text-muted-foreground mt-1">{plan.note}</p>}
              </div>
              
              <ul className="space-y-3 mb-8">
                {plan.features.map((feature, fIndex) => (
                  <li key={fIndex} className="flex items-start gap-2">
                    <Check className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
              
              <Button 
                className={`w-full ${plan.highlighted ? 'bg-[#2d5b2d] border-[#2d5b2d] hover:bg-[#2d5b2d]/90 text-white' : ''}`}
                variant={plan.highlighted ? "default" : "outline"}
                data-testid={`button-plan-${index}`}
                onClick={() => console.log(`${plan.name} plan selected`)}
              >
                {plan.cta}
              </Button>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

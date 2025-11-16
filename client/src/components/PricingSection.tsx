import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Check } from "lucide-react";

const plans = [
  {
    name: "Starter",
    price: "$0",
    period: "/ forever",
    description: "For curious writers ready to explore the power of their story.",
    features: [
      "3 AI-Guided Prompts per Week",
      "1 Active Project",
      "Basic Screenplay Templates",
      "Read-Only Community Access"
    ],
    cta: "Start for Free",
    highlighted: false,
    badge: null
  },
  {
    name: "Creator",
    price: "$12",
    period: "/ month",
    description: "For committed writers who want to finish their story and heal.",
    features: [
      "Unlimited AI-Guided Prompts",
      "Unlimited Projects",
      "Full Community Access",
      "Advanced Emotional Insights",
      "Character Development Tools"
    ],
    cta: "Start My 7-Day Free Trial",
    highlighted: true,
    badge: "Most Popular"
  },
  {
    name: "Pro",
    price: "$48",
    period: "/ month",
    description: "For professional writers seeking advanced tools and support.",
    features: [
      "Everything in Creator, plus:",
      "AI Story Generation",
      "Advanced Character Arc Analysis",
      "Voice-to-Text Dictation",
      "Export to Final Draft"
    ],
    cta: "Join Waitlist",
    highlighted: false,
    badge: "Coming Soon",
    comingSoon: true
  }
];

export default function PricingSection() {
  return (
    <section className="py-[115px] bg-gradient-to-br from-[#8bada4] via-[#75968c] to-[#5f7f76] relative overflow-hidden pt-[80px] pb-[88px]">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-white/30 rounded-full blur-3xl"></div>
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 pl-[50px] pr-[50px] text-[#fcfdff]">
            Start Your Healing Journey Today. For Free.
          </h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-6">
          {plans.map((plan, index) => (
            <div key={index} className="relative">
              {plan.badge && (
                <div className={`absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full px-4 py-1 text-sm font-semibold text-white z-20 ${
                  plan.highlighted ? 'bg-purple-500' : 'bg-gray-800'
                }`}>
                  {plan.badge}
                </div>
              )}
              <Card 
                className={`p-8 h-full flex flex-col transition-transform duration-300 ${
                  plan.highlighted 
                    ? 'border-purple-500 border-2 shadow-lg hover:scale-105' 
                    : 'border-gray-200 border-2'
                }`}
                data-testid={`card-plan-${index}`}
              >
                <h3 className="text-2xl font-semibold text-gray-900">{plan.name}</h3>
                <p className="mt-4 text-gray-600">{plan.description}</p>
                
                <div className="mt-6">
                  <span className="text-5xl font-bold text-gray-900">{plan.price}</span>
                  {plan.period && <span className="text-lg font-medium text-gray-500">{plan.period}</span>}
                </div>
                
                <ul className="mt-8 space-y-4 text-gray-700 flex-grow">
                  {plan.features.map((feature, fIndex) => (
                    <li key={fIndex} className="flex items-start gap-2">
                      <Check className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
                
                <Button 
                  className={`w-full mt-8 ${
                    plan.highlighted 
                      ? 'bg-purple-600 border-purple-600 hover:bg-[#5b21b6] hover:border-[#5b21b6] text-white font-bold' 
                      : plan.comingSoon 
                        ? 'bg-transparent border border-gray-800 text-gray-800 hover:bg-gray-100 font-bold'
                        : 'bg-gray-200 text-gray-800 hover:bg-gray-300 font-bold'
                  }`}
                  variant={plan.highlighted ? "default" : "outline"}
                  data-testid={`button-plan-${index}`}
                  onClick={() => console.log(`${plan.name} plan selected`)}
                >
                  {plan.cta}
                </Button>
              </Card>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

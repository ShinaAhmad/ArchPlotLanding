import { Card } from "@/components/ui/card";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { Brain, Sparkles, Heart, Award } from "lucide-react";
import davidAvatar from "@assets/generated_images/David_testimonial_avatar_4ce0ad22.png";
import mariaAvatar from "@assets/generated_images/Maria_testimonial_avatar_c3874969.png";
import alexAvatar from "@assets/generated_images/Alex_testimonial_avatar_d8ee6684.png";

const stats = [
  { 
    label: "Writer's Block", 
    value: "72%", 
    type: "decrease", 
    description: "feel less blocked",
    icon: Brain,
    color: "from-blue-400 to-blue-600"
  },
  { 
    label: "Creative Confidence", 
    value: "68%", 
    type: "increase", 
    description: "more confident",
    icon: Sparkles,
    color: "from-yellow-400 to-orange-500"
  },
  { 
    label: "Anxiety", 
    value: "61%", 
    type: "decrease", 
    description: "reduced anxiety",
    icon: Heart,
    color: "from-pink-400 to-rose-500"
  },
  { 
    label: "Project Completion", 
    value: "55%", 
    type: "increase", 
    description: "finished an act",
    icon: Award,
    color: "from-green-400 to-emerald-600"
  }
];

const testimonials = [
  {
    quote: "Therapy helped me talk about my trauma, but ARCHPLOT helped me transform it. Turning my experience into a screenplay gave me a sense of power and purpose I never thought I'd feel again.",
    author: "David L.",
    avatar: davidAvatar
  },
  {
    quote: "The community is everything. Sharing my story with people who actually *get it*—without judgment—has been the most healing part of this entire process.",
    author: "Maria R.",
    avatar: mariaAvatar
  },
  {
    quote: "I never thought I'd finish a screenplay. ARCHPLOT's structure made it possible. I'm so proud of what I created.",
    author: "Alex J.",
    avatar: alexAvatar
  }
];

export default function TestimonialCardsSection() {
  return (
    <section className="py-36 bg-background">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
            Real Stories, Real Transformation
          </h2>
          <p className="text-lg text-muted-foreground">
            See what writers like you have experienced on their journey with ARCHPLOT
          </p>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
          <Card className="p-8 h-full bg-gradient-to-br from-[#dbeaed] to-[#c5d9dd] relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -mr-32 -mt-32"></div>
            <div className="relative z-10">
              <h3 className="text-2xl font-bold mb-2 text-center">What a Month with ARCHPLOT Can Do</h3>
              <p className="text-muted-foreground mb-8 text-center text-sm">We surveyed 500 writers after 30 days</p>
              
              <div className="grid grid-cols-2 gap-6">
                {stats.map((stat, index) => {
                  const Icon = stat.icon;
                  return (
                    <div 
                      key={index} 
                      className="flex flex-col items-center text-center p-4 rounded-lg bg-white/40 backdrop-blur-sm hover-elevate"
                      data-testid={`stat-${index}`}
                    >
                      <div className={`w-16 h-16 rounded-full bg-gradient-to-br ${stat.color} flex items-center justify-center mb-3 shadow-lg`}>
                        <Icon className="w-8 h-8 text-white" />
                      </div>
                      <div className="text-sm font-semibold text-foreground mb-1">{stat.label}</div>
                      <div className="text-4xl font-bold text-foreground mb-1">{stat.value}</div>
                      <div className="text-xs text-muted-foreground">{stat.description}</div>
                    </div>
                  );
                })}
              </div>
            </div>
          </Card>
          
          <div className="space-y-6">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="p-6 bg-[#dbeaed]" data-testid={`card-testimonial-${index}`}>
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  "{testimonial.quote}"
                </p>
                <div className="flex items-center gap-3">
                  <Avatar>
                    <AvatarImage src={testimonial.avatar} alt={testimonial.author} />
                    <AvatarFallback>{testimonial.author.charAt(0)}</AvatarFallback>
                  </Avatar>
                  <span className="font-semibold text-sm">— {testimonial.author}</span>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

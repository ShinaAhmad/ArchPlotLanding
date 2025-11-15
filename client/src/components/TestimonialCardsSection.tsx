import { Card } from "@/components/ui/card";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { TrendingDown, TrendingUp } from "lucide-react";
import davidAvatar from "@assets/generated_images/David_testimonial_avatar_4ce0ad22.png";
import mariaAvatar from "@assets/generated_images/Maria_testimonial_avatar_c3874969.png";
import alexAvatar from "@assets/generated_images/Alex_testimonial_avatar_d8ee6684.png";

const stats = [
  { label: "Writer's Block", value: "72%", type: "decrease", description: "report a significant decrease" },
  { label: "Creative Confidence", value: "68%", type: "increase", description: "report an increase" },
  { label: "Anxiety", value: "61%", type: "decrease", description: "report a decrease" },
  { label: "Project Completion", value: "55%", type: "increase", description: "completed a full act of their screenplay" }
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
    <section className="py-24 bg-background">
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
          <Card className="p-8 h-full bg-[#dbeaed] text-center">
            <h3 className="text-2xl font-bold mb-3">What a Month with ARCHPLOT Can Do</h3>
            <p className="text-muted-foreground mb-6">We surveyed 500 writers after 30 days</p>
            
            <div className="space-y-4 flex flex-col items-center">
              {stats.map((stat, index) => (
                <div key={index} className="flex items-start gap-3 max-w-md" data-testid={`stat-${index}`}>
                  <div className="mt-1">
                    {stat.type === 'decrease' ? (
                      <TrendingDown className="w-5 h-5 text-accent" />
                    ) : (
                      <TrendingUp className="w-5 h-5 text-accent" />
                    )}
                  </div>
                  <div className="flex-1 text-left">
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

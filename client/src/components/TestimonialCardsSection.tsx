import { Card } from "@/components/ui/card";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import davidAvatar from "@assets/generated_images/David_testimonial_avatar_4ce0ad22.png";
import mariaAvatar from "@assets/generated_images/Maria_testimonial_avatar_c3874969.png";
import alexAvatar from "@assets/generated_images/Alex_testimonial_avatar_d8ee6684.png";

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
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="p-6" data-testid={`card-testimonial-${index}`}>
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
    </section>
  );
}

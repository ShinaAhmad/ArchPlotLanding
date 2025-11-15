import { Separator } from "@/components/ui/separator";
import { Facebook, Instagram, Twitter } from "lucide-react";

const footerLinks = {
  Product: ["Features", "Pricing", "How It Works", "Testimonials"],
  Company: ["About Us", "Blog", "Contact", "Careers"],
  Community: ["Writers Forum", "Success Stories", "Events", "Support"],
  Legal: ["Privacy Policy", "Terms of Service", "Cookie Policy"]
};

export default function Footer() {
  return (
    <footer className="bg-muted/30 py-12">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-8">
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h3 className="font-semibold mb-4">{category}</h3>
              <ul className="space-y-2">
                {links.map((link) => (
                  <li key={link}>
                    <a 
                      href="#" 
                      className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                      data-testid={`link-${link.toLowerCase().replace(/\s/g, '-')}`}
                      onClick={(e) => {
                        e.preventDefault();
                        console.log(`${link} clicked`);
                      }}
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        
        <Separator className="my-8" />
        
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-muted-foreground">
            © 2025 ARCHPLOT. All rights reserved.
          </p>
          
          <div className="flex gap-4">
            <a 
              href="#" 
              className="text-muted-foreground hover:text-foreground transition-colors"
              data-testid="link-instagram"
              onClick={(e) => {
                e.preventDefault();
                console.log('Instagram clicked');
              }}
            >
              <Instagram className="w-5 h-5" />
            </a>
            <a 
              href="#" 
              className="text-muted-foreground hover:text-foreground transition-colors"
              data-testid="link-twitter"
              onClick={(e) => {
                e.preventDefault();
                console.log('Twitter clicked');
              }}
            >
              <Twitter className="w-5 h-5" />
            </a>
            <a 
              href="#" 
              className="text-muted-foreground hover:text-foreground transition-colors"
              data-testid="link-facebook"
              onClick={(e) => {
                e.preventDefault();
                console.log('Facebook clicked');
              }}
            >
              <Facebook className="w-5 h-5" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

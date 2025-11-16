import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "What if I'm not a 'real' writer?",
    answer: "You don't need to be a professional writer to use ARCHPLOT. If you have a story inside you, you're a writer. Our platform is designed to help anyone transform their experiences into compelling narratives, regardless of experience level."
  },
  {
    question: "Is this therapy?",
    answer: "ARCHPLOT is not a replacement for professional therapy. We use evidence-based therapeutic writing techniques and AI guidance to support your creative and emotional journey, but we always recommend working with a licensed therapist for mental health support."
  },
  {
    question: "Is my writing private and secure?",
    answer: "Absolutely. Your writing is encrypted and completely private by default. You have full control over what you share and when. We take your privacy seriously and never share your work without your explicit permission."
  },
  {
    question: "What if my story is too dark or I get triggered?",
    answer: "We understand that writing about difficult experiences can be challenging. ARCHPLOT includes content warnings and gentle prompts. We encourage you to work at your own pace and always prioritize your well-being. If you feel triggered, please reach out to a mental health professional."
  },
  {
    question: "How is this different from just journaling?",
    answer: "While journaling is valuable, ARCHPLOT adds structure through screenplay format, AI-powered insights into emotional patterns, and a supportive community. The three-act structure helps transform raw emotions into a cohesive narrative with beginning, middle, and resolution."
  }
];

export default function FAQSection() {
  return (
    <section className="py-24 bg-background">
      <div className="max-w-4xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 pl-[150px] pr-[150px]" style={{ lineHeight: '1.5' }}>
            Your Questions, Answered with Care.
          </h2>
        </div>
        
        <Accordion type="single" collapsible className="space-y-4">
          {faqs.map((faq, index) => (
            <AccordionItem 
              key={index} 
              value={`item-${index}`}
              className="border rounded-md px-6"
              data-testid={`accordion-item-${index}`}
            >
              <AccordionTrigger className="text-left font-semibold hover:no-underline">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}

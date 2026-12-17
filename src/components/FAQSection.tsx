import { Link } from "react-router-dom";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import SectionHeader from "@/components/SectionHeader";
import { faqs as allFaqs, type FAQ } from "@/data/faqs";

interface FAQSectionProps {
  items?: FAQ[];
  showAllLink?: boolean;
}

const FAQSection = ({ items = allFaqs, showAllLink = false }: FAQSectionProps) => {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section id="faq" className="relative py-24 lg:py-32" ref={ref as React.RefObject<HTMLElement>}>
      <div className="container mx-auto px-4 lg:px-8">
        <SectionHeader
          eyebrow="FAQ"
          title="Frequently asked"
          highlight="questions"
          description="Everything you need to know about our services, pricing and process."
          isVisible={isVisible}
        />

        <div
          className={`mx-auto max-w-3xl transition-all duration-700 ${isVisible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"}`}
        >
          {/* forceMount keeps answers in the HTML so crawlers can read them */}
          <Accordion type="single" collapsible className="space-y-3">
            {items.map((faq, index) => (
              <AccordionItem
                key={faq.question}
                value={`item-${index}`}
                className="card-modern px-6 data-[state=open]:border-primary/30"
              >
                <AccordionTrigger className="py-5 text-left text-base font-semibold text-foreground hover:text-primary hover:no-underline">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent
                  forceMount
                  outerClassName="data-[state=closed]:hidden"
                  className="pb-5 text-base leading-relaxed text-muted-foreground"
                >
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>

        <p className="mx-auto mt-10 max-w-3xl text-center text-muted-foreground">
          {showAllLink ? (
            <>
              <Link to="/faq" className="font-medium text-primary hover:underline">
                See all FAQs
              </Link>{" "}
              or{" "}
            </>
          ) : (
            "Still have questions? "
          )}
          <Link to="/contact" className="font-medium text-primary hover:underline">
            get in touch
          </Link>{" "}
          — we're happy to help.
        </p>
      </div>
    </section>
  );
};

export default FAQSection;

import { FileSearch, ThumbsUp, CreditCard, Laptop, Rocket } from "lucide-react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import SectionHeader from "@/components/SectionHeader";

const processSteps = [
  {
    icon: FileSearch,
    title: "Free sample",
    description: "We create a homepage mockup for you — completely free, no strings attached.",
  },
  {
    icon: ThumbsUp,
    title: "Approval",
    description: "Review the sample. Request changes or approve to move forward.",
  },
  {
    icon: CreditCard,
    title: "50% advance",
    description: "A simple 50% advance to begin the full development process.",
  },
  {
    icon: Laptop,
    title: "Design & development",
    description: "We build your complete website with regular progress updates.",
  },
  {
    icon: Rocket,
    title: "Launch & support",
    description: "Your website goes live, with 7–30 days of post-launch support depending on your package.",
  },
];

const ProcessSection = () => {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section id="process" className="relative py-24 lg:py-32" ref={ref as React.RefObject<HTMLElement>}>
      <div className="container mx-auto px-4 lg:px-8">
        <SectionHeader
          eyebrow="Our process"
          title="How it"
          highlight="works"
          description="Simple, transparent, and built for your convenience."
          isVisible={isVisible}
        />

        <div className="relative">
        <div
          className={`pointer-events-none absolute left-0 right-0 top-[2.25rem] hidden h-px origin-left bg-gradient-to-r from-primary/60 via-accent/40 to-transparent transition-transform duration-1000 lg:block ${isVisible ? "scale-x-100" : "scale-x-0"}`}
          aria-hidden="true"
        />
        <ol className="grid gap-8 md:grid-cols-2 lg:grid-cols-5 lg:gap-4">
          {processSteps.map((step, index) => (
            <li
              key={step.title}
              className={`relative transition-all duration-700 ${isVisible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"}`}
              style={{ transitionDelay: `${index * 120}ms` }}
            >
              <div className="relative z-10 mb-6 flex h-[4.5rem] w-[4.5rem] items-center justify-center rounded-2xl border border-white/[0.08] bg-card shadow-lg">
                <step.icon className="text-primary" size={26} />
                <span className="absolute -right-2 -top-2 flex h-7 w-7 items-center justify-center rounded-full bg-gradient-brand text-xs font-bold text-primary-foreground">
                  {index + 1}
                </span>
              </div>
              <h3 className="mb-2 text-lg font-semibold text-foreground">{step.title}</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">{step.description}</p>
            </li>
          ))}
        </ol>
        </div>
      </div>
    </section>
  );
};

export default ProcessSection;

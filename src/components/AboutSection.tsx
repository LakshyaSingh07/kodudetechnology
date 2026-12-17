import { Target, TrendingUp, Users } from "lucide-react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import SectionHeader from "@/components/SectionHeader";

const pillars = [
  {
    icon: Target,
    title: "Focused approach",
    description: "We design websites with a clear understanding of what your clients need to see, trust, and act on.",
  },
  {
    icon: TrendingUp,
    title: "Growth driven",
    description: "Every design decision is made with lead generation in mind — from layout to call-to-action placement.",
  },
  {
    icon: Users,
    title: "Client-first",
    description: "Transparent process, fair pricing, and dedicated support. Your success is our priority.",
  },
];

const AboutSection = () => {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section id="about" className="relative overflow-hidden py-24 lg:py-32" ref={ref as React.RefObject<HTMLElement>}>
      <div className="container relative z-10 mx-auto px-4 lg:px-8">
        <SectionHeader
          eyebrow="About us"
          title="Building digital trust"
          highlight="for your business"
          description="KoDude Technology specializes in creating professional, conversion-focused websites for businesses across India. Your website is often the first impression clients have of your brand — we make it count."
          isVisible={isVisible}
        />

        <div className="grid gap-5 md:grid-cols-3 lg:gap-6">
          {pillars.map((item, index) => (
            <div
              key={item.title}
              className={`card-modern p-8 transition-all duration-700 ${isVisible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"}`}
              style={{ transitionDelay: `${0.15 + index * 0.1}s` }}
            >
              <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 ring-1 ring-primary/20">
                <item.icon className="text-primary" size={22} />
              </div>
              <h3 className="mb-3 text-xl font-semibold text-foreground">{item.title}</h3>
              <p className="leading-relaxed text-muted-foreground">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AboutSection;

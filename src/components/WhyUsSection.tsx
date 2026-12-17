import { Check, IndianRupee, Home, FileCheck, Clock, BarChart3 } from "lucide-react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import SectionHeader from "@/components/SectionHeader";

const reasons = [
  {
    icon: IndianRupee,
    title: "Premium at affordable pricing",
    description: "High-quality designs without the agency price tag. Best value for Indian businesses.",
  },
  {
    icon: Home,
    title: "User-focused design",
    description: "Clear structure, intuitive navigation, and layouts that guide visitors to take action.",
  },
  {
    icon: FileCheck,
    title: "Free homepage sample",
    description: "See your website before you commit. We create a free sample so you know exactly what you're getting.",
  },
  {
    icon: Clock,
    title: "Fast 7-day delivery",
    description: "Quick turnaround without compromising quality. Your website ready in about a week.",
  },
  {
    icon: BarChart3,
    title: "Built for lead generation",
    description: "Strategic WhatsApp CTAs, contact forms, and trust elements designed to convert visitors.",
  },
  {
    icon: Check,
    title: "Transparent process",
    description: "No hidden costs. Clear communication at every step. You're always in the loop.",
  },
];

const WhyUsSection = () => {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section id="why-us" className="relative overflow-hidden bg-surface py-24 lg:py-32" ref={ref as React.RefObject<HTMLElement>}>
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      <div className="container relative z-10 mx-auto px-4 lg:px-8">
        <SectionHeader
          eyebrow="Why choose us"
          title="What sets KoDude"
          highlight="apart"
          description="We're not just building websites — we're building your business's digital foundation."
          isVisible={isVisible}
        />

        <div className="grid gap-px overflow-hidden rounded-3xl border border-white/[0.06] bg-white/[0.06] md:grid-cols-2 lg:grid-cols-3">
          {reasons.map((reason, index) => (
            <div
              key={reason.title}
              className={`group bg-surface p-8 transition-all duration-700 hover:bg-card lg:p-10 ${isVisible ? "opacity-100" : "opacity-0"}`}
              style={{ transitionDelay: `${index * 80}ms` }}
            >
              <reason.icon className="mb-5 text-primary" size={24} />
              <h3 className="mb-2.5 text-lg font-semibold text-foreground">{reason.title}</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">{reason.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyUsSection;

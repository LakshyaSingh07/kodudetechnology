import { Code2, Palette, Search, Smartphone, Zap, Shield, ArrowUpRight } from "lucide-react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import SectionHeader from "@/components/SectionHeader";

const services = [
  {
    icon: Code2,
    title: "Web Development",
    description: "Fast, responsive, modern websites built with the latest technologies. Mobile-optimized and lightning-fast loading.",
  },
  {
    icon: Palette,
    title: "UI/UX Design",
    description: "Clean, professional layouts focused on building user trust and guiding visitors to take action.",
  },
  {
    icon: Search,
    title: "SEO",
    description: "Every website includes fundamental SEO setup — meta tags, structured data, and Google-friendly architecture.",
  },
  {
    icon: Smartphone,
    title: "Mobile Responsive",
    description: "Perfect experience across all devices. Your clients browse on mobile — your website should shine there.",
  },
  {
    icon: Zap,
    title: "Fast Performance",
    description: "Optimized for speed. Faster websites rank better and convert more visitors into leads.",
  },
  {
    icon: Shield,
    title: "Secure & Reliable",
    description: "SSL certificates, secure hosting, and reliable uptime. Your business is always online.",
  },
];

const ServicesSection = () => {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section id="services" className="relative overflow-hidden py-24 lg:py-32" ref={ref as React.RefObject<HTMLElement>}>
      <div className="container relative z-10 mx-auto px-4 lg:px-8">
        <SectionHeader
          eyebrow="Services"
          title="Everything your business"
          highlight="needs online"
          description="Comprehensive web solutions designed to establish trust and generate enquiries."
          isVisible={isVisible}
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {services.map((service, index) => (
            <div
              key={service.title}
              className={`card-modern group p-8 transition-all duration-700 hover:-translate-y-1 ${isVisible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"}`}
              style={{ transitionDelay: `${0.1 + index * 0.07}s` }}
            >
              <div className="mb-6 flex items-start justify-between">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 ring-1 ring-primary/20 transition-all duration-300 group-hover:bg-gradient-brand group-hover:ring-0">
                  <service.icon className="text-primary transition-colors group-hover:text-primary-foreground" size={22} />
                </div>
                <ArrowUpRight className="h-5 w-5 text-muted-foreground/40 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary" />
              </div>
              <h3 className="mb-3 text-xl font-semibold text-foreground">{service.title}</h3>
              <p className="leading-relaxed text-muted-foreground">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;

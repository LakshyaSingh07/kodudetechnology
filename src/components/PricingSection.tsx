import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Check, Star, MessageCircle, Sparkles } from "lucide-react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import SectionHeader from "@/components/SectionHeader";
import { packages } from "@/data/pricing";
import { formatINR, whatsappLink } from "@/lib/site";
import { cn } from "@/lib/utils";

const PricingSection = () => {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section id="pricing" className="relative overflow-hidden py-24 lg:py-32" ref={ref as React.RefObject<HTMLElement>}>
      <div className="bg-noise-glow pointer-events-none absolute inset-0 opacity-60" aria-hidden="true" />
      <div className="container relative z-10 mx-auto px-4 lg:px-8">
        <SectionHeader
          eyebrow="Pricing"
          title="Simple, transparent"
          highlight="pricing"
          description="One-time pricing. No hidden costs. Choose the package that fits your business."
          isVisible={isVisible}
        />

        <div className="mx-auto grid max-w-6xl items-stretch gap-6 md:grid-cols-2 lg:grid-cols-3">
          {packages.map((pkg, pkgIndex) => (
            <div
              key={pkg.name}
              className={cn(
                "card-modern flex flex-col overflow-hidden p-8 transition-all duration-700 lg:p-9",
                pkg.popular && "gradient-border bg-card shadow-glow",
                isVisible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0",
              )}
              style={{ transitionDelay: `${pkgIndex * 120}ms` }}
            >
              <div className="mb-6 flex items-center justify-between gap-3">
                <h3 className="text-xl font-bold text-foreground">{pkg.name}</h3>
                {pkg.popular && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-gradient-brand px-3 py-1 text-xs font-semibold text-primary-foreground">
                    <Star size={12} fill="currentColor" /> Most popular
                  </span>
                )}
                {pkg.badge && !pkg.popular && (
                  <span className="inline-flex items-center gap-1 rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
                    <Sparkles size={12} /> {pkg.badge}
                  </span>
                )}
              </div>

              <div className="mb-3 flex items-baseline gap-2">
                <span className="font-display text-5xl font-extrabold tracking-tight text-foreground">
                  {pkg.price ? formatINR(pkg.price) : "Custom"}
                </span>
                <span className="text-sm text-muted-foreground">{pkg.priceNote}</span>
              </div>
              <p className="mb-8 text-sm text-muted-foreground">{pkg.description}</p>

              <Button variant={pkg.popular ? "default" : "outline"} className="mb-8 w-full" asChild>
                <a href={whatsappLink(pkg.whatsappMessage)} target="_blank" rel="noopener noreferrer">
                  <MessageCircle />
                  {pkg.price ? `Choose ${pkg.name}` : "Get a quote"}
                </a>
              </Button>

              <ul className="flex-1 space-y-3.5 border-t border-white/[0.06] pt-8">
                {pkg.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary/15">
                      <Check className="text-primary" size={12} strokeWidth={3} />
                    </span>
                    <span className="text-sm text-foreground/90">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <p className="mx-auto mt-14 max-w-2xl text-center text-sm text-muted-foreground">
          Not sure which package is right for you?{" "}
          <Link to="/contact" className="font-medium text-primary hover:underline">
            Let's talk
          </Link>{" "}
          — we'll recommend the best fit for free.
        </p>
      </div>
    </section>
  );
};

export default PricingSection;

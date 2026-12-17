import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { MessageCircle, ArrowRight, Gauge, Search, Smartphone, Check } from "lucide-react";
import { useMouseParallax } from "@/hooks/useParallax";
import { whatsappLink, formatINR, PRICING } from "@/lib/site";

const WHATSAPP_URL = whatsappLink("Hi! I'm interested in getting a free homepage sample for my business.");

const highlights = [
  { value: "15+", label: "Projects shipped" },
  { value: "7 days", label: "Typical delivery" },
  { value: formatINR(PRICING.starter), label: "Starting price" },
];

const HeroSection = () => {
  const mouse = useMouseParallax(0.015);

  return (
    <section className="relative flex min-h-[min(100svh,62rem)] items-center overflow-hidden pb-20 pt-32 lg:pt-36">
      {/* Background */}
      <div className="bg-grid pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="bg-noise-glow pointer-events-none absolute inset-0" aria-hidden="true" />
      <div
        className="parallax-element pointer-events-none absolute -top-40 left-1/2 h-[560px] w-[900px] -translate-x-1/2 rounded-full bg-primary/10 blur-[140px]"
        style={{ transform: `translate(calc(-50% + ${mouse.x * 2}px), ${mouse.y * 2}px)` }}
        aria-hidden="true"
      />

      <div className="container relative z-10 mx-auto px-4 lg:px-8">
        <div className="grid items-center gap-16 lg:grid-cols-[1.1fr_1fr] lg:gap-12">
          {/* Copy */}
          <div className="text-center lg:text-left">
            <div
              className="inline-flex animate-fade-in items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] py-1 pl-1 pr-4 text-sm text-muted-foreground opacity-0 backdrop-blur"
              style={{ animationDelay: "0.05s" }}
            >
              <span className="rounded-full bg-gradient-brand px-2.5 py-0.5 text-xs font-semibold text-primary-foreground">
                New
              </span>
              Free homepage sample — no payment upfront
            </div>

            <h1
              className="mt-7 animate-reveal-up text-[2.6rem] font-extrabold leading-[1.02] text-foreground opacity-0 sm:text-6xl xl:text-7xl"
              style={{ animationDelay: "0.12s" }}
            >
              Websites that turn visitors into{" "}
              <span className="text-shimmer">customers.</span>
            </h1>

            <p
              className="mx-auto mt-7 max-w-xl animate-fade-in text-lg leading-relaxed text-muted-foreground opacity-0 lg:mx-0 lg:text-xl"
              style={{ animationDelay: "0.25s" }}
            >
              KoDude Technology is a web development agency in Noida, India. We design and build fast,
              SEO-ready websites for growing businesses — and show you a free sample before you commit.
            </p>

            <div
              className="mt-10 flex animate-fade-in flex-col justify-center gap-3 opacity-0 sm:flex-row lg:justify-start"
              style={{ animationDelay: "0.35s" }}
            >
              <Button variant="hero" size="xl" asChild>
                <Link to="/contact" className="group">
                  Get your free sample
                  <ArrowRight className="transition-transform group-hover:translate-x-1" />
                </Link>
              </Button>
              <Button variant="heroOutline" size="xl" asChild>
                <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
                  <MessageCircle />
                  Chat on WhatsApp
                </a>
              </Button>
            </div>

            <dl
              className="mt-14 grid animate-fade-in grid-cols-3 gap-4 border-t border-white/[0.06] pt-8 opacity-0 sm:max-w-lg lg:max-w-none"
              style={{ animationDelay: "0.45s" }}
            >
              {highlights.map((item) => (
                <div key={item.label} className="text-center lg:text-left">
                  <dt className="sr-only">{item.label}</dt>
                  <dd className="font-display text-2xl font-bold text-foreground sm:text-3xl">{item.value}</dd>
                  <dd className="mt-1 text-xs text-muted-foreground sm:text-sm">{item.label}</dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Visual */}
          <div
            className="relative hidden animate-fade-blur opacity-0 lg:block"
            style={{ animationDelay: "0.3s" }}
            aria-hidden="true"
          >
            <div
              className="parallax-element"
              style={{ transform: `translate(${mouse.x * 0.6}px, ${mouse.y * 0.6}px)` }}
            >
              <div className="gradient-border overflow-hidden rounded-2xl bg-card shadow-xl">
                {/* Browser chrome */}
                <div className="flex items-center gap-2 border-b border-white/[0.06] bg-white/[0.02] px-4 py-3">
                  <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                  <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                  <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                  <div className="mx-auto rounded-md bg-white/[0.04] px-10 py-1 text-xs text-muted-foreground">
                    yourbusiness.in
                  </div>
                </div>
                {/* Mock site */}
                <div className="space-y-5 p-7">
                  <div className="flex items-center justify-between">
                    <div className="h-3 w-20 rounded-full bg-white/15" />
                    <div className="flex gap-3">
                      <div className="h-2 w-10 rounded-full bg-white/10" />
                      <div className="h-2 w-10 rounded-full bg-white/10" />
                      <div className="h-2 w-10 rounded-full bg-white/10" />
                    </div>
                  </div>
                  <div className="space-y-3 pt-6">
                    <div className="h-6 w-4/5 rounded-lg bg-white/[0.14]" />
                    <div className="h-6 w-3/5 rounded-lg bg-gradient-brand opacity-80" />
                    <div className="h-2.5 w-full rounded-full bg-white/[0.07]" />
                    <div className="h-2.5 w-5/6 rounded-full bg-white/[0.07]" />
                  </div>
                  <div className="flex gap-3 pt-2">
                    <div className="h-9 w-32 rounded-full bg-gradient-brand" />
                    <div className="h-9 w-28 rounded-full border border-white/10" />
                  </div>
                  <div className="grid grid-cols-3 gap-3 pt-4">
                    {[0, 1, 2].map((i) => (
                      <div key={i} className="space-y-2 rounded-xl border border-white/[0.06] bg-white/[0.02] p-3">
                        <div className="h-16 rounded-lg bg-white/[0.05]" />
                        <div className="h-2 w-3/4 rounded-full bg-white/10" />
                        <div className="h-2 w-1/2 rounded-full bg-white/[0.07]" />
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Floating cards */}
            <div
              className="parallax-element glass absolute -right-6 top-10 animate-float-slow rounded-2xl p-4 shadow-xl"
              style={{ transform: `translate(${-mouse.x}px, ${-mouse.y}px)` }}
            >
              <div className="flex items-center gap-3">
                <div className="relative flex h-12 w-12 items-center justify-center rounded-full border-[3px] border-[#22c55e]">
                  <span className="text-sm font-bold text-foreground">98</span>
                </div>
                <div>
                  <p className="flex items-center gap-1.5 text-sm font-semibold text-foreground">
                    <Gauge className="h-4 w-4 text-[#22c55e]" /> Performance
                  </p>
                  <p className="text-xs text-muted-foreground">Lighthouse score</p>
                </div>
              </div>
            </div>

            <div
              className="parallax-element glass absolute -left-8 bottom-24 animate-float-slow rounded-2xl p-4 shadow-xl"
              style={{ animationDelay: "1.5s", transform: `translate(${mouse.x * 1.2}px, ${mouse.y * 1.2}px)` }}
            >
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#25D366]/15">
                  <MessageCircle className="h-5 w-5 text-[#25D366]" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-foreground">New enquiry</p>
                  <p className="text-xs text-muted-foreground">via WhatsApp · just now</p>
                </div>
              </div>
            </div>

            <div
              className="parallax-element glass absolute -bottom-6 right-10 rounded-2xl px-4 py-3 shadow-xl"
              style={{ transform: `translate(${-mouse.x * 0.8}px, ${mouse.y * 0.8}px)` }}
            >
              <ul className="flex items-center gap-4 text-xs font-medium text-muted-foreground">
                <li className="flex items-center gap-1.5"><Search className="h-3.5 w-3.5 text-primary" /> SEO-ready</li>
                <li className="flex items-center gap-1.5"><Smartphone className="h-3.5 w-3.5 text-primary" /> Mobile-first</li>
                <li className="flex items-center gap-1.5"><Check className="h-3.5 w-3.5 text-primary" /> SSL</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;

import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import SectionHeader from "@/components/SectionHeader";

const projects = [
  {
    slug: "tanish-rc",
    title: "Tanish RC",
    category: "E-commerce store",
    description: "Modern e-commerce website for RC planes and accessories with a seamless shopping experience.",
    features: ["Product listings", "WhatsApp CTA", "Contact form"],
    previewUrl: "https://tanishrc.in",
  },
  {
    slug: "lakshya-singh",
    title: "Lakshya Singh",
    category: "Portfolio site",
    description: "Personal portfolio showcasing projects and skills with a clean, professional design.",
    features: ["Project gallery", "About section", "Lead capture"],
    previewUrl: "https://lakshyasingh.com",
  },
  {
    slug: "metro-realty",
    title: "Metro Realty",
    category: "Property developer",
    description: "Multi-property showcase with individual project pages and an integrated enquiry system.",
    features: ["Multiple pages", "SEO optimized", "Mobile first"],
  },
];

const PortfolioSection = () => {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section id="portfolio" className="relative py-24 lg:py-32" ref={ref as React.RefObject<HTMLElement>}>
      <div className="container mx-auto px-4 lg:px-8">
        <SectionHeader
          eyebrow="Our work"
          title="Projects we've"
          highlight="delivered"
          description="Real results for real businesses. Here's a glimpse of our recent work."
          isVisible={isVisible}
        />

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, index) => (
            <Link
              key={project.slug}
              to={`/case-study/${project.slug}`}
              aria-label={`${project.title} case study`}
              className={`group block transition-all duration-700 ${isVisible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"}`}
              style={{ transitionDelay: `${index * 120}ms` }}
            >
              <article className="card-modern overflow-hidden transition-transform duration-300 group-hover:-translate-y-1">
                {/* Preview */}
                <div className="relative h-56 overflow-hidden border-b border-white/[0.06] bg-gradient-to-br from-primary/15 via-card to-accent/10">
                  <div className="absolute inset-x-5 bottom-0 top-5 flex flex-col overflow-hidden rounded-t-xl border border-b-0 border-white/[0.08] bg-background shadow-xl transition-transform duration-500 group-hover:scale-[1.02]">
                    <div className="flex h-7 shrink-0 items-center gap-1.5 border-b border-white/[0.06] px-3">
                      <span className="h-2 w-2 rounded-full bg-white/15" />
                      <span className="h-2 w-2 rounded-full bg-white/15" />
                      <span className="h-2 w-2 rounded-full bg-white/15" />
                    </div>
                    {project.previewUrl ? (
                      <div className="relative flex-1 overflow-hidden">
                        <iframe
                          title={`${project.title} website preview`}
                          src={project.previewUrl}
                          loading="lazy"
                          tabIndex={-1}
                          aria-hidden="true"
                          className="pointer-events-none absolute left-0 top-0 h-[720px] w-[1280px] origin-top-left scale-[0.28] border-0 md:scale-[0.3] lg:scale-[0.3]"
                          referrerPolicy="no-referrer"
                          sandbox="allow-same-origin allow-scripts"
                        />
                      </div>
                    ) : (
                      <div className="flex-1 space-y-2 p-3" aria-hidden="true">
                        <div className="h-8 rounded bg-primary/15" />
                        <div className="grid grid-cols-3 gap-2">
                          <div className="h-12 rounded bg-white/[0.05]" />
                          <div className="h-12 rounded bg-white/[0.05]" />
                          <div className="h-12 rounded bg-white/[0.05]" />
                        </div>
                        <div className="h-3 w-3/4 rounded bg-white/[0.05]" />
                        <div className="h-3 w-1/2 rounded bg-white/[0.05]" />
                      </div>
                    )}
                  </div>
                  <span className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-background/80 text-foreground opacity-0 backdrop-blur transition-all duration-300 group-hover:opacity-100">
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </div>

                <div className="p-6">
                  <p className="text-xs font-semibold uppercase tracking-wider text-primary">{project.category}</p>
                  <h3 className="mb-2 mt-1.5 text-xl font-semibold text-foreground">{project.title}</h3>
                  <p className="mb-5 text-sm leading-relaxed text-muted-foreground">{project.description}</p>
                  <ul className="flex flex-wrap gap-2">
                    {project.features.map((feature) => (
                      <li
                        key={feature}
                        className="rounded-full border border-white/[0.08] px-2.5 py-1 text-xs text-muted-foreground"
                      >
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            </Link>
          ))}
        </div>

        <div className="mt-14 text-center">
          <p className="mb-4 text-muted-foreground">Want to see your business featured here?</p>
          <Button size="lg" asChild>
            <Link to="/contact">
              Start your project
              <ArrowRight />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default PortfolioSection;

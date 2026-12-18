import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ArrowUpRight, CheckCircle2, Quote } from "lucide-react";
import PageLayout from "@/components/PageLayout";
import { Button } from "@/components/ui/button";
import SEO, { generateBreadcrumbSchema } from "@/components/SEO";
import { caseStudies } from "@/data/caseStudies";
import { SITE_URL } from "@/lib/site";

const truncate = (text: string, max = 158) =>
  text.length <= max ? text : `${text.slice(0, text.lastIndexOf(" ", max)).replace(/[,.;:]$/, "")}…`;

const CaseStudy = () => {
  const { id } = useParams<{ id: string }>();
  const study = id ? caseStudies[id] : undefined;

  if (!study) {
    return (
      <PageLayout>
        <SEO title="Case Study Not Found" description="The case study you are looking for could not be found." noIndex />
        <div className="flex min-h-[70vh] items-center justify-center px-4 pt-24">
          <div className="text-center">
            <h1 className="mb-4 text-4xl font-bold text-foreground">Case study not found</h1>
            <Link to="/portfolio" className="text-primary hover:underline">
              Back to portfolio
            </Link>
          </div>
        </div>
      </PageLayout>
    );
  }

  const url = `/case-study/${id}`;
  const crumbs = [
    { name: "Home", url: "/" },
    { name: "Portfolio", url: "/portfolio" },
    { name: study.title, url },
  ];

  const caseStudySchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: `${study.title} – ${study.category} case study`,
    description: study.overview,
    url: `${SITE_URL}${url}`,
    mainEntityOfPage: `${SITE_URL}${url}`,
    image: `${SITE_URL}/og-image.png`,
    author: { "@id": `${SITE_URL}/#organization` },
    publisher: { "@id": `${SITE_URL}/#organization` },
    about: { "@type": "Thing", name: study.category },
  };

  return (
    <PageLayout>
      <SEO
        title={`${study.title} Case Study`}
        description={truncate(study.overview)}
        canonical={url}
        type="article"
        keywords={[study.category.toLowerCase(), "case study", "web development project", study.client]}
        structuredData={[generateBreadcrumbSchema(crumbs), caseStudySchema]}
      />

      <article>
        <header className="relative overflow-hidden pb-16 pt-32 lg:pb-20 lg:pt-40">
          <div className={`absolute inset-0 bg-gradient-to-br ${study.gradient}`} aria-hidden="true" />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/70 to-background/30" aria-hidden="true" />
          <div className="bg-grid pointer-events-none absolute inset-0" aria-hidden="true" />

          <div className="container relative z-10 mx-auto px-4 lg:px-8">
            <Link to="/portfolio" className="mb-8 inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-primary">
              <ArrowLeft className="h-4 w-4" />
              Back to portfolio
            </Link>
            <div className="max-w-4xl">
              <div className="mb-6 flex flex-wrap items-center gap-3">
                <span className="eyebrow">{study.category}</span>
                <span className="text-sm text-muted-foreground">Duration: {study.duration}</span>
              </div>
              <h1 className="mb-6 text-4xl font-extrabold text-foreground md:text-5xl lg:text-6xl">{study.title}</h1>
              <p className="max-w-3xl text-lg leading-relaxed text-muted-foreground md:text-xl">{study.overview}</p>
            </div>
          </div>
        </header>

        {/* Results */}
        <section aria-label="Results" className="container mx-auto px-4 lg:px-8">
          <dl className="card-modern grid grid-cols-2 gap-px overflow-hidden bg-white/[0.06] p-0 md:grid-cols-4 [&>*]:bg-card">
            {study.results.map((result) => (
              <div key={result.label} className="flex flex-col p-6 text-center lg:p-8">
                <dt className="order-last mt-2 text-sm text-muted-foreground">{result.label}</dt>
                <dd
                  className={`font-display font-extrabold ${result.value.length > 7 ? "text-2xl md:text-3xl" : "text-3xl md:text-4xl"}`}
                >
                  <result.icon className="mx-auto mb-3 h-5 w-5 text-primary" aria-hidden="true" />
                  <span className="text-gradient">{result.value}</span>
                </dd>
              </div>
            ))}
          </dl>
        </section>

        {/* Challenge & Solution */}
        <section className="py-20">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="mx-auto grid max-w-5xl gap-6 md:grid-cols-2">
              <div className="card-modern p-8">
                <h2 className="mb-4 text-2xl font-bold text-foreground">The challenge</h2>
                <p className="leading-relaxed text-muted-foreground">{study.challenge}</p>
              </div>
              <div className="card-modern p-8">
                <h2 className="mb-4 text-2xl font-bold text-foreground">Our solution</h2>
                <p className="leading-relaxed text-muted-foreground">{study.solution}</p>
              </div>
            </div>
          </div>
        </section>

        {/* Features */}
        <section className="pb-20">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="mx-auto max-w-5xl">
              <h2 className="mb-8 text-center text-3xl font-bold text-foreground">Key features delivered</h2>
              <ul className="grid gap-3 sm:grid-cols-2">
                {study.features.map((feature) => (
                  <li key={feature} className="card-modern flex items-center gap-3 p-4">
                    <CheckCircle2 className="h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
                    <span className="text-foreground">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Testimonial */}
        <section className="border-y border-white/[0.06] bg-surface py-20">
          <figure className="container mx-auto max-w-3xl px-4 text-center lg:px-8">
            <Quote className="mx-auto mb-6 h-10 w-10 text-primary/40" aria-hidden="true" />
            <blockquote className="font-display text-xl font-semibold leading-relaxed text-foreground md:text-2xl">
              “{study.testimonial.quote}”
            </blockquote>
            <figcaption className="mt-8">
              <div className="font-semibold text-foreground">{study.testimonial.author}</div>
              <div className="text-sm text-muted-foreground">{study.testimonial.role}</div>
            </figcaption>
          </figure>
        </section>
      </article>

      {/* CTA */}
      <section className="py-20 text-center">
        <div className="container mx-auto px-4 lg:px-8">
          <h2 className="mb-5 text-3xl font-bold text-foreground md:text-4xl">
            Ready for <span className="text-gradient">similar results?</span>
          </h2>
          <p className="mx-auto mb-8 max-w-xl text-muted-foreground">
            Let's discuss how a fast, modern website can help your business grow.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <Button asChild size="lg">
              <Link to="/contact">
                Start your project
                <ArrowUpRight />
              </Link>
            </Button>
            <Button variant="outline" asChild size="lg">
              <Link to="/portfolio">View more projects</Link>
            </Button>
          </div>
        </div>
      </section>
    </PageLayout>
  );
};

export default CaseStudy;

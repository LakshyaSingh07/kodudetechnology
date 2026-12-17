import PortfolioSection from "@/components/PortfolioSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import PageLayout from "@/components/PageLayout";
import PageHeader from "@/components/PageHeader";
import SEO, { generateBreadcrumbSchema } from "@/components/SEO";

const crumbs = [
  { name: "Home", url: "/" },
  { name: "Portfolio", url: "/portfolio" },
];

const Portfolio = () => (
  <PageLayout>
    <SEO
      title="Portfolio – Websites We've Built"
      description="See websites KoDude Technology has designed and built for e-commerce stores, professionals and property developers across India, with detailed case studies."
      canonical="/portfolio"
      keywords={["web development portfolio", "website examples India", "case studies", "e-commerce website example", "real estate website example"]}
      structuredData={generateBreadcrumbSchema(crumbs)}
    />
    <PageHeader
      eyebrow="Portfolio"
      title={
        <>
          Websites we've <span className="text-gradient">designed & built</span>
        </>
      }
      description="A selection of recent projects — each with a case study covering the challenge, our solution and the results."
      breadcrumbs={crumbs}
    />
    <PortfolioSection />
    <TestimonialsSection />
  </PageLayout>
);

export default Portfolio;

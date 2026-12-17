import TestimonialsSection from "@/components/TestimonialsSection";
import PortfolioSection from "@/components/PortfolioSection";
import PageLayout from "@/components/PageLayout";
import PageHeader from "@/components/PageHeader";
import SEO, { generateBreadcrumbSchema } from "@/components/SEO";

const crumbs = [
  { name: "Home", url: "/" },
  { name: "Testimonials", url: "/testimonials" },
];

// Note: no AggregateRating/Review markup here on purpose. Google treats reviews a
// business publishes about itself as "self-serving" (not eligible for stars) and
// rating counts must reflect real, verifiable reviews.

const Testimonials = () => (
  <PageLayout>
    <SEO
      title="Client Testimonials & Reviews"
      description="Read what business owners say about working with KoDude Technology — real feedback on our website design, development, delivery and support."
      canonical="/testimonials"
      keywords={["KoDude reviews", "KoDude Technology testimonials", "web development reviews India", "client feedback"]}
      structuredData={generateBreadcrumbSchema(crumbs)}
    />
    <PageHeader
      eyebrow="Testimonials"
      title={
        <>
          Trusted by <span className="text-gradient">growing businesses</span>
        </>
      }
      description="Don't just take our word for it — here's what our clients say about working with us."
      breadcrumbs={crumbs}
    />
    <TestimonialsSection />
    <PortfolioSection />
  </PageLayout>
);

export default Testimonials;

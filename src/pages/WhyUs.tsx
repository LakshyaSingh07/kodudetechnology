import WhyUsSection from "@/components/WhyUsSection";
import StatsSection from "@/components/StatsSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import PageLayout from "@/components/PageLayout";
import PageHeader from "@/components/PageHeader";
import SEO, { generateBreadcrumbSchema } from "@/components/SEO";

const crumbs = [
  { name: "Home", url: "/" },
  { name: "Why KoDude", url: "/why-us" },
];

const WhyUs = () => (
  <PageLayout>
    <SEO
      title="Why Choose KoDude Technology"
      description="Premium websites at affordable prices, a free homepage sample, 7-day delivery and a transparent process. Here's why businesses across India choose KoDude Technology."
      canonical="/why-us"
      keywords={["why choose KoDude", "best web developer India", "affordable quality websites", "trusted web agency India"]}
      structuredData={generateBreadcrumbSchema(crumbs)}
    />
    <PageHeader
      eyebrow="Why KoDude"
      title={
        <>
          Agency quality, <span className="text-gradient">without the agency price</span>
        </>
      }
      description="A free sample before you pay, fast delivery and websites built to generate leads — not just look good."
      breadcrumbs={crumbs}
    />
    <WhyUsSection />
    <StatsSection />
    <TestimonialsSection />
  </PageLayout>
);

export default WhyUs;

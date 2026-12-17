import AboutSection from "@/components/AboutSection";
import StatsSection from "@/components/StatsSection";
import WhyUsSection from "@/components/WhyUsSection";
import ProcessSection from "@/components/ProcessSection";
import PageLayout from "@/components/PageLayout";
import PageHeader from "@/components/PageHeader";
import SEO, { generateBreadcrumbSchema } from "@/components/SEO";
import { SITE_URL } from "@/lib/site";

const crumbs = [
  { name: "Home", url: "/" },
  { name: "About", url: "/about" },
];

const aboutPageSchema = {
  "@context": "https://schema.org",
  "@type": "AboutPage",
  name: "About KoDude Technology",
  url: `${SITE_URL}/about`,
  about: { "@id": `${SITE_URL}/#organization` },
};

const About = () => (
  <PageLayout>
    <SEO
      title="About KoDude Technology – Web Design Agency in Noida"
      description="KoDude Technology is a Noida-based web design and development agency creating professional, conversion-focused websites for businesses across India — premium quality at fair prices."
      canonical="/about"
      keywords={["about KoDude", "web development company Noida", "website agency India", "KoDude Technology team"]}
      structuredData={[generateBreadcrumbSchema(crumbs), aboutPageSchema]}
    />
    <PageHeader
      eyebrow="About KoDude"
      title={
        <>
          A web studio built for <span className="text-gradient">Indian businesses</span>
        </>
      }
      description="We're a Noida-based team that designs and develops fast, modern websites that help local businesses earn trust online and turn visitors into enquiries."
      breadcrumbs={crumbs}
    />
    <StatsSection />
    <AboutSection />
    <WhyUsSection />
    <ProcessSection />
  </PageLayout>
);

export default About;

import ServicesSection from "@/components/ServicesSection";
import ProcessSection from "@/components/ProcessSection";
import PricingSection from "@/components/PricingSection";
import PageLayout from "@/components/PageLayout";
import PageHeader from "@/components/PageHeader";
import SEO, { generateBreadcrumbSchema, generateServiceSchema } from "@/components/SEO";

const crumbs = [
  { name: "Home", url: "/" },
  { name: "Services", url: "/services" },
];

const services = [
  { name: "Website Design & Development", description: "Custom, responsive websites built with modern technologies for optimal performance and user experience." },
  { name: "E-commerce Website Development", description: "Online stores with secure payment integration, product catalogues and order management." },
  { name: "SEO Optimization", description: "On-page and technical SEO to improve your Google visibility and attract more organic traffic." },
  { name: "WhatsApp Business Integration", description: "One-click WhatsApp enquiry buttons with pre-filled messages for instant customer communication." },
  { name: "UI/UX Design", description: "User-centred design that creates intuitive, engaging and conversion-focused digital experiences." },
  { name: "Website Maintenance", description: "Ongoing support and updates to keep your website secure, fast and up to date." },
];

const Services = () => (
  <PageLayout>
    <SEO
      title="Web Design & Development Services in India"
      description="Website design & development, e-commerce, SEO, WhatsApp integration, UI/UX design and maintenance for Indian businesses. Free homepage sample, websites from ₹5,999."
      canonical="/services"
      keywords={[
        "web development services India",
        "website design services",
        "SEO services India",
        "e-commerce website development",
        "WhatsApp integration",
        "UI UX design",
        "website maintenance",
      ]}
      structuredData={[generateBreadcrumbSchema(crumbs), generateServiceSchema(services)]}
    />
    <PageHeader
      eyebrow="Services"
      title={
        <>
          Web development services that <span className="text-gradient">grow your business</span>
        </>
      }
      description="From a polished one-page site to a full e-commerce store — design, development, SEO and support, all under one roof."
      breadcrumbs={crumbs}
    />
    <ServicesSection />
    <ProcessSection />
    <PricingSection />
  </PageLayout>
);

export default Services;

import PricingSection from "@/components/PricingSection";
import FAQSection from "@/components/FAQSection";
import PageLayout from "@/components/PageLayout";
import PageHeader from "@/components/PageHeader";
import SEO, { generateBreadcrumbSchema } from "@/components/SEO";
import { packages } from "@/data/pricing";
import { faqs } from "@/data/faqs";
import { SITE_URL } from "@/lib/site";

const crumbs = [
  { name: "Home", url: "/" },
  { name: "Pricing", url: "/pricing" },
];

const pricingFaqs = faqs.filter((f) =>
  /cost|Starter|upfront|domain|support|payment/i.test(f.question),
);

const offerCatalogSchema = {
  "@context": "https://schema.org",
  "@type": "OfferCatalog",
  name: "KoDude Technology website packages",
  url: `${SITE_URL}/pricing`,
  itemListElement: packages
    .filter((p) => p.price !== null)
    .map((p) => ({
      "@type": "Offer",
      name: `${p.name} website package`,
      description: p.description,
      price: String(p.price),
      priceCurrency: "INR",
      availability: "https://schema.org/InStock",
      url: `${SITE_URL}/pricing`,
      seller: { "@id": `${SITE_URL}/#organization` },
      itemOffered: {
        "@type": "Service",
        name: `${p.name} website design & development`,
        description: p.features.join("; "),
        provider: { "@id": `${SITE_URL}/#organization` },
        areaServed: { "@type": "Country", name: "India" },
      },
    })),
};

const Pricing = () => (
  <PageLayout>
    <SEO
      title="Website Pricing in India – From ₹5,999"
      description="Transparent, one-time website pricing: Starter ₹5,999 (1–3 pages) and Premium ₹12,999 (5–8 pages), both with domain, hosting & SSL for a year. Custom quotes for web apps and e-commerce."
      canonical="/pricing"
      keywords={[
        "website price India",
        "website design cost India",
        "affordable web development",
        "website packages",
        "web development cost Noida",
      ]}
      structuredData={[generateBreadcrumbSchema(crumbs), offerCatalogSchema]}
    />
    <PageHeader
      eyebrow="Pricing"
      title={
        <>
          Website pricing that's <span className="text-gradient">simple & honest</span>
        </>
      }
      description="One-time packages with domain, hosting and SSL included. See a free homepage sample before you pay anything."
      breadcrumbs={crumbs}
    />
    <PricingSection />
    <FAQSection items={pricingFaqs} showAllLink />
  </PageLayout>
);

export default Pricing;

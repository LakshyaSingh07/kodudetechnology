import ContactSection from "@/components/ContactSection";
import PageLayout from "@/components/PageLayout";
import PageHeader from "@/components/PageHeader";
import SEO, { generateBreadcrumbSchema } from "@/components/SEO";
import { SITE_URL } from "@/lib/site";

const crumbs = [
  { name: "Home", url: "/" },
  { name: "Contact", url: "/contact" },
];

const contactSchema = {
  "@context": "https://schema.org",
  "@type": "ContactPage",
  name: "Contact KoDude Technology",
  description: "Get in touch with KoDude Technology for website design and development.",
  url: `${SITE_URL}/contact`,
  mainEntity: { "@id": `${SITE_URL}/#organization` },
};

const Contact = () => (
  <PageLayout>
    <SEO
      title="Contact Us – Get a Free Website Sample"
      description="Contact KoDude Technology in Noida for a free homepage sample and website quote. Call or WhatsApp +91 80775 33278, or email kodude.in@gmail.com. We reply within hours."
      canonical="/contact"
      keywords={["contact KoDude", "website quote India", "hire web developer Noida", "free website sample"]}
      structuredData={[generateBreadcrumbSchema(crumbs), contactSchema]}
    />
    <PageHeader
      eyebrow="Contact"
      title={
        <>
          Let's build your <span className="text-gradient">website</span>
        </>
      }
      description="Tell us about your business and we'll create a free homepage sample — no payment, no obligation."
      breadcrumbs={crumbs}
    />
    <div className="-mt-16">
      <ContactSection showHeader={false} />
    </div>
  </PageLayout>
);

export default Contact;

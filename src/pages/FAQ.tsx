import FAQSection from "@/components/FAQSection";
import PageLayout from "@/components/PageLayout";
import PageHeader from "@/components/PageHeader";
import SEO, { generateBreadcrumbSchema, generateFAQSchema } from "@/components/SEO";
import { faqs } from "@/data/faqs";

const crumbs = [
  { name: "Home", url: "/" },
  { name: "FAQ", url: "/faq" },
];

const FAQ = () => (
  <PageLayout>
    <SEO
      title="FAQ – Website Cost, Timeline & Process"
      description="Answers to common questions about website cost in India, delivery time, the free homepage sample, payments, hosting, SEO and support at KoDude Technology."
      canonical="/faq"
      keywords={["website cost India", "how long to build a website", "web development FAQ", "KoDude FAQ"]}
      structuredData={[generateBreadcrumbSchema(crumbs), generateFAQSchema(faqs)]}
    />
    <PageHeader
      eyebrow="FAQ"
      title={
        <>
          Questions? <span className="text-gradient">We've got answers.</span>
        </>
      }
      description="Everything you need to know about pricing, timelines, our process and support."
      breadcrumbs={crumbs}
    />
    <FAQSection items={faqs} />
  </PageLayout>
);

export default FAQ;

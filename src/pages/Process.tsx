import ProcessSection from "@/components/ProcessSection";
import FAQSection from "@/components/FAQSection";
import PageLayout from "@/components/PageLayout";
import PageHeader from "@/components/PageHeader";
import SEO, { generateBreadcrumbSchema } from "@/components/SEO";
import { faqs } from "@/data/faqs";

const crumbs = [
  { name: "Home", url: "/" },
  { name: "Process", url: "/process" },
];

const processFaqs = faqs.filter((f) => /sample|long|upfront|support/i.test(f.question));

const howToSchema = {
  "@context": "https://schema.org",
  "@type": "HowTo",
  name: "How to get a website from KoDude Technology",
  description: "Our simple 5-step process from free homepage sample to launch.",
  totalTime: "P7D",
  step: [
    { name: "Request a free sample", text: "Share your requirements via the contact form or WhatsApp. We design a free homepage sample for your business." },
    { name: "Review & approve", text: "Review the sample and request changes, or approve it to move forward." },
    { name: "50% advance", text: "Pay a 50% advance to begin full development. The remaining 50% is due before launch." },
    { name: "Design & development", text: "We build your complete website with regular progress updates." },
    { name: "Launch & support", text: "Your website goes live with 7–30 days of post-launch support depending on your package." },
  ].map((s, i) => ({ "@type": "HowToStep", position: i + 1, ...s })),
};

const Process = () => (
  <PageLayout>
    <SEO
      title="Our Process – From Free Sample to Launch"
      description="How KoDude Technology builds your website in 5 simple steps: free homepage sample, approval, 50% advance, development and launch. Most sites go live in about 7 days."
      canonical="/process"
      keywords={["web development process", "website development steps", "how we work", "website project timeline"]}
      structuredData={[generateBreadcrumbSchema(crumbs), howToSchema]}
    />
    <PageHeader
      eyebrow="Process"
      title={
        <>
          From free sample to <span className="text-gradient">live website</span>
        </>
      }
      description="A transparent, five-step process designed to get you online quickly — with no risk before you've seen your design."
      breadcrumbs={crumbs}
    />
    <ProcessSection />
    <FAQSection items={processFaqs} showAllLink />
  </PageLayout>
);

export default Process;

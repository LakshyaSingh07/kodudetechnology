import { formatINR, PRICING } from "@/lib/site";

export interface FAQ {
  question: string;
  answer: string;
}

// One source for the visible FAQ list and the FAQPage structured data —
// Google requires the two to match.
export const faqs: FAQ[] = [
  {
    question: "How much does a website cost?",
    answer: `Our Starter package is ${formatINR(PRICING.starter)} for a 1–3 page website. The Premium package is ${formatINR(PRICING.premium)} for a 5–8 page dynamic website. Custom websites, web apps and e-commerce stores are quoted based on your requirements. All prices are one-time.`,
  },
  {
    question: "How does the free homepage sample work?",
    answer:
      "We create a professional homepage design for your business completely free — no payment required upfront. You review the design, suggest changes, and only move forward if you're 100% satisfied. There's absolutely no obligation.",
  },
  {
    question: `What's included in the ${formatINR(PRICING.starter)} Starter package?`,
    answer:
      "A 1–3 page professionally designed website, enquiry-focused layout, WhatsApp integration, basic on-page SEO, domain + hosting for one year, SSL certificate, mobile-first responsive design, and 7 days of post-launch support.",
  },
  {
    question: "How long does it take to build my website?",
    answer:
      "Most Starter websites are completed within 7 working days after approval and advance payment. Larger or custom projects usually take 2–3 weeks depending on complexity.",
  },
  {
    question: "Do I need to pay anything upfront?",
    answer:
      "Nothing for the free sample. Once you approve the design and decide to proceed, we take a 50% advance to start full development. The remaining 50% is due before launch.",
  },
  {
    question: "Will my website work on mobile phones?",
    answer:
      "Yes. Every website we build is mobile-first and fully responsive, so it looks and works perfectly on phones, tablets and desktops.",
  },
  {
    question: "Is domain and hosting included?",
    answer:
      "Yes. Starter and Premium packages include domain registration and hosting for the first year. Renewal after that is typically ₹1,500–2,000 per year depending on your domain.",
  },
  {
    question: "Can you help with SEO?",
    answer:
      "Absolutely. Every website ships with SEO best practices — meta tags, structured data, fast load times and a crawlable structure. Premium includes advanced SEO optimisation and Google Analytics.",
  },
  {
    question: "Do you integrate WhatsApp?",
    answer:
      "Yes, WhatsApp integration is included in all packages so visitors can message you with a single click.",
  },
  {
    question: "Can I update my website content myself?",
    answer:
      "Starter websites are static, so we handle minor content updates during the support period. For self-managed content, choose Premium or a custom build with a CMS/admin panel.",
  },
  {
    question: "Do you provide support after the website is live?",
    answer:
      "Yes. Starter includes 7 days and Premium includes 30 days of post-launch support. After that we offer maintenance plans starting at ₹999/month.",
  },
  {
    question: "What payment methods do you accept?",
    answer: "We accept UPI and bank transfers. A 50% advance is required to start the project.",
  },
];

/** Shorter list surfaced on the homepage. */
export const homeFaqs = faqs.slice(0, 6);

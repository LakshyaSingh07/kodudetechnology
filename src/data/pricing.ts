import { PRICING, formatINR } from "@/lib/site";

export interface PricingPackage {
  name: string;
  description: string;
  price: number | null; // null = custom quote
  priceNote: string;
  popular?: boolean;
  badge?: string;
  features: string[];
  whatsappMessage: string;
}

export const packages: PricingPackage[] = [
  {
    name: "Starter",
    description: "Ideal for individuals, startups & small businesses getting online",
    price: PRICING.starter,
    priceNote: "one-time",
    popular: true,
    features: [
      "1-3 page professionally designed website",
      "Clean & modern UI tailored to your brand",
      "Call-to-action & enquiry-focused layout",
      "WhatsApp integration for instant leads",
      "Basic on-page SEO setup",
      "Domain + hosting included (1 year)",
      "Mobile-first & fully responsive design",
      "SSL security certificate included",
      "7 days post-launch support",
    ],
    whatsappMessage: `Hi! I'm interested in the Starter Website Package (${formatINR(PRICING.starter)}). Can we discuss the details?`,
  },
  {
    name: "Premium",
    description: "For growing businesses that need flexibility, scalability & performance",
    price: PRICING.premium,
    priceNote: "one-time",
    badge: "Best value",
    features: [
      "5–8 page dynamic website",
      "Custom UI/UX aligned with business goals",
      "Dynamic content sections",
      "Advanced enquiry & contact forms",
      "Email notifications for leads",
      "Advanced SEO optimization",
      "Domain + hosting included (1 year)",
      "Google Analytics integration",
      "Social media integration",
      "Performance & speed optimization",
      "30 days post-launch support",
      "Website handover & basic admin guidance",
    ],
    whatsappMessage: `Hi! I'm interested in the Premium Website Package (${formatINR(PRICING.premium)}). Can we discuss further?`,
  },
  {
    name: "Custom",
    description: "Tailor-made digital solutions for unique business needs",
    price: null,
    priceNote: "get a quote",
    features: [
      "Custom-designed website or web application",
      "Unlimited pages & flexible architecture",
      "Advanced functionality & integrations",
      "CMS or admin panel (if required)",
      "E-commerce or booking systems",
      "Third-party & API integrations",
      "Performance & security optimization",
      "Priority support & dedicated assistance",
      "Ongoing maintenance & upgrade options",
    ],
    whatsappMessage:
      "Hi! I'm interested in a Custom Website Solution for my business. Can we discuss my requirements?",
  },
];

import type { ElementType } from "react";
import { TrendingUp, Users, Clock, Target, Code2, Layers, Smartphone } from "lucide-react";

export interface CaseStudyData {
  title: string;
  client: string;
  category: string;
  duration: string;
  overview: string;
  challenge: string;
  solution: string;
  results: { label: string; value: string; icon: ElementType }[];
  features: string[];
  testimonial: { quote: string; author: string; role: string };
  gradient: string;
}
export const caseStudies: Record<string, CaseStudyData> = {
  "tanish-rc": {
    title: "TanishRC.in",
    client: "Tanish RC",
    category: "Ecommerce Marketplace",
    duration: "4 weeks",
    gradient: "from-primary/30 via-accent/20 to-primary/10",
    overview:
      "TanishRC.in is a niche ecommerce marketplace dedicated to RC planes, RC parts, and accessories for hobbyists and professionals. The client wanted a scalable online store that could handle product variety, secure payments, and deliver a smooth shopping experience while building trust within the RC community.",
    challenge:
      "The business previously relied on offline sales and social media inquiries, which limited reach and scalability. They needed a professional ecommerce platform to manage inventory, accept online payments, showcase technical products clearly, and establish credibility in a competitive niche market.",
    solution:
      "We built a full-featured WordPress-based ecommerce website using WooCommerce, designed for performance, clarity, and ease of use. The platform focuses on product discovery, detailed specifications, and a seamless checkout flow, ensuring both beginners and experienced RC enthusiasts can shop with confidence.",
    results: [
      { label: "Increase in Online Orders", value: "70%+", icon: TrendingUp },
      { label: "Monthly Visitors", value: "6,000+", icon: Users },
      { label: "Average Session Duration", value: "3.8min", icon: Clock },
      { label: "Repeat Customers", value: "40%+", icon: Target },
    ],
    features: [
      "WooCommerce-powered ecommerce system",
      "Category-based product organization",
      "Detailed product pages with specifications",
      "Secure payment gateway integration",
      "Mobile-optimized shopping experience",
      "Order management and inventory control",
      "Customer account and order tracking",
      "SEO-friendly structure for organic growth",
    ],
    testimonial: {
      quote:
        "KoDude Technology delivered exactly what we needed. The website has helped us reach RC enthusiasts across India and manage our business far more efficiently. Our online sales and customer trust have grown significantly.",
      author: "Tanish",
      role: "Founder, TanishRC.in",
    },
  },
  "lakshya-singh": {
    title: "Lakshya Singh – Developer Portfolio",
    client: "Lakshya Singh (in-house)",
    category: "In-house project · Personal portfolio",
    duration: "3 weeks",
    gradient: "from-primary/30 via-accent/20 to-primary/10",
    overview:
      "An in-house project: the personal portfolio of KoDude's founder, Lakshya Singh. Built from scratch to present projects, skills and services as a developer and designer — and to serve as a working testbed for the design and engineering approach we now bring to every client website.",
    challenge:
      "A developer's portfolio is judged on the details: how fast it loads, how it feels on a phone, and how clearly it explains what you do. Off-the-shelf portfolio builders couldn't deliver the performance, flexibility or custom interactions needed, and a template would have undercut the very skills the site was meant to prove.",
    solution:
      "We designed and built a fully custom site on the MERN stack (MongoDB, Express, React, Node.js). The layout puts projects front and centre with dynamic project sections, pairs a clean UI with smooth scroll animations, and keeps a clear path to the contact form on every page. SEO-friendly structure and performance tuning were part of the build from day one, not bolted on afterwards.",
    results: [
      { label: "Design to launch", value: "3 weeks", icon: Clock },
      { label: "Full-stack JavaScript build", value: "MERN", icon: Code2 },
      { label: "Custom code, no templates", value: "100%", icon: Layers },
      { label: "Responsive on every device", value: "Mobile-first", icon: Smartphone },
    ],
    features: [
      "MERN stack architecture (MongoDB, Express, React, Node.js)",
      "Modern, responsive UI design",
      "Dynamic project and case study sections",
      "Smooth animations and scroll effects",
      "SEO-friendly page structure",
      "Performance-tuned for fast loading",
      "Contact and enquiry form integration",
      "Architecture that scales as new work is added",
    ],
    testimonial: {
      quote:
        "My own portfolio is where I try every idea before it reaches a client — custom builds instead of templates, speed treated as a feature, and layouts designed around one goal: getting the right people to get in touch. It's the same process every KoDude project goes through.",
      author: "Lakshya Singh",
      role: "Founder's note · KoDude Technology",
    },
  },
  "metro-realty": {
    title: "Metro Realty",
    client: "Metro Realty",
    category: "Property Developer",
    duration: "5 weeks",
    gradient: "from-primary/25 via-accent/25 to-primary/15",
    overview:
      "Metro Realty is a property development company with multiple ongoing projects across the city. They required a comprehensive platform to showcase all their developments and capture leads for each project individually.",
    challenge:
      "Managing multiple projects with different target audiences was challenging. They needed a centralized platform that could present each project with its unique identity while maintaining brand consistency.",
    solution:
      "We developed a multi-project website architecture with individual landing pages for each development. The system includes project-specific lead capture, comparison tools, and a unified backend for easy management.",
    results: [
      { label: "Lead Quality", value: "60%", icon: TrendingUp },
      { label: "Site Visits", value: "8,000+", icon: Users },
      { label: "Conversions", value: "3.2%", icon: Clock },
      { label: "Projects Shown", value: "6", icon: Target },
    ],
    features: [
      "Multi-project architecture",
      "Individual project landing pages",
      "Virtual tour integration",
      "Price calculator tool",
      "EMI calculator",
      "Downloadable brochures",
    ],
    testimonial: {
      quote:
        "The website perfectly showcases all our projects while maintaining our brand identity. The lead management system has streamlined our sales process significantly.",
      author: "Priya Desai",
      role: "Marketing Head, Metro Realty",
    },
  },
};

export const caseStudySlugs = Object.keys(caseStudies);

import type { ElementType } from "react";
import { TrendingUp, Users, Clock, Target } from "lucide-react";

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
    title: "LakshyaSingh.com",
    client: "Lakshya Singh",
    category: "Personal Portfolio Website",
    duration: "3 weeks",
    gradient: "from-primary/30 via-accent/20 to-primary/10",
    overview:
      "LakshyaSingh.com is a personal portfolio website built to showcase professional skills, projects, and services as a developer and designer. The goal was to create a modern, high-performance digital presence that reflects personal branding while serving as a strong lead-generation platform.",
    challenge:
      "Lakshya needed a portfolio that stood out in a competitive freelance and tech market. Existing platforms did not offer enough flexibility in performance, customization, and scalability. The challenge was to build a fast, visually appealing website that clearly communicates expertise and converts visitors into inquiries.",
    solution:
      "We designed and developed a fully custom portfolio website using the MERN stack. The site focuses on clean UI, smooth animations, and optimized performance. Dynamic project sections, service highlights, and clear CTAs were implemented to strengthen personal branding and improve client engagement.",
    results: [
      { label: "Increase in Profile Views", value: "90%+", icon: TrendingUp },
      { label: "Project Page Visits", value: "5,000+", icon: Users },
      { label: "Average Time on Site", value: "4.2min", icon: Clock },
      { label: "Client Inquiries", value: "95%+", icon: Target },
    ],
    features: [
      "MERN stack architecture (MongoDB, Express, React, Node.js)",
      "Modern, responsive UI design",
      "Dynamic project and case study sections",
      "Smooth animations and scroll effects",
      "SEO-optimized structure",
      "Fast loading and performance optimization",
      "Contact and inquiry form integration",
      "Scalable architecture for future expansion",
    ],
    testimonial: {
      quote:
        "This portfolio truly represents my skills and personality as a developer. It has helped me attract better clients and showcase my work in a much more professional way. The performance and design exceeded my expectations.",
      author: "Lakshya Singh",
      role: "Developer & Founder, KoDude Technology",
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

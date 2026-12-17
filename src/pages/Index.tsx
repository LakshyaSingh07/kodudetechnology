import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import ServicesSection from "@/components/ServicesSection";
import PortfolioSection from "@/components/PortfolioSection";
import StatsSection from "@/components/StatsSection";
import WhyUsSection from "@/components/WhyUsSection";
import PricingSection from "@/components/PricingSection";
import ProcessSection from "@/components/ProcessSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import FAQSection from "@/components/FAQSection";
import ContactSection from "@/components/ContactSection";
import ChatWidget from "@/components/ChatWidget";
import PageLayout from "@/components/PageLayout";
import SEO, { generateLocalBusinessSchema } from "@/components/SEO";
import { homeFaqs } from "@/data/faqs";

const Index = () => (
  <PageLayout>
    <SEO
      title="KoDude Technology – Web Development Agency in Noida, India"
      description="KoDude Technology builds fast, modern, SEO-ready websites for Indian businesses. Free homepage sample before you pay. Websites from ₹5,999, delivered in about 7 days."
      canonical="/"
      keywords={[
        "KoDude",
        "KoDude Technology",
        "web development agency India",
        "website development company Noida",
        "website design India",
        "affordable website design",
        "business website India",
        "real estate website design",
        "e-commerce website development",
        "WhatsApp integration website",
        "Lakshya Singh",
      ]}
      structuredData={generateLocalBusinessSchema()}
    />

    <HeroSection />
    <StatsSection />
    <ServicesSection />
    <PortfolioSection />
    <AboutSection />
    <WhyUsSection />
    <ProcessSection />
    <PricingSection />
    <TestimonialsSection />
    <FAQSection items={homeFaqs} showAllLink />
    <ContactSection />
    <ChatWidget />
  </PageLayout>
);

export default Index;

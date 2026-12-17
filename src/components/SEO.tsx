import { Helmet } from "react-helmet-async";
import {
  SITE_URL,
  SITE_NAME,
  SITE_TAGLINE,
  SITE_DESCRIPTION,
  CONTACT,
  SOCIAL,
  absoluteUrl,
} from "@/lib/site";

interface SEOProps {
  title: string;
  description: string;
  canonical?: string;
  type?: "website" | "article";
  image?: string;
  imageAlt?: string;
  publishedTime?: string;
  modifiedTime?: string;
  author?: string;
  keywords?: string[];
  noIndex?: boolean;
  structuredData?: object | object[];
}

const DEFAULT_IMAGE = `${SITE_URL}/og-image.png`;
const ORG_ID = `${SITE_URL}/#organization`;
const WEBSITE_ID = `${SITE_URL}/#website`;

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": ORG_ID,
  name: SITE_NAME,
  alternateName: ["KoDude", "Kodude Technology"],
  url: SITE_URL,
  logo: {
    "@type": "ImageObject",
    url: `${SITE_URL}/logo-512.png`,
    width: 512,
    height: 512,
  },
  image: DEFAULT_IMAGE,
  description: SITE_DESCRIPTION,
  slogan: SITE_TAGLINE,
  email: CONTACT.email,
  telephone: CONTACT.phone,
  address: {
    "@type": "PostalAddress",
    addressLocality: CONTACT.locality,
    addressRegion: CONTACT.region,
    addressCountry: CONTACT.country,
  },
  contactPoint: {
    "@type": "ContactPoint",
    telephone: CONTACT.phone,
    email: CONTACT.email,
    contactType: "sales",
    areaServed: "IN",
    availableLanguage: ["English", "Hindi"],
  },
  sameAs: Object.values(SOCIAL),
};

const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": WEBSITE_ID,
  name: SITE_NAME,
  alternateName: "KoDude",
  url: SITE_URL,
  inLanguage: "en-IN",
  publisher: { "@id": ORG_ID },
};

const SEO = ({
  title,
  description,
  canonical,
  type = "website",
  image = DEFAULT_IMAGE,
  imageAlt = `${SITE_NAME} – ${SITE_TAGLINE}`,
  publishedTime,
  modifiedTime,
  author = SITE_NAME,
  keywords = [],
  noIndex = false,
  structuredData,
}: SEOProps) => {
  // Keep titles within ~60 chars so Google doesn't truncate them.
  const fullTitle = title.includes("KoDude")
    ? title
    : title.length > 40
      ? `${title} | KoDude`
      : `${title} | ${SITE_NAME}`;
  const canonicalUrl = canonical ? absoluteUrl(canonical) : undefined;
  const imageUrl = absoluteUrl(image);
  const metaKeywords = keywords.length ? Array.from(new Set(keywords)).join(", ") : undefined;

  const allStructuredData = [
    organizationSchema,
    websiteSchema,
    ...(Array.isArray(structuredData) ? structuredData : structuredData ? [structuredData] : []),
  ];

  return (
    <Helmet>
      <html lang="en-IN" />
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      {metaKeywords && <meta name="keywords" content={metaKeywords} />}
      <meta name="author" content={author} />
      <meta
        name="robots"
        content={
          noIndex
            ? "noindex, follow"
            : "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1"
        }
      />
      {canonicalUrl && <link rel="canonical" href={canonicalUrl} />}

      {/* Open Graph */}
      <meta property="og:type" content={type} />
      <meta property="og:site_name" content={SITE_NAME} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={imageUrl} />
      <meta property="og:image:alt" content={imageAlt} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      {canonicalUrl && <meta property="og:url" content={canonicalUrl} />}
      <meta property="og:locale" content="en_IN" />
      {type === "article" && publishedTime && (
        <meta property="article:published_time" content={publishedTime} />
      )}
      {type === "article" && (modifiedTime || publishedTime) && (
        <meta property="article:modified_time" content={modifiedTime || publishedTime} />
      )}
      {type === "article" && <meta property="article:author" content={author} />}

      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={imageUrl} />
      <meta name="twitter:image:alt" content={imageAlt} />

      {allStructuredData.map((data, index) => (
        <script key={index} type="application/ld+json">
          {JSON.stringify(data)}
        </script>
      ))}
    </Helmet>
  );
};

export default SEO;

// ---------------------------------------------------------------------------
// Structured data generators
// ---------------------------------------------------------------------------

export const generateFAQSchema = (faqs: { question: string; answer: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: { "@type": "Answer", text: faq.answer },
  })),
});

export const generateServiceSchema = (services: { name: string; description: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "ItemList",
  itemListElement: services.map((service, index) => ({
    "@type": "ListItem",
    position: index + 1,
    item: {
      "@type": "Service",
      name: service.name,
      description: service.description,
      serviceType: service.name,
      areaServed: { "@type": "Country", name: "India" },
      provider: { "@id": ORG_ID },
    },
  })),
});

export const generateBreadcrumbSchema = (items: { name: string; url: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: items.map((item, index) => ({
    "@type": "ListItem",
    position: index + 1,
    name: item.name,
    item: absoluteUrl(item.url),
  })),
});

export const generateArticleSchema = (article: {
  title: string;
  description: string;
  url: string;
  image?: string;
  publishedTime: string;
  modifiedTime?: string;
  author?: string;
  type?: "BlogPosting" | "Article";
}) => ({
  "@context": "https://schema.org",
  "@type": article.type ?? "BlogPosting",
  headline: article.title,
  description: article.description,
  url: absoluteUrl(article.url),
  mainEntityOfPage: { "@type": "WebPage", "@id": absoluteUrl(article.url) },
  image: absoluteUrl(article.image || "/og-image.png"),
  datePublished: article.publishedTime,
  dateModified: article.modifiedTime || article.publishedTime,
  inLanguage: "en-IN",
  author: article.author
    ? { "@type": "Person", name: article.author, worksFor: { "@id": ORG_ID } }
    : { "@id": ORG_ID },
  publisher: { "@id": ORG_ID },
});

export const generateLocalBusinessSchema = () => ({
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "@id": `${SITE_URL}/#localbusiness`,
  name: SITE_NAME,
  description: SITE_DESCRIPTION,
  url: SITE_URL,
  image: DEFAULT_IMAGE,
  logo: `${SITE_URL}/logo-512.png`,
  telephone: CONTACT.phone,
  email: CONTACT.email,
  priceRange: "₹₹",
  currenciesAccepted: "INR",
  paymentAccepted: "UPI, Bank Transfer",
  parentOrganization: { "@id": ORG_ID },
  address: {
    "@type": "PostalAddress",
    addressLocality: CONTACT.locality,
    addressRegion: CONTACT.region,
    addressCountry: CONTACT.country,
  },
  areaServed: { "@type": "Country", name: "India" },
  knowsAbout: [
    "Web development",
    "Website design",
    "Search engine optimization",
    "E-commerce development",
    "UI/UX design",
    "WhatsApp Business integration",
  ],
  openingHoursSpecification: {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
    opens: "09:00",
    closes: "18:00",
  },
  sameAs: Object.values(SOCIAL),
});

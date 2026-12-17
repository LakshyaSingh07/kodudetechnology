// Single source of truth for brand, domain and contact details.
// Change the domain here and every canonical URL, schema and sitemap follows.

export const SITE_URL = "https://kodude.app";
export const SITE_NAME = "KoDude Technology";
export const SITE_TAGLINE = "Where Ideas Become Digital Reality";
export const SITE_DESCRIPTION =
  "KoDude Technology is a web development agency in Noida, India building fast, SEO-ready, conversion-focused websites for businesses. Free homepage sample, from ₹5,999.";

export const CONTACT = {
  email: "kodude.in@gmail.com",
  phone: "+91-8077533278",
  phoneDisplay: "+91 80775 33278",
  whatsapp: "918077533278",
  locality: "Noida",
  region: "Uttar Pradesh",
  regionCode: "UP",
  country: "IN",
} as const;

export const SOCIAL = {
  instagram: "https://www.instagram.com/kodude.in/",
} as const;

export const PRICING = {
  starter: 5999,
  premium: 12999,
} as const;

export const formatINR = (value: number) => `₹${value.toLocaleString("en-IN")}`;

export const whatsappLink = (message: string) =>
  `https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent(message)}`;

export const absoluteUrl = (path = "/") =>
  path.startsWith("http") ? path : `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;

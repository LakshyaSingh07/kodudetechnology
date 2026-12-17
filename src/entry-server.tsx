import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom/server";
import { HelmetProvider, type HelmetServerState } from "react-helmet-async";
import App from "./App";
import { blogPosts } from "./data/blog";
import { caseStudySlugs } from "./data/caseStudies";

export interface PrerenderRoute {
  path: string;
  changefreq: "weekly" | "monthly" | "yearly";
  priority: number;
  lastmod?: string;
}

/** Every indexable URL. Used by the prerender script for HTML files and sitemap.xml. */
export const routes: PrerenderRoute[] = [
  { path: "/", changefreq: "weekly", priority: 1.0 },
  { path: "/services", changefreq: "monthly", priority: 0.9 },
  { path: "/pricing", changefreq: "monthly", priority: 0.9 },
  { path: "/portfolio", changefreq: "monthly", priority: 0.8 },
  { path: "/contact", changefreq: "monthly", priority: 0.8 },
  { path: "/about", changefreq: "monthly", priority: 0.7 },
  { path: "/why-us", changefreq: "monthly", priority: 0.7 },
  { path: "/process", changefreq: "monthly", priority: 0.7 },
  { path: "/testimonials", changefreq: "monthly", priority: 0.7 },
  { path: "/faq", changefreq: "monthly", priority: 0.7 },
  { path: "/blog", changefreq: "weekly", priority: 0.8 },
  ...blogPosts.map((p) => ({
    path: `/blog/${p.id}`,
    changefreq: "yearly" as const,
    priority: 0.6,
    lastmod: p.dateISO,
  })),
  ...caseStudySlugs.map((slug) => ({
    path: `/case-study/${slug}`,
    changefreq: "monthly" as const,
    priority: 0.7,
  })),
];

export function render(url: string) {
  const helmetContext: { helmet?: HelmetServerState } = {};
  const html = renderToString(
    <HelmetProvider context={helmetContext}>
      <StaticRouter location={url}>
        <App />
      </StaticRouter>
    </HelmetProvider>,
  );
  const { helmet } = helmetContext;
  const head = helmet
    ? [helmet.title, helmet.meta, helmet.link, helmet.script].map((t) => t.toString()).join("\n    ")
    : "";
  const htmlAttributes = helmet ? helmet.htmlAttributes.toString() : "";
  return { html, head, htmlAttributes };
}

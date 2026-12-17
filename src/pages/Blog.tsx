import { Link } from "react-router-dom";
import { ArrowRight, Calendar, Clock } from "lucide-react";
import PageLayout from "@/components/PageLayout";
import PageHeader from "@/components/PageHeader";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import SEO, { generateBreadcrumbSchema } from "@/components/SEO";
import { blogPosts } from "@/data/blog";
import { SITE_URL } from "@/lib/site";

const crumbs = [
  { name: "Home", url: "/" },
  { name: "Blog", url: "/blog" },
];

const blogListSchema = {
  "@context": "https://schema.org",
  "@type": "Blog",
  name: "KoDude Technology Blog",
  description: "Web development insights, SEO tips and digital marketing strategies for Indian businesses.",
  url: `${SITE_URL}/blog`,
  inLanguage: "en-IN",
  publisher: { "@id": `${SITE_URL}/#organization` },
  blogPost: blogPosts.map((post) => ({
    "@type": "BlogPosting",
    headline: post.title,
    description: post.excerpt,
    url: `${SITE_URL}/blog/${post.id}`,
    datePublished: post.dateISO,
    author: { "@type": "Person", name: post.author },
  })),
};

const Blog = () => {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <PageLayout>
      <SEO
        title="Blog – Web Design, SEO & Growth Tips"
        description="Practical guides on web design, SEO, WhatsApp marketing and conversion for small businesses in India, from the KoDude Technology team."
        canonical="/blog"
        keywords={["web development blog", "SEO tips India", "website design tips", "small business marketing India"]}
        structuredData={[generateBreadcrumbSchema(crumbs), blogListSchema]}
      />
      <PageHeader
        eyebrow="Blog"
        title={
          <>
            Insights & <span className="text-gradient">inspiration</span>
          </>
        }
        description="Practical tips on websites, SEO and digital growth for small businesses."
        breadcrumbs={crumbs}
      />

      <section className="pb-24 lg:pb-32" ref={ref as React.RefObject<HTMLElement>}>
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {blogPosts.map((post, index) => (
              <Link
                key={post.id}
                to={`/blog/${post.id}`}
                className={`group block transition-all duration-700 ${isVisible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"}`}
                style={{ transitionDelay: `${index * 80}ms` }}
              >
                <article className="card-modern flex h-full flex-col overflow-hidden transition-transform duration-300 group-hover:-translate-y-1">
                  <div className={`relative h-44 bg-gradient-to-br ${post.image}`}>
                    <div className="bg-grid absolute inset-0 opacity-60" aria-hidden="true" />
                    <span className="absolute bottom-4 left-4 rounded-full bg-background/80 px-3 py-1 text-xs font-semibold text-foreground backdrop-blur">
                      {post.category}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <h2 className="mb-3 line-clamp-2 text-xl font-semibold text-foreground transition-colors group-hover:text-primary">
                      {post.title}
                    </h2>
                    <p className="mb-5 line-clamp-2 text-sm text-muted-foreground">{post.excerpt}</p>
                    <div className="mt-auto flex items-center gap-4 text-xs text-muted-foreground">
                      <span className="flex items-center gap-1.5">
                        <Calendar className="h-3.5 w-3.5" />
                        <time dateTime={post.dateISO}>{post.date}</time>
                      </span>
                      <span className="flex items-center gap-1.5">
                        <Clock className="h-3.5 w-3.5" />
                        {post.readTime}
                      </span>
                    </div>
                    <div className="mt-5 flex items-center gap-2 border-t border-white/[0.06] pt-5 text-sm font-semibold text-primary">
                      Read article
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </div>
                  </div>
                </article>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </PageLayout>
  );
};

export default Blog;

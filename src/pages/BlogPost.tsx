import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ArrowRight, Calendar, Clock, User, Share2, Linkedin, Twitter, Facebook } from "lucide-react";
import PageLayout from "@/components/PageLayout";
import { Button } from "@/components/ui/button";
import SEO, { generateBreadcrumbSchema, generateArticleSchema } from "@/components/SEO";
import { blogPosts, getBlogPost } from "@/data/blog";
import { absoluteUrl } from "@/lib/site";

const BlogPost = () => {
  const { id } = useParams<{ id: string }>();
  const post = getBlogPost(id);

  if (!post) {
    return (
      <PageLayout>
        <SEO title="Post Not Found" description="The blog post you are looking for could not be found." noIndex />
        <div className="flex min-h-[70vh] items-center justify-center px-4 pt-24">
          <div className="text-center">
            <h1 className="mb-4 text-4xl font-bold text-foreground">Post not found</h1>
            <Link to="/blog" className="text-primary hover:underline">
              Back to the blog
            </Link>
          </div>
        </div>
      </PageLayout>
    );
  }

  const url = `/blog/${post.id}`;
  const shareUrl = encodeURIComponent(absoluteUrl(url));
  const shareText = encodeURIComponent(post.title);
  const shareLinks = [
    { label: "Share on X (Twitter)", icon: Twitter, href: `https://twitter.com/intent/tweet?url=${shareUrl}&text=${shareText}` },
    { label: "Share on LinkedIn", icon: Linkedin, href: `https://www.linkedin.com/sharing/share-offsite/?url=${shareUrl}` },
    { label: "Share on Facebook", icon: Facebook, href: `https://www.facebook.com/sharer/sharer.php?u=${shareUrl}` },
  ];
  const related = blogPosts.filter((p) => p.id !== post.id).slice(0, 3);

  return (
    <PageLayout>
      <SEO
        title={post.title}
        description={post.excerpt}
        canonical={url}
        type="article"
        publishedTime={post.dateISO}
        author={post.author}
        keywords={[...post.keywords, post.category.toLowerCase()]}
        structuredData={[
          generateBreadcrumbSchema([
            { name: "Home", url: "/" },
            { name: "Blog", url: "/blog" },
            { name: post.title, url },
          ]),
          generateArticleSchema({
            title: post.title,
            description: post.excerpt,
            url,
            publishedTime: post.dateISO,
            author: post.author,
          }),
        ]}
      />

      <article>
        <header className={`relative overflow-hidden bg-gradient-to-br ${post.image} pb-16 pt-32 lg:pt-40`}>
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/70 to-background/30" />
          <div className="container relative z-10 mx-auto px-4 lg:px-8">
            <div className="mx-auto max-w-3xl">
              <nav aria-label="Breadcrumb" className="mb-8">
                <Link to="/blog" className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-primary">
                  <ArrowLeft className="h-4 w-4" />
                  Back to blog
                </Link>
              </nav>
              <span className="eyebrow">{post.category}</span>
              <h1 className="mb-6 mt-5 text-3xl font-extrabold leading-tight text-foreground md:text-4xl lg:text-5xl">
                {post.title}
              </h1>
              <div className="flex flex-wrap items-center gap-5 text-sm text-muted-foreground">
                <span className="flex items-center gap-2">
                  <User className="h-4 w-4" />
                  {post.author}
                </span>
                <span className="flex items-center gap-2">
                  <Calendar className="h-4 w-4" />
                  <time dateTime={post.dateISO}>{post.date}</time>
                </span>
                <span className="flex items-center gap-2">
                  <Clock className="h-4 w-4" />
                  {post.readTime}
                </span>
              </div>
            </div>
          </div>
        </header>

        <div className="container mx-auto px-4 py-14 lg:px-8">
          <div className="mx-auto max-w-3xl">
            <div className="space-y-6 text-lg leading-relaxed text-muted-foreground">
              {post.content.map((paragraph, index) => (
                <p key={index} className={index === 0 ? "text-xl text-foreground/90" : undefined}>
                  {paragraph}
                </p>
              ))}
            </div>

            <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.06] pt-8">
              <span className="flex items-center gap-2 text-muted-foreground">
                <Share2 className="h-4 w-4" />
                Share this article
              </span>
              <div className="flex gap-2">
                {shareLinks.map((s) => (
                  <Button key={s.label} variant="outline" size="icon" asChild>
                    <a href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label}>
                      <s.icon />
                    </a>
                  </Button>
                ))}
              </div>
            </div>

            <aside className="card-modern relative mt-12 overflow-hidden p-8 text-center">
              <div className="bg-noise-glow pointer-events-none absolute inset-0" aria-hidden="true" />
              <div className="relative">
                <h2 className="mb-3 text-2xl font-bold text-foreground">Ready to grow your business online?</h2>
                <p className="mb-6 text-muted-foreground">Get a free homepage sample — no payment, no obligation.</p>
                <Button asChild size="lg">
                  <Link to="/contact">
                    Get your free sample
                    <ArrowRight />
                  </Link>
                </Button>
              </div>
            </aside>
          </div>
        </div>
      </article>

      <section className="border-t border-white/[0.06] py-16" aria-labelledby="related-heading">
        <div className="container mx-auto px-4 lg:px-8">
          <h2 id="related-heading" className="mb-8 text-2xl font-bold text-foreground">
            Keep reading
          </h2>
          <div className="grid gap-5 md:grid-cols-3">
            {related.map((p) => (
              <Link key={p.id} to={`/blog/${p.id}`} className="card-modern group block p-6">
                <p className="text-xs font-semibold uppercase tracking-wider text-primary">{p.category}</p>
                <h3 className="mt-2 text-lg font-semibold text-foreground transition-colors group-hover:text-primary">
                  {p.title}
                </h3>
                <p className="mt-2 line-clamp-2 text-sm text-muted-foreground">{p.excerpt}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </PageLayout>
  );
};

export default BlogPost;

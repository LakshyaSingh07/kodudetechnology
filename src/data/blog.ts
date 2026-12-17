export interface BlogPostData {
  id: string;
  title: string;
  excerpt: string;
  category: string;
  author: string;
  date: string;
  dateISO: string;
  readTime: string;
  image: string;
  keywords: string[];
  content: string[];
}

export const blogPosts: BlogPostData[] = [
  {
    id: "converting-visitors-customers",
    title: "5 Proven Ways to Convert Website Visitors into Customers",
    excerpt:
      "Master conversion optimization with five battle-tested strategies that turn website traffic into enquiries and paying customers.",
    category: "Conversion",
    author: "Lakshya Singh",
    date: "Jan 20, 2026",
    dateISO: "2026-01-20",
    readTime: "8 min read",
    image: "from-primary/30 via-accent/20 to-primary/10",
    keywords: ["website conversion", "conversion rate optimization", "CTA design", "lead generation website"],
    content: [
      "Traffic means nothing if it doesn't convert. Here are five proven strategies to turn your website visitors into paying customers.",
      "Clear calls-to-action (CTAs) are essential. Every page should guide users toward a specific action—whether it's contacting you, requesting a quote, or making a purchase. Make these buttons prominent and use action-oriented language.",
      "Social proof builds trust instantly. Display testimonials, client logos, case studies, and reviews prominently. People follow the crowd, and seeing others trust your business reduces perceived risk.",
      "Speed matters more than you think. A one-second delay in page load can reduce conversions by 7%. Optimize images, minimize code, and use quality hosting to keep your site lightning fast.",
      "Reduce friction in your forms. Ask only for essential information. Every additional field is a potential drop-off point. Name, email, and phone number are usually enough to start a conversation.",
    ],
  },
  {
    id: "seo-tips-small-business",
    title: "10 SEO Tips That Will Skyrocket Your Small Business",
    excerpt:
      "Essential SEO strategies to help your small business rank higher on Google, win local searches and attract more organic traffic.",
    category: "SEO",
    author: "Lakshya Singh",
    date: "Jan 15, 2026",
    dateISO: "2026-01-15",
    readTime: "7 min read",
    image: "from-accent/30 via-primary/20 to-accent/10",
    keywords: ["SEO tips", "small business SEO", "local SEO India", "Google Business Profile"],
    content: [
      "Search Engine Optimization (SEO) is the backbone of online visibility. For small businesses, it's the most cost-effective way to compete with larger companies and attract qualified leads.",
      "Start with keyword research. Understand what your potential customers are searching for and create content that answers their questions. Tools like Google Keyword Planner can help you identify high-value keywords.",
      "Optimize your Google Business Profile. For local businesses, this is crucial. Complete every section, add photos regularly, respond to reviews, and post updates to stay active and visible.",
      "Focus on creating quality content that provides genuine value. Blog posts, guides, and FAQs not only help with SEO but also establish your authority in your industry.",
      "Technical SEO matters too. Ensure your website loads quickly, is mobile-friendly, uses HTTPS, and has a clear site structure. These factors directly impact your search rankings.",
    ],
  },
  {
    id: "mobile-first-design",
    title: "Mobile-First Design: Why It Matters for Your Business",
    excerpt:
      "With over 60% of web traffic coming from phones, mobile-first design is no longer optional. Here's why it matters for rankings and sales.",
    category: "Development",
    author: "Lakshya Singh",
    date: "Jan 15, 2026",
    dateISO: "2026-01-15",
    readTime: "5 min read",
    image: "from-primary/20 via-accent/30 to-primary/20",
    keywords: ["mobile-first design", "responsive website", "mobile-first indexing", "mobile website India"],
    content: [
      "With mobile devices accounting for over 60% of global web traffic, designing for mobile first isn't just a trend—it's a business imperative.",
      "Mobile-first design starts with the smallest screen and progressively enhances for larger devices. This approach ensures your core content and functionality work perfectly on phones, where most users will encounter your site.",
      "Google's mobile-first indexing means the search engine primarily uses the mobile version of your site for ranking. A poor mobile experience directly impacts your SEO performance.",
      "Key mobile-first principles include: thumb-friendly navigation, readable text without zooming, fast load times on cellular networks, and touch-optimized buttons and forms.",
      "The investment in mobile-first design pays dividends across all devices. A site that works beautifully on mobile will work even better on desktop.",
    ],
  },
  {
    id: "why-real-estate-needs-website",
    title: "Why Every Real Estate Agent Needs a Website in 2026",
    excerpt:
      "How a professional website transforms a real estate business and generates more qualified property leads than social media alone.",
    category: "Real Estate",
    author: "Lakshya Singh",
    date: "Jan 14, 2026",
    dateISO: "2026-01-14",
    readTime: "5 min read",
    image: "from-primary/30 via-accent/20 to-primary/10",
    keywords: ["real estate website", "website for real estate agents", "property website design", "real estate leads"],
    content: [
      "In today's digital-first world, having a professional website is no longer a luxury for real estate agents—it's a necessity. With over 90% of home buyers starting their search online, your digital presence can make or break your business.",
      "A well-designed website serves as your 24/7 salesperson, showcasing your listings, credentials, and expertise even while you sleep. It builds trust with potential clients before they ever meet you in person.",
      "Key benefits include: increased visibility in local searches, a platform to showcase your portfolio, lead generation through contact forms and WhatsApp integration, and the ability to provide valuable resources that position you as an industry expert.",
      "The investment in a professional website pays for itself many times over. One closed deal from a web lead can generate returns that far exceed the cost of development and maintenance.",
      "Don't let your competition get ahead. In 2026 and beyond, the agents who embrace digital transformation will thrive, while those who resist will struggle to stay relevant.",
    ],
  },
  {
    id: "website-design-trends-2026",
    title: "Top Website Design Trends to Watch in 2026",
    excerpt:
      "Stay ahead of the curve with the design trends shaping modern websites in 2026—from bold dark interfaces to AI-driven personalization.",
    category: "Design",
    author: "Lakshya Singh",
    date: "Jan 10, 2026",
    dateISO: "2026-01-10",
    readTime: "6 min read",
    image: "from-primary/25 via-accent/25 to-primary/15",
    keywords: ["web design trends 2026", "modern website design", "UI trends", "website redesign"],
    content: [
      "Web design is constantly evolving, and staying current with trends is essential for creating engaging user experiences. Here are the top trends shaping the digital landscape in 2026.",
      "Dark mode and rich, bold colors continue to dominate. Users appreciate the reduced eye strain and the premium feel that darker interfaces provide. Pair this with strategic use of vibrant accent colors for impact.",
      "Micro-interactions and subtle animations are becoming more sophisticated. These small details—hover effects, loading animations, scroll-triggered reveals—add polish and guide users through your content.",
      "AI-powered personalization is no longer futuristic. Websites are increasingly adapting content, recommendations, and even layouts based on user behavior and preferences.",
      "Sustainability in design is gaining traction. This means optimized images, efficient code, and reduced server loads—all contributing to faster sites and smaller carbon footprints.",
    ],
  },
  {
    id: "whatsapp-business-integration",
    title: "How WhatsApp Integration Can Double Your Leads",
    excerpt:
      "Why WhatsApp business integration is the highest-converting contact channel for Indian businesses—and how to set it up on your website.",
    category: "Marketing",
    author: "Lakshya Singh",
    date: "Jan 5, 2026",
    dateISO: "2026-01-05",
    readTime: "4 min read",
    image: "from-accent/25 via-primary/25 to-accent/15",
    keywords: ["WhatsApp business integration", "WhatsApp button website", "WhatsApp leads", "click to chat"],
    content: [
      "WhatsApp has over 2 billion users worldwide, making it one of the most powerful communication channels for businesses. Integrating it into your website can dramatically increase your conversion rates.",
      "The beauty of WhatsApp is its immediacy. When a potential customer clicks your WhatsApp button, they can start a conversation instantly. This reduces friction and captures leads at their moment of highest interest.",
      "Pre-filled messages make it even easier. Set up your WhatsApp link to include a greeting or inquiry template, so users don't have to think about what to say first.",
      "For service businesses in India, WhatsApp is particularly effective. It's the preferred communication method for most consumers, and responses feel personal rather than transactional.",
      "Track your WhatsApp leads to measure ROI. Many businesses see 2-3x higher conversion rates from WhatsApp inquiries compared to traditional contact forms.",
    ],
  },
];

export const getBlogPost = (id?: string) => blogPosts.find((p) => p.id === id);

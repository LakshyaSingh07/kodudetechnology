import { Link } from "react-router-dom";
import { Mail, Phone, MapPin, ArrowUpRight, Instagram, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CONTACT, SOCIAL, SITE_TAGLINE, whatsappLink } from "@/lib/site";

const columns = [
  {
    title: "Company",
    links: [
      { name: "About", href: "/about" },
      { name: "Why KoDude", href: "/why-us" },
      { name: "Portfolio", href: "/portfolio" },
      { name: "Testimonials", href: "/testimonials" },
      { name: "Blog", href: "/blog" },
    ],
  },
  {
    title: "Services",
    links: [
      { name: "Web Development", href: "/services" },
      { name: "Pricing", href: "/pricing" },
      { name: "Our Process", href: "/process" },
      { name: "FAQ", href: "/faq" },
      { name: "Contact", href: "/contact" },
    ],
  },
];

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden border-t border-white/[0.06] bg-surface">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent" />

      <div className="container relative z-10 mx-auto px-4 lg:px-8">
        {/* CTA band */}
        <div className="relative -mb-px mt-16 overflow-hidden rounded-3xl border border-white/[0.08] bg-card px-6 py-12 text-center sm:px-12 lg:py-16">
          <div className="bg-noise-glow pointer-events-none absolute inset-0" aria-hidden="true" />
          <div className="relative">
            <p className="text-3xl font-bold text-foreground font-display sm:text-4xl lg:text-5xl">
              Ready to build something <span className="text-gradient">great?</span>
            </p>
            <p className="mx-auto mt-4 max-w-xl text-muted-foreground sm:text-lg">
              Get a free homepage sample for your business. No payment, no obligation.
            </p>
            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <Button size="lg" asChild>
                <Link to="/contact">
                  Start your project
                  <ArrowUpRight />
                </Link>
              </Button>
              <Button variant="outline" size="lg" asChild>
                <a
                  href={whatsappLink("Hi! I'd like to discuss a website for my business.")}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <MessageCircle />
                  WhatsApp us
                </a>
              </Button>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-12 py-16 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.3fr]">
          {/* Brand */}
          <div>
            <Link to="/" className="inline-flex items-center gap-2.5" aria-label="KoDude Technology – home">
              <img src="/logo-96.png" alt="" width={36} height={36} loading="lazy" className="h-9 w-9 rounded-lg" />
              <img src="/LogoFull.png" alt="KoDude" width={128} height={30} loading="lazy" className="h-[26px] w-auto" />
            </Link>
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-muted-foreground">
              {SITE_TAGLINE}. Modern, SEO-ready websites for businesses across India.
            </p>
            <div className="mt-6 flex gap-2">
              <a
                href={SOCIAL.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="KoDude on Instagram"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/[0.08] text-muted-foreground transition-colors hover:border-primary/40 hover:text-primary"
              >
                <Instagram className="h-4 w-4" />
              </a>
              <a
                href={whatsappLink("Hi KoDude!")}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Chat with KoDude on WhatsApp"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/[0.08] text-muted-foreground transition-colors hover:border-primary/40 hover:text-primary"
              >
                <MessageCircle className="h-4 w-4" />
              </a>
            </div>
          </div>

          {columns.map((col) => (
            <nav key={col.title} aria-label={col.title}>
              <h2 className="mb-5 text-sm font-semibold text-foreground">{col.title}</h2>
              <ul className="space-y-3">
                {col.links.map((link) => (
                  <li key={link.href + link.name}>
                    <Link
                      to={link.href}
                      className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}

          {/* Contact */}
          <div>
            <h2 className="mb-5 text-sm font-semibold text-foreground">Get in touch</h2>
            <address className="space-y-4 not-italic">
              <a
                href={`mailto:${CONTACT.email}`}
                className="flex items-center gap-3 text-sm text-muted-foreground transition-colors hover:text-foreground"
              >
                <Mail className="h-4 w-4 shrink-0 text-primary" />
                {CONTACT.email}
              </a>
              <a
                href={`tel:${CONTACT.phone.replace(/-/g, "")}`}
                className="flex items-center gap-3 text-sm text-muted-foreground transition-colors hover:text-foreground"
              >
                <Phone className="h-4 w-4 shrink-0 text-primary" />
                {CONTACT.phoneDisplay}
              </a>
              <p className="flex items-center gap-3 text-sm text-muted-foreground">
                <MapPin className="h-4 w-4 shrink-0 text-primary" />
                {CONTACT.locality}, {CONTACT.region}, India
              </p>
            </address>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-3 border-t border-white/[0.06] py-6 text-xs text-muted-foreground md:flex-row">
          <p>© {currentYear} KoDude Technology. All rights reserved.</p>
          <p>Web design &amp; development agency · Noida, India</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

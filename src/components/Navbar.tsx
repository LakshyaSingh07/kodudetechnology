import { useState, useEffect } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Menu, X, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

const navLinks = [
  { label: "Services", href: "/services" },
  { label: "Work", href: "/portfolio" },
  { label: "Pricing", href: "/pricing" },
  { label: "Process", href: "/process" },
  { label: "About", href: "/about" },
  { label: "Blog", href: "/blog" },
];

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 16);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location.pathname]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 pt-3 sm:pt-4">
      <div className="container mx-auto px-3 sm:px-4 lg:px-5">
      <nav
        aria-label="Main"
        className={cn(
          "rounded-2xl border transition-all duration-300",
          isScrolled || isMobileMenuOpen
            ? "glass shadow-lg"
            : "border-transparent bg-transparent",
        )}
      >
        <div className="flex h-14 items-center justify-between px-3 sm:h-16 sm:px-4">
          <Link to="/" className="group flex items-center gap-2.5" aria-label="KoDude Technology – home">
            <img
              src="/logo-96.png"
              alt=""
              width={36}
              height={36}
              className="h-9 w-9 rounded-lg transition-transform duration-300 group-hover:scale-105"
            />
            <img
              src="/LogoFull.png"
              alt="KoDude"
              width={128}
              height={30}
              className="h-[26px] w-auto"
            />
          </Link>

          <ul className="hidden items-center gap-1 lg:flex">
            {navLinks.map((link) => (
              <li key={link.href}>
                <NavLink
                  to={link.href}
                  className={({ isActive }) =>
                    cn(
                      "rounded-full px-3.5 py-2 text-sm font-medium transition-colors",
                      isActive
                        ? "bg-white/[0.06] text-foreground"
                        : "text-muted-foreground hover:text-foreground",
                    )
                  }
                >
                  {link.label}
                </NavLink>
              </li>
            ))}
          </ul>

          <div className="hidden items-center gap-2 lg:flex">
            <Button variant="ghost" size="sm" asChild className="text-muted-foreground">
              <Link to="/contact">Contact</Link>
            </Button>
            <Button size="sm" asChild className="h-10 px-5">
              <Link to="/contact">
                Get Free Sample
                <ArrowRight />
              </Link>
            </Button>
          </div>

          <button
            type="button"
            className="rounded-full p-2 text-foreground transition-colors hover:bg-white/5 lg:hidden"
            onClick={() => setIsMobileMenuOpen((open) => !open)}
            aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={isMobileMenuOpen}
            aria-controls="mobile-menu"
          >
            {isMobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        {isMobileMenuOpen && (
          <div id="mobile-menu" className="border-t border-white/[0.06] px-3 pb-4 pt-2 lg:hidden">
            <ul className="flex flex-col">
              {[...navLinks, { label: "Contact", href: "/contact" }].map((link) => (
                <li key={link.href}>
                  <NavLink
                    to={link.href}
                    className={({ isActive }) =>
                      cn(
                        "block rounded-xl px-3 py-3 text-base font-medium transition-colors",
                        isActive ? "bg-white/[0.06] text-foreground" : "text-muted-foreground hover:text-foreground",
                      )
                    }
                  >
                    {link.label}
                  </NavLink>
                </li>
              ))}
            </ul>
            <Button size="lg" className="mt-3 w-full" asChild>
              <Link to="/contact">
                Get Free Sample
                <ArrowRight />
              </Link>
            </Button>
          </div>
        )}
      </nav>
      </div>
    </header>
  );
};

export default Navbar;

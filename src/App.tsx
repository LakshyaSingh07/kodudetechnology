import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Routes, Route, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import Index from "./pages/Index";
import About from "./pages/About";
import Services from "./pages/Services";
import Portfolio from "./pages/Portfolio";
import WhyUs from "./pages/WhyUs";
import Pricing from "./pages/Pricing";
import Process from "./pages/Process";
import Testimonials from "./pages/Testimonials";
import FAQ from "./pages/FAQ";
import Contact from "./pages/Contact";
import Blog from "./pages/Blog";
import BlogPost from "./pages/BlogPost";
import CaseStudy from "./pages/CaseStudy";
import NotFound from "./pages/NotFound";
import ScrollToTop from "./components/ScrollToTop";

const queryClient = new QueryClient();

const PageWrapper = ({ children }: { children: React.ReactNode }) => (
  <motion.div
    initial={{ opacity: 0, y: 12 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: -12 }}
    transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
  >
    {children}
  </motion.div>
);

const page = (el: React.ReactNode) => <PageWrapper>{el}</PageWrapper>;

const AnimatedRoutes = () => {
  const location = useLocation();

  return (
    // initial={false}: the first (prerendered) page is shown immediately, not faded in
    <AnimatePresence mode="wait" initial={false}>
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={page(<Index />)} />
        <Route path="/about" element={page(<About />)} />
        <Route path="/services" element={page(<Services />)} />
        <Route path="/portfolio" element={page(<Portfolio />)} />
        <Route path="/why-us" element={page(<WhyUs />)} />
        <Route path="/pricing" element={page(<Pricing />)} />
        <Route path="/process" element={page(<Process />)} />
        <Route path="/testimonials" element={page(<Testimonials />)} />
        <Route path="/faq" element={page(<FAQ />)} />
        <Route path="/contact" element={page(<Contact />)} />
        <Route path="/blog" element={page(<Blog />)} />
        <Route path="/blog/:id" element={page(<BlogPost />)} />
        <Route path="/case-study/:id" element={page(<CaseStudy />)} />
        <Route path="*" element={page(<NotFound />)} />
      </Routes>
    </AnimatePresence>
  );
};

/** Router-agnostic app shell: wrapped in BrowserRouter (client) or StaticRouter (prerender). */
const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <ScrollToTop />
      <AnimatedRoutes />
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;

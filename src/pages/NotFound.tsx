import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import PageLayout from "@/components/PageLayout";
import SEO from "@/components/SEO";

const NotFound = () => (
  <PageLayout>
    <SEO
      title="Page Not Found"
      description="The page you're looking for doesn't exist. Explore KoDude Technology's web development services, pricing and portfolio."
      noIndex
    />
    <section className="relative flex min-h-[80vh] items-center justify-center overflow-hidden px-4 pt-24">
      <div className="bg-grid pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="relative text-center">
        <p className="font-display text-8xl font-extrabold text-gradient sm:text-9xl">404</p>
        <h1 className="mt-4 text-3xl font-bold text-foreground sm:text-4xl">Page not found</h1>
        <p className="mx-auto mt-4 max-w-md text-muted-foreground">
          The page you're looking for may have moved or no longer exists.
        </p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Button asChild size="lg">
            <Link to="/">
              <ArrowLeft />
              Back to home
            </Link>
          </Button>
          <Button asChild size="lg" variant="outline">
            <Link to="/contact">Contact us</Link>
          </Button>
        </div>
      </div>
    </section>
  </PageLayout>
);

export default NotFound;

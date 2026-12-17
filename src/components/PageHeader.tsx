import { Link } from "react-router-dom";
import { ChevronRight } from "lucide-react";
import type { ReactNode } from "react";

interface Crumb {
  name: string;
  url: string;
}

interface PageHeaderProps {
  eyebrow?: string;
  title: ReactNode;
  description?: string;
  breadcrumbs?: Crumb[];
  children?: ReactNode;
}

/** Top-of-page hero for inner pages. Renders the page's single <h1>. */
const PageHeader = ({ eyebrow, title, description, breadcrumbs, children }: PageHeaderProps) => (
  <section className="relative overflow-hidden pb-14 pt-32 lg:pb-20 lg:pt-40">
    <div className="bg-grid pointer-events-none absolute inset-0" aria-hidden="true" />
    <div className="bg-noise-glow pointer-events-none absolute inset-0" aria-hidden="true" />

    <div className="container relative z-10 mx-auto px-4 lg:px-8">
      {breadcrumbs && breadcrumbs.length > 0 && (
        <nav aria-label="Breadcrumb" className="mb-8 flex justify-center">
          <ol className="flex flex-wrap items-center gap-1.5 text-sm text-muted-foreground">
            {breadcrumbs.map((crumb, i) => {
              const isLast = i === breadcrumbs.length - 1;
              return (
                <li key={crumb.url} className="flex items-center gap-1.5">
                  {isLast ? (
                    <span aria-current="page" className="text-foreground">
                      {crumb.name}
                    </span>
                  ) : (
                    <>
                      <Link to={crumb.url} className="transition-colors hover:text-primary">
                        {crumb.name}
                      </Link>
                      <ChevronRight className="h-3.5 w-3.5 opacity-50" aria-hidden="true" />
                    </>
                  )}
                </li>
              );
            })}
          </ol>
        </nav>
      )}

      <div className="mx-auto max-w-4xl text-center">
        {eyebrow && <span className="eyebrow">{eyebrow}</span>}
        <h1 className="mt-5 text-4xl font-extrabold leading-[1.05] text-foreground sm:text-5xl lg:text-6xl">
          {title}
        </h1>
        {description && (
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">
            {description}
          </p>
        )}
        {children}
      </div>
    </div>
  </section>
);

export default PageHeader;

import { cn } from "@/lib/utils";

interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  highlight?: string;
  description?: string;
  isVisible?: boolean;
  align?: "center" | "left";
  className?: string;
}

const SectionHeader = ({
  eyebrow,
  title,
  highlight,
  description,
  isVisible = true,
  align = "center",
  className,
}: SectionHeaderProps) => (
  <div
    className={cn(
      "mb-14 max-w-3xl transition-all duration-700 lg:mb-16",
      align === "center" ? "mx-auto text-center" : "text-left",
      isVisible ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0",
      className,
    )}
  >
    <span className="eyebrow">{eyebrow}</span>
    <h2 className="mt-5 text-3xl font-bold leading-[1.1] text-foreground sm:text-4xl lg:text-5xl">
      {title}
      {highlight && (
        <>
          {" "}
          <span className="text-gradient">{highlight}</span>
        </>
      )}
    </h2>
    {description && (
      <p className="mt-5 text-base leading-relaxed text-muted-foreground sm:text-lg">{description}</p>
    )}
  </div>
);

export default SectionHeader;

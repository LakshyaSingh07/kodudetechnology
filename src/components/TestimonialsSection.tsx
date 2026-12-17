import { Star, Quote } from "lucide-react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import SectionHeader from "@/components/SectionHeader";

const testimonials = [
  {
    name: "Tanish",
    role: "Founder, TanishRC.in",
    location: "India",
    content:
      "KoDude Technology helped us launch a professional ecommerce platform for RC parts and planes. The website is fast, easy to manage, and has significantly improved our online sales and customer experience.",
    rating: 5,
  },
  {
    name: "Lakshya Singh",
    role: "Developer & Founder",
    location: "India",
    content:
      "The portfolio website built by KoDude Technology perfectly represents my skills and personal brand. The clean design, strong performance, and smooth user experience have helped me attract better clients and showcase my work effectively.",
    rating: 5,
  },
  {
    name: "Vikram Singh",
    role: "Builder",
    location: "Pune",
    content:
      "Affordable and high quality — exactly what small builders need. The team understood our requirements perfectly and delivered on time. Highly recommended!",
    rating: 5,
  },
];

const TestimonialsSection = () => {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section id="testimonials" className="relative py-24 lg:py-32" ref={ref as React.RefObject<HTMLElement>}>
      <div className="container mx-auto px-4 lg:px-8">
        <SectionHeader
          eyebrow="Testimonials"
          title="What our clients"
          highlight="say"
          description="Real feedback from business owners across India."
          isVisible={isVisible}
        />

        <div className="grid gap-5 md:grid-cols-3 lg:gap-6">
          {testimonials.map((t, index) => (
            <figure
              key={t.name}
              className={`card-modern flex flex-col p-7 transition-all duration-700 lg:p-8 ${isVisible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"}`}
              style={{ transitionDelay: `${index * 120}ms` }}
            >
              <div className="mb-5 flex items-center justify-between">
                <div className="flex gap-0.5" aria-label={`${t.rating} out of 5 stars`}>
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <Star key={i} size={16} className="fill-primary text-primary" aria-hidden="true" />
                  ))}
                </div>
                <Quote size={28} className="text-white/10" aria-hidden="true" />
              </div>

              <blockquote className="flex-1 leading-relaxed text-foreground/90">“{t.content}”</blockquote>

              <figcaption className="mt-7 flex items-center gap-3 border-t border-white/[0.06] pt-6">
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-gradient-brand font-display font-bold text-primary-foreground">
                  {t.name.charAt(0)}
                </div>
                <div>
                  <p className="font-semibold text-foreground">{t.name}</p>
                  <p className="text-sm text-muted-foreground">
                    {t.role} · {t.location}
                  </p>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;

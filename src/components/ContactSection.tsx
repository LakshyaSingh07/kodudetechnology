import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { MessageCircle, Mail, Phone, MapPin, Send, Clock } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { useForm, ValidationError } from "@formspree/react";
import SectionHeader from "@/components/SectionHeader";
import { CONTACT, whatsappLink } from "@/lib/site";

const WHATSAPP_URL = whatsappLink("Hi! I'm interested in getting a website for my business. Can we discuss?");

const inputClass =
  "h-12 rounded-xl border-white/[0.08] bg-white/[0.03] text-foreground placeholder:text-muted-foreground/70 focus-visible:border-primary/50 focus-visible:ring-primary/30";

interface ContactSectionProps {
  showHeader?: boolean;
}

const ContactSection = ({ showHeader = true }: ContactSectionProps) => {
  const { toast } = useToast();
  const { ref, isVisible } = useScrollAnimation();
  const [state, handleFormSubmit] = useForm("xvzgldde");
  const [formData, setFormData] = useState({ name: "", phone: "", message: "" });

  useEffect(() => {
    if (state.succeeded) {
      toast({ title: "Message sent!", description: "We'll get back to you within 24 hours." });
      setFormData({ name: "", phone: "", message: "" });
    }
  }, [state.succeeded, toast]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const details = [
    { icon: Mail, label: "Email", value: CONTACT.email, href: `mailto:${CONTACT.email}` },
    { icon: Phone, label: "Phone", value: CONTACT.phoneDisplay, href: `tel:${CONTACT.phone.replace(/-/g, "")}` },
    { icon: MapPin, label: "Location", value: `${CONTACT.locality}, ${CONTACT.region}, India` },
    { icon: Clock, label: "Hours", value: "Mon–Fri, 9:00 AM – 6:00 PM IST" },
  ];

  return (
    <section id="contact" className="relative overflow-hidden py-24 lg:py-32" ref={ref as React.RefObject<HTMLElement>}>
      <div className="container relative z-10 mx-auto px-4 lg:px-8">
        {showHeader && (
          <SectionHeader
            eyebrow="Contact"
            title="Let's build your"
            highlight="digital presence"
            description="Ready to get started? Send us a message or connect directly on WhatsApp."
            isVisible={isVisible}
          />
        )}

        <div className="mx-auto grid max-w-6xl gap-6 lg:grid-cols-[1.2fr_1fr]">
          {/* Form */}
          <div
            className={`card-modern p-7 transition-all duration-700 sm:p-10 ${isVisible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"}`}
          >
            <h3 className="mb-2 text-2xl font-bold text-foreground">Request your free sample</h3>
            <p className="mb-8 text-sm text-muted-foreground">
              Tell us about your business and we'll reply within 2–4 business hours.
            </p>
            <form onSubmit={handleFormSubmit} className="space-y-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="name" className="mb-2 block text-sm font-medium text-foreground">
                    Your name
                  </label>
                  <Input
                    id="name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    placeholder="Full name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className={inputClass}
                  />
                  <ValidationError prefix="Name" field="name" errors={state.errors} className="mt-1 text-sm text-destructive" />
                </div>
                <div>
                  <label htmlFor="phone" className="mb-2 block text-sm font-medium text-foreground">
                    Phone number
                  </label>
                  <Input
                    id="phone"
                    name="phone"
                    type="tel"
                    autoComplete="tel"
                    inputMode="tel"
                    placeholder="+91"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    className={inputClass}
                  />
                  <ValidationError prefix="Phone" field="phone" errors={state.errors} className="mt-1 text-sm text-destructive" />
                </div>
              </div>
              <div>
                <label htmlFor="message" className="mb-2 block text-sm font-medium text-foreground">
                  About your project
                </label>
                <Textarea
                  id="message"
                  name="message"
                  placeholder="What does your business do, and what do you need from your website?"
                  value={formData.message}
                  onChange={handleChange}
                  rows={5}
                  required
                  className={`${inputClass} h-auto resize-none py-3`}
                />
                <ValidationError prefix="Message" field="message" errors={state.errors} className="mt-1 text-sm text-destructive" />
              </div>
              <Button type="submit" size="lg" className="w-full" disabled={state.submitting}>
                {state.submitting ? (
                  "Sending…"
                ) : (
                  <>
                    Send message
                    <Send />
                  </>
                )}
              </Button>
            </form>
          </div>

          {/* Info */}
          <div
            className={`flex flex-col gap-6 transition-all delay-150 duration-700 ${isVisible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"}`}
          >
            <div className="card-modern overflow-hidden p-7">
              <div className="mb-5 flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#25D366]/15">
                  <MessageCircle className="text-[#25D366]" size={22} />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-foreground">Prefer WhatsApp?</h3>
                  <p className="text-sm text-muted-foreground">Get an instant response</p>
                </div>
              </div>
              <Button variant="whatsapp" size="lg" className="w-full" asChild>
                <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
                  <MessageCircle />
                  Chat on WhatsApp
                </a>
              </Button>
            </div>

            <address className="card-modern flex-1 space-y-5 p-7 not-italic">
              {details.map((item) => (
                <div key={item.label} className="flex items-center gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10">
                    <item.icon className="text-primary" size={18} />
                  </div>
                  <div>
                    <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">{item.label}</p>
                    {item.href ? (
                      <a href={item.href} className="text-foreground transition-colors hover:text-primary">
                        {item.value}
                      </a>
                    ) : (
                      <p className="text-foreground">{item.value}</p>
                    )}
                  </div>
                </div>
              ))}
            </address>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;

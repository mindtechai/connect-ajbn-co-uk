import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/landing/Footer";
import { ContactCards } from "@/components/landing/ContactCards";
import { ScrollReveal } from "@/components/ScrollReveal";
import { LifeBuoy } from "lucide-react";

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar />

      <section className="relative pt-32 pb-16 bg-hero-pattern overflow-hidden">
        <div className="container mx-auto px-4 lg:px-8 relative z-10">
          <ScrollReveal>
            <p className="text-primary-foreground/70 text-xs md:text-sm tracking-[0.2em] uppercase mb-4">
              Get in touch
            </p>
          </ScrollReveal>
          <ScrollReveal delay={80}>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-primary-foreground leading-[1.05] mb-6">
              Contact <span className="text-gradient-gold">Us</span>
            </h1>
          </ScrollReveal>
          <ScrollReveal delay={160}>
            <p className="text-primary-foreground/75 text-lg md:text-xl leading-relaxed max-w-2xl">
              Reach out to the right AJBN lead for your enquiry. Members,
              prospects, sponsors and partners can all find the correct
              point of contact below.
            </p>
          </ScrollReveal>
        </div>
      </section>

      <section className="py-20 flex-1" aria-labelledby="contact-leads-heading">
        <div className="container mx-auto px-4 lg:px-8 max-w-4xl">
          <section
            aria-labelledby="app-support-heading"
            className="mb-12 rounded-xl border-2 border-primary/30 bg-card p-6 shadow-sm"
          >
            <h2
              id="app-support-heading"
              className="flex items-center gap-2.5 text-xl md:text-2xl font-display font-bold text-primary mb-2"
            >
              <LifeBuoy className="w-6 h-6 shrink-0" aria-hidden="true" />
              App Support &amp; Moderation
            </h2>
            <p className="text-foreground/90 leading-relaxed">
              AJBN Connect app support, account help, or reporting offensive content:{" "}
              <a
                href="mailto:support@ajbn.co.uk"
                className="inline-flex min-h-11 items-center font-semibold text-primary underline underline-offset-2 hover:text-primary/80"
              >
                support@ajbn.co.uk
              </a>
            </p>
          </section>

          <h2
            id="contact-leads-heading"
            className="text-2xl md:text-3xl font-display font-bold text-primary mb-8"
          >
            Who to contact at AJBN
          </h2>
          <ScrollReveal>
            <ContactCards />
          </ScrollReveal>
        </div>
      </section>


      <Footer />
    </div>
  );
}

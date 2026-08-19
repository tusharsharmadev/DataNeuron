import type { Metadata } from "next";
import { companyContactContent } from "@/content/company-contact";
import { ScrollReveal, StaggerReveal } from "@/components/motion/ScrollReveal";
import Link from "next/link";

export const metadata: Metadata = {
  title: companyContactContent.seo.title,
  description: companyContactContent.seo.metaDescription,
};

export default function CompanyContactPage() {
  return (
    <article className="flex flex-col">
      {/* Hero */}
      <header className="relative py-20 sm:py-24 lg:py-28 bg-gradient-to-b from-primary/5 to-white dark:from-primary/10 dark:to-ink">
        <div className="container-dn max-w-3xl">
          <ScrollReveal direction="up" distance={30} duration={0.8} delay={0.1}>
            <h1 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-ink dark:text-white mb-6 tracking-tight leading-[1.1]">
              {companyContactContent.hero.h1}
            </h1>
          </ScrollReveal>
          <ScrollReveal direction="up" distance={30} duration={0.8} delay={0.2}>
            <p className="text-lg sm:text-xl text-muted-foreground leading-relaxed">
              {companyContactContent.hero.subhead}
            </p>
          </ScrollReveal>
        </div>
      </header>

      {/* CTAs */}
      <section className="py-20 sm:py-24 lg:py-28 bg-white dark:bg-ink">
        <div className="container-dn max-w-3xl">
          <ScrollReveal direction="up" distance={30} duration={0.8}>
            <h2 className="font-heading text-2xl sm:text-3xl font-bold text-ink dark:text-white mb-10 text-center">
              How to reach us
            </h2>
          </ScrollReveal>
          <StaggerReveal stagger={0.1} direction="up" distance={30} duration={0.6}>
            <div className="grid md:grid-cols-3 gap-8">
              {companyContactContent.ctas.map((cta, index) => (
                <article
                  key={index}
                  className="group p-7 sm:p-8 rounded-xl border border-border bg-background transition-all duration-300 hover:border-primary/30 hover:shadow-lg hover:-translate-y-1 focus-within:ring-2 focus-within:ring-primary/20 focus-within:ring-offset-2 text-center"
                >
                  <h3 className="font-heading text-lg sm:text-xl font-semibold text-ink dark:text-white mb-3">
                    {cta.label}
                  </h3>
                  <p className="text-sm sm:text-base text-muted-foreground leading-relaxed mb-6">{cta.description}</p>
                  <Link
                    href={cta.href}
                    className={`inline-flex h-11 items-center justify-center rounded-md px-6 text-sm font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 ${
                      cta.variant === "primary"
                        ? "bg-primary text-primary-foreground hover:bg-primary-dark shadow-lg hover:shadow-xl hover:-translate-y-0.5 w-full"
                        : "border border-input bg-background hover:bg-accent hover:text-accent-foreground hover:border-transparent hover:shadow-lg hover:-translate-y-0.5 w-full"
                    }`}
                  >
                    {cta.label}
                  </Link>
                </article>
              ))}
            </div>
          </StaggerReveal>

          {/* Contact Info */}
          <ScrollReveal direction="up" distance={30} duration={0.8} delay={0.2}>
            <div className="mt-16 pt-8 border-t border-border text-center">
              <p className="text-muted-foreground mb-2">
                Or email us directly at <a href={`mailto:${companyContactContent.contactInfo.email}`} className="text-primary hover:text-primary-dark underline"> {companyContactContent.contactInfo.email}</a>
              </p>
              <p className="text-sm text-muted-foreground">
                {companyContactContent.contactInfo.office}
              </p>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </article>
  );
}
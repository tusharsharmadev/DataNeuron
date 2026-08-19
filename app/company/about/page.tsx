import type { Metadata } from "next";
import { companyAboutContent } from "@/content/company-about";
import { ScrollReveal, StaggerReveal } from "@/components/motion/ScrollReveal";
import Link from "next/link";

export const metadata: Metadata = {
  title: companyAboutContent.seo.title,
  description: companyAboutContent.seo.metaDescription,
};

export default function CompanyAboutPage() {
  return (
    <article className="flex flex-col">
      {/* Hero */}
      <header className="relative py-20 sm:py-24 lg:py-28 bg-gradient-to-b from-primary/5 to-white dark:from-primary/10 dark:to-ink">
        <div className="container-dn max-w-3xl">
          <ScrollReveal direction="up" distance={30} duration={0.8} delay={0.1}>
            <h1 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-ink dark:text-white mb-6 tracking-tight leading-[1.1]">
              {companyAboutContent.hero.h1}
            </h1>
          </ScrollReveal>
          <ScrollReveal direction="up" distance={30} duration={0.8} delay={0.2}>
            <p className="text-lg sm:text-xl text-muted-foreground leading-relaxed">
              {companyAboutContent.hero.subhead}
            </p>
          </ScrollReveal>
        </div>
      </header>

      {/* Content */}
      <section className="py-20 sm:py-24 lg:py-28 bg-white dark:bg-ink">
        <div className="container-dn max-w-3xl">
          <StaggerReveal stagger={0.1} direction="up" distance={30} duration={0.6}>
            {companyAboutContent.sections.map((section, index) => (
              <div key={index} className="mb-12 sm:mb-16">
                <h2 className="font-heading text-2xl sm:text-3xl font-bold text-ink dark:text-white mb-4">
                  {section.title}
                </h2>
                <p className="text-muted-foreground leading-relaxed text-lg">
                  {section.description}
                </p>
              </div>
            ))}
          </StaggerReveal>

          {/* CTA */}
          <ScrollReveal direction="up" distance={30} duration={0.8} delay={0.3}>
            <div className="mt-12 pt-8 border-t border-border">
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Link
                  href="/sandbox"
                  className="inline-flex h-12 items-center justify-center rounded-md px-7 text-base font-medium transition-all duration-200 bg-primary text-primary-foreground hover:bg-primary-dark shadow-lg hover:shadow-xl hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                >
                  Try the Sandbox
                </Link>
                <Link
                  href="/demo"
                  className="inline-flex h-12 items-center justify-center rounded-md px-7 text-base font-medium transition-all duration-200 border border-input bg-background hover:bg-accent hover:text-accent-foreground hover:border-transparent hover:shadow-lg hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                >
                  Book a Demo
                </Link>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </article>
  );
}
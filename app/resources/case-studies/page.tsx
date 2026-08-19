import type { Metadata } from "next";
import { resourcesCaseStudiesContent } from "@/content/resources-case-studies";
import { ScrollReveal, StaggerReveal } from "@/components/motion/ScrollReveal";
import Link from "next/link";

export const metadata: Metadata = {
  title: resourcesCaseStudiesContent.seo.title,
  description: resourcesCaseStudiesContent.seo.metaDescription,
};

export default function ResourcesCaseStudiesPage() {
  return (
    <div className="flex flex-col">
      {/* Hero */}
      <section className="relative py-20 sm:py-24 lg:py-28 bg-gradient-to-b from-primary/5 to-white dark:from-primary/10 dark:to-ink">
        <div className="container-dn">
          <ScrollReveal direction="up" distance={30} duration={0.8} delay={0.1}>
            <h1 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-ink dark:text-white mb-6 tracking-tight max-w-4xl">
              Case Studies
            </h1>
          </ScrollReveal>
          <ScrollReveal direction="up" distance={30} duration={0.8} delay={0.2}>
            <p className="text-lg sm:text-xl text-muted-foreground max-w-3xl leading-relaxed">
              Real deployments: D2C retailer cut support escalations with LLM routing; public sector agency scaled policy-grounded RAG without retraining.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Case Studies Grid */}
      <section className="py-20 sm:py-24 lg:py-28 bg-white dark:bg-ink">
        <div className="container-dn">
          <StaggerReveal stagger={0.1} direction="up" distance={30} duration={0.6}>
            <div className="grid md:grid-cols-2 gap-8">
              {resourcesCaseStudiesContent.caseStudies.map((cs, index) => (
                <article
                  key={index}
                  className="group p-7 sm:p-8 rounded-xl border border-border bg-background transition-all duration-300 hover:border-primary/30 hover:shadow-xl hover:-translate-y-1 focus-within:ring-2 focus-within:ring-primary/20 focus-within:ring-offset-2"
                >
                  <h2 className="font-heading text-lg sm:text-xl font-semibold text-ink dark:text-white mb-3 group-hover:text-primary transition-colors">
                    <Link href={`/resources/case-studies/${cs.slug}`}>
                      {cs.title}
                    </Link>
                  </h2>
                  <p className="text-sm sm:text-base text-muted-foreground leading-relaxed mb-4">{cs.description}</p>
                  <Link
                    href={`/resources/case-studies/${cs.slug}`}
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:text-primary-dark transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 rounded-md px-2 py-1 -ml-2"
                  >
                    Read case study
                    <svg className="h-4 w-4 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </Link>
                </article>
              ))}
            </div>
          </StaggerReveal>
        </div>
      </section>
    </div>
  );
}
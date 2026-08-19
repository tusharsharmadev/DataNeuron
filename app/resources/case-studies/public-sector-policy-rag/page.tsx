import type { Metadata } from "next";
import { caseStudyPublicSectorContent } from "@/content/resources-case-study-public-sector";
import { ScrollReveal, StaggerReveal } from "@/components/motion/ScrollReveal";
import Link from "next/link";

export const metadata: Metadata = {
  title: caseStudyPublicSectorContent.seo.title,
  description: caseStudyPublicSectorContent.seo.metaDescription,
};

export default function CaseStudyPublicSectorPage() {
  return (
    <article className="flex flex-col">
      {/* Hero */}
      <header className="relative py-20 sm:py-24 lg:py-28 bg-gradient-to-b from-primary/5 to-white dark:from-primary/10 dark:to-ink">
        <div className="container-dn max-w-3xl">
          <ScrollReveal direction="up" distance={30} duration={0.8} delay={0.1}>
            <div className="text-sm text-primary font-medium mb-4 uppercase tracking-wider">
              Case Study
            </div>
            <h1 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-ink dark:text-white mb-6 tracking-tight leading-[1.1]">
              {caseStudyPublicSectorContent.hero.h1}
            </h1>
          </ScrollReveal>
          <ScrollReveal direction="up" distance={30} duration={0.8} delay={0.2}>
            <p className="text-lg sm:text-xl text-muted-foreground leading-relaxed">
              {caseStudyPublicSectorContent.hero.subhead}
            </p>
          </ScrollReveal>
        </div>
      </header>

      {/* Content */}
      <section className="py-20 sm:py-24 lg:py-28 bg-white dark:bg-ink">
        <div className="container-dn max-w-3xl">
          <StaggerReveal stagger={0.1} direction="up" distance={30} duration={0.6}>
            {caseStudyPublicSectorContent.sections.map((section, index) => (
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

          {/* TK Marker */}
          <ScrollReveal direction="up" distance={30} duration={0.8} delay={0.3}>
            <div className="mt-12 p-4 bg-muted/50 rounded-lg border border-border">
              <p className="text-sm text-muted-foreground italic">
                {caseStudyPublicSectorContent.tkMarker}
              </p>
            </div>
          </ScrollReveal>

          {/* Back to case studies link */}
          <ScrollReveal direction="up" distance={30} duration={0.8} delay={0.4}>
            <Link
              href="/resources/case-studies"
              className="inline-flex items-center gap-2 text-primary font-medium hover:text-primary-dark transition-colors mt-8"
            >
              ← Back to Case Studies
            </Link>
          </ScrollReveal>
        </div>
      </section>
    </article>
  );
}
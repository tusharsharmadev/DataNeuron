import type { Metadata } from "next";
import { platformDataCurationContent } from "@/content/platform-data-curation";
import { ScrollReveal, StaggerReveal } from "@/components/motion/ScrollReveal";
import Link from "next/link";

export const metadata: Metadata = {
  title: platformDataCurationContent.seo.title,
  description: platformDataCurationContent.seo.metaDescription,
};

export default function PlatformDataCurationPage() {
  return (
    <div className="flex flex-col">
      {/* Hero */}
      <section className="relative section-py-lg bg-gradient-to-b from-primary/5 to-white dark:from-primary/10 dark:to-ink">
        <div className="container-dn">
          <ScrollReveal direction="up" distance={30} duration={0.8} delay={0.1}>
            <h1 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-ink dark:text-white mb-6 tracking-tight max-w-4xl text-balance">
              {platformDataCurationContent.hero.h1}
            </h1>
          </ScrollReveal>
          <ScrollReveal direction="up" distance={30} duration={0.8} delay={0.2}>
            <p className="text-lg sm:text-xl text-muted-foreground max-w-3xl leading-relaxed text-pretty">
              {platformDataCurationContent.hero.subhead}
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* What it handles */}
      <section className="section-py-lg bg-white dark:bg-ink">
        <div className="container-dn">
          <ScrollReveal direction="up" distance={30} duration={0.8}>
            <h2 className="font-heading text-2xl sm:text-3xl md:text-4xl font-bold text-ink dark:text-white mb-12 tracking-tight">
              What it handles
            </h2>
          </ScrollReveal>
          <StaggerReveal stagger={0.06} direction="up" distance={20} duration={0.5}>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {platformDataCurationContent.features.map((feature, index) => (
                <article
                  key={index}
                  className="group card-base p-6 sm:p-7 card-hover-sm card-focus"
                  tabIndex={0}
                >
                  <h3 className="font-heading text-lg font-semibold text-ink dark:text-white mb-2 tracking-tight">
                    {feature.title}
                  </h3>
                  <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">{feature.description}</p>
                </article>
              ))}
            </div>
          </StaggerReveal>
        </div>
      </section>

      {/* The Masterlist */}
      <section className="section-py-lg bg-surface-2 dark:bg-surface-1">
        <div className="container-dn">
          <ScrollReveal direction="up" distance={30} duration={0.8}>
            <div className="max-w-3xl">
              <h2 className="font-heading text-2xl sm:text-3xl font-bold text-ink dark:text-white mb-4 tracking-tight">
                {platformDataCurationContent.masterlist.title}
              </h2>
              <p className="text-muted-foreground leading-relaxed text-lg text-pretty">
                {platformDataCurationContent.masterlist.description}
              </p>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Result */}
      <section className="section-py-lg bg-white dark:bg-ink">
        <div className="container-dn text-center">
          <ScrollReveal direction="up" distance={30} duration={0.8}>
            <div className="max-w-3xl mx-auto">
              <p className="text-lg sm:text-xl text-muted-foreground mb-8 leading-relaxed text-pretty">
                {platformDataCurationContent.result}
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Link
                  href="/sandbox"
                  className="inline-flex h-12 items-center justify-center rounded-md px-7 text-base font-medium transition-all duration-200 bg-primary text-primary-foreground shadow-sm hover:bg-primary-dark hover:shadow-xl hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                >
                  Try the Sandbox — 2 min setup
                </Link>
                <Link
                  href="/demo"
                  className="inline-flex h-12 items-center justify-center rounded-md px-7 text-base font-medium transition-all duration-200 border border-input bg-background hover:bg-accent hover:text-accent-foreground hover:border-transparent hover:shadow-sm hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                >
                  Book a Demo
                </Link>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
}
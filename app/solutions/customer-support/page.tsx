import type { Metadata } from "next";
import { solutionsCustomerSupportContent } from "@/content/solutions-customer-support-cx";
import { ScrollReveal, StaggerReveal } from "@/components/motion/ScrollReveal";
import Link from "next/link";

export const metadata: Metadata = {
  title: solutionsCustomerSupportContent.seo.title,
  description: solutionsCustomerSupportContent.seo.metaDescription,
};

export default function SolutionsCustomerSupportPage() {
  return (
    <div className="flex flex-col">
      {/* Hero */}
      <section className="relative section-py-lg bg-gradient-to-b from-primary/5 to-white dark:from-primary/10 dark:to-ink">
        <div className="container-dn">
          <ScrollReveal direction="up" distance={30} duration={0.8} delay={0.1}>
            <h1 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-ink dark:text-white mb-6 tracking-tight max-w-4xl text-balance">
              {solutionsCustomerSupportContent.hero.h1}
            </h1>
          </ScrollReveal>
          <ScrollReveal direction="up" distance={30} duration={0.8} delay={0.2}>
            <p className="text-lg sm:text-xl text-muted-foreground max-w-3xl leading-relaxed text-pretty">
              {solutionsCustomerSupportContent.hero.subhead}
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Features */}
      <section className="section-py-lg bg-white dark:bg-ink">
        <div className="container-dn">
          <ScrollReveal direction="up" distance={30} duration={0.8}>
            <h2 className="font-heading text-2xl sm:text-3xl md:text-4xl font-bold text-ink dark:text-white mb-12 tracking-tight">
              How it works
            </h2>
          </ScrollReveal>
          <StaggerReveal stagger={0.08} direction="up" distance={24} duration={0.55}>
            <div className="grid md:grid-cols-3 gap-8">
              {solutionsCustomerSupportContent.features.map((feature, index) => (
                <article
                  key={index}
                  className="group card-base p-7 sm:p-8 card-hover-sm card-focus"
                  tabIndex={0}
                >
                  <h3 className="font-heading text-lg sm:text-xl font-semibold text-ink dark:text-white mb-3 tracking-tight">
                    {feature.title}
                  </h3>
                  <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">{feature.description}</p>
                </article>
              ))}
            </div>
          </StaggerReveal>
        </div>
      </section>

      {/* Proof */}
      <section className="section-py-lg bg-surface-2 dark:bg-surface-1">
        <div className="container-dn">
          <ScrollReveal direction="up" distance={30} duration={0.8}>
            <div className="max-w-3xl">
              <h2 className="font-heading text-2xl sm:text-3xl font-bold text-ink dark:text-white mb-4 tracking-tight">
                {solutionsCustomerSupportContent.proof.title}
              </h2>
              <p className="text-muted-foreground leading-relaxed text-lg mb-6 text-pretty">
                {solutionsCustomerSupportContent.proof.description}
              </p>
              <Link
                href={solutionsCustomerSupportContent.proof.link}
                className="inline-flex items-center gap-2 text-primary font-medium hover:text-primary-dark transition-colors"
              >
                Read the full case study →
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* CTA */}
      <section className="section-py-lg bg-primary/5 dark:bg-primary/10 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-primary/10 via-transparent to-primary/10 dark:from-primary/20 dark:via-transparent dark:to-primary/20" aria-hidden="true" />
        <div className="container-dn text-center relative z-10">
          <ScrollReveal direction="up" distance={30} duration={0.8}>
            <h2 className="font-heading text-2xl sm:text-3xl md:text-4xl font-bold text-ink dark:text-white mb-4 tracking-tight">
              Cut escalations. Resolve faster.
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto mb-8 text-pretty">
              Deploy an LLM Router with structured RAG in your environment — see the Sandbox for a live walkthrough.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/sandbox"
                className="inline-flex h-12 items-center justify-center rounded-md px-7 text-base font-medium transition-all duration-200 bg-primary text-primary-foreground shadow-sm hover:bg-primary-dark hover:shadow-xl hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              >
                Try the Sandbox
              </Link>
              <Link
                href="/demo"
                className="inline-flex h-12 items-center justify-center rounded-md px-7 text-base font-medium transition-all duration-200 border border-input bg-background hover:bg-accent hover:text-accent-foreground hover:border-transparent hover:shadow-sm hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              >
                Book a Demo
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
}
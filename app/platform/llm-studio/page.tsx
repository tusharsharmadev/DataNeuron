import type { Metadata } from "next";
import { platformLLMStudioContent } from "@/content/platform-llm-studio";
import { ScrollReveal, StaggerReveal } from "@/components/motion/ScrollReveal";
import Link from "next/link";

export const metadata: Metadata = {
  title: platformLLMStudioContent.seo.title,
  description: platformLLMStudioContent.seo.metaDescription,
};

export default function PlatformLLMStudioPage() {
  return (
    <div className="flex flex-col">
      {/* Hero */}
      <section className="relative section-py-lg bg-gradient-to-b from-primary/5 to-white dark:from-primary/10 dark:to-ink">
        <div className="container-dn">
          <ScrollReveal direction="up" distance={30} duration={0.8} delay={0.1}>
            <h1 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-ink dark:text-white mb-6 tracking-tight max-w-4xl text-balance">
              {platformLLMStudioContent.hero.h1}
            </h1>
          </ScrollReveal>
          <ScrollReveal direction="up" distance={30} duration={0.8} delay={0.2}>
            <p className="text-lg sm:text-xl text-muted-foreground max-w-3xl leading-relaxed text-pretty">
              {platformLLMStudioContent.hero.subhead}
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Sub-sections */}
      <section className="section-py-lg bg-white dark:bg-ink">
        <div className="container-dn">
          <StaggerReveal stagger={0.08} direction="up" distance={24} duration={0.55}>
            <div className="grid md:grid-cols-3 gap-8">
              {platformLLMStudioContent.subSections.map((section, index) => (
                <article
                  key={index}
                  className="group card-base p-7 sm:p-8 card-hover-sm card-focus"
                  tabIndex={0}
                >
                  <Link href={section.link} className="block">
                    <h3 className="font-heading text-lg sm:text-xl font-semibold text-ink dark:text-white mb-3 group-hover:text-primary transition-colors tracking-tight">
                      {section.title}
                    </h3>
                    <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">{section.description}</p>
                  </Link>
                </article>
              ))}
            </div>
          </StaggerReveal>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-py-lg bg-primary/5 dark:bg-primary/10 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-primary/10 via-transparent to-primary/10 dark:from-primary/20 dark:via-transparent dark:to-primary/20" aria-hidden="true" />
        <div className="container-dn text-center relative z-10">
          <ScrollReveal direction="up" distance={30} duration={0.8}>
            <h2 className="font-heading text-2xl sm:text-3xl md:text-4xl font-bold text-ink dark:text-white mb-4 tracking-tight">
              Ready to start?
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto mb-8 text-pretty">
              Upload data, define a taxonomy, and run your first fine-tuning job in the same interface.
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
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
}
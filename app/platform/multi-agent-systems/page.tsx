import type { Metadata } from "next";
import { platformMultiAgentSystemsContent } from "@/content/platform-multi-agent-systems";
import { ScrollReveal, StaggerReveal } from "@/components/motion/ScrollReveal";
import Link from "next/link";

export const metadata: Metadata = {
  title: platformMultiAgentSystemsContent.seo.title,
  description: platformMultiAgentSystemsContent.seo.metaDescription,
};

export default function PlatformMultiAgentSystemsPage() {
  return (
    <div className="flex flex-col">
      {/* Hero */}
      <section className="relative py-20 sm:py-24 lg:py-28 bg-gradient-to-b from-primary/5 to-white dark:from-primary/10 dark:to-ink">
        <div className="container-dn">
          <ScrollReveal direction="up" distance={30} duration={0.8} delay={0.1}>
            <h1 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-ink dark:text-white mb-6 tracking-tight max-w-4xl">
              {platformMultiAgentSystemsContent.hero.h1}
            </h1>
          </ScrollReveal>
          <ScrollReveal direction="up" distance={30} duration={0.8} delay={0.2}>
            <p className="text-lg sm:text-xl text-muted-foreground max-w-3xl leading-relaxed">
              {platformMultiAgentSystemsContent.hero.subhead}
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Positioning */}
      <section className="py-20 sm:py-24 lg:py-28 bg-white dark:bg-ink">
        <div className="container-dn">
          <ScrollReveal direction="up" distance={30} duration={0.8}>
            <h2 className="font-heading text-2xl sm:text-3xl md:text-4xl font-bold text-ink dark:text-white mb-12">
              Choose the right architecture
            </h2>
          </ScrollReveal>
          <StaggerReveal stagger={0.1} direction="up" distance={30} duration={0.6}>
            <div className="grid md:grid-cols-3 gap-8">
              <article className="group p-7 sm:p-8 rounded-xl border border-border bg-background transition-all duration-300 hover:border-primary/20 hover:shadow-md hover:-translate-y-0.5 focus-within:ring-2 focus-within:ring-primary/20 focus-within:ring-offset-2" tabIndex={0}>
                <h3 className="font-heading text-lg sm:text-xl font-semibold text-ink dark:text-white mb-3">Fine-Tuning</h3>
                <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">{platformMultiAgentSystemsContent.positioning.fineTuning}</p>
              </article>
              <article className="group p-7 sm:p-8 rounded-xl border border-border bg-background transition-all duration-300 hover:border-primary/20 hover:shadow-md hover:-translate-y-0.5 focus-within:ring-2 focus-within:ring-primary/20 focus-within:ring-offset-2" tabIndex={0}>
                <h3 className="font-heading text-lg sm:text-xl font-semibold text-ink dark:text-white mb-3">Multi-Agent</h3>
                <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">{platformMultiAgentSystemsContent.positioning.multiAgent}</p>
              </article>
              <article className="group p-7 sm:p-8 rounded-xl border border-border bg-background transition-all duration-300 hover:border-primary/20 hover:shadow-md hover:-translate-y-0.5 focus-within:ring-2 focus-within:ring-primary/20 focus-within:ring-offset-2" tabIndex={0}>
                <h3 className="font-heading text-lg sm:text-xl font-semibold text-ink dark:text-white mb-3">When to choose which</h3>
                <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">{platformMultiAgentSystemsContent.positioning.whenToChoose}</p>
              </article>
            </div>
          </StaggerReveal>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 sm:py-24 bg-primary/5 dark:bg-primary/10">
        <div className="container-dn text-center">
          <ScrollReveal direction="up" distance={30} duration={0.8}>
            <h2 className="font-heading text-2xl sm:text-3xl md:text-4xl font-bold text-ink dark:text-white mb-4">
              Both paths, one platform
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto mb-8">
              Deploy a fine-tuned specialist or orchestrate a multi-agent workflow — DataNeuron handles the infrastructure.
            </p>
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
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
}
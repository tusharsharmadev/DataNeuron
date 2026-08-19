import type { Metadata } from "next";
import { homeContent } from "@/content/home";
import { Hero3D } from "@/components/three/Hero3D";
import { ScrollReveal, StaggerReveal } from "@/components/motion/ScrollReveal";

export const metadata: Metadata = {
  title: homeContent.seo.title,
  description: homeContent.seo.metaDescription,
};

export default function HomePage() {
  return (
    <div className="flex flex-col">
      {/* Hero with 3D background */}
      <section className="relative min-h-[90vh] flex items-center justify-center bg-gradient-to-b from-primary/5 via-white to-white dark:from-primary/10 dark:via-ink dark:to-ink overflow-hidden">
        {/* Subtle vignette overlay for text readability */}
        <div className="absolute inset-0 bg-gradient-to-t from-white/60 via-transparent to-transparent dark:from-ink/60 dark:via-transparent dark:to-transparent z-[1]" aria-hidden="true" />
        <Hero3D className="absolute inset-0 z-0" />
        <div className="container-dn text-center relative z-10 px-4 sm:px-6 lg:px-8">
          <ScrollReveal direction="up" distance={30} duration={0.8} delay={0.1}>
            <h1 className="font-heading text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-ink dark:text-white mb-6 tracking-tight leading-[1.1] max-w-5xl mx-auto text-balance">
              {homeContent.hero.h1}
            </h1>
          </ScrollReveal>
          <ScrollReveal direction="up" distance={30} duration={0.8} delay={0.2}>
            <p className="text-lg sm:text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto mb-12 leading-relaxed text-pretty">
              {homeContent.hero.subhead}
            </p>
          </ScrollReveal>
          <ScrollReveal direction="up" distance={30} duration={0.8} delay={0.3}>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              {homeContent.hero.ctas.map((cta, index) => (
                <a
                  key={index}
                  href={cta.href}
                  className={`inline-flex h-12 items-center justify-center rounded-md px-7 text-base font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 ${
                    index === 0
                      ? "bg-primary text-primary-foreground shadow-sm hover:bg-primary-dark hover:shadow-xl hover:-translate-y-0.5"
                      : "border border-input bg-background hover:bg-accent hover:text-accent-foreground hover:border-transparent hover:shadow-sm hover:-translate-y-0.5"
                  }`}
                >
                  {cta.label}
                </a>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Why DataNeuron */}
      <section className="section-py-lg bg-white dark:bg-ink">
        <div className="container-dn">
          <ScrollReveal direction="up" distance={30} duration={0.8}>
            <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold text-ink dark:text-white text-center mb-12 tracking-tight">
              {homeContent.whyDataNeuron.title}
            </h2>
          </ScrollReveal>
          <StaggerReveal stagger={0.08} direction="up" distance={24} duration={0.55}>
            <div className="grid md:grid-cols-3 gap-8">
              {homeContent.whyDataNeuron.pillars.map((pillar, index) => (
                <article
                  key={index}
                  className="group card-base p-7 sm:p-8 card-hover card-focus"
                  tabIndex={0}
                >
                  <h3 className="font-heading text-xl sm:text-2xl font-semibold text-ink dark:text-white mb-4 tracking-tight">
                    {pillar.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed mb-6">{pillar.description}</p>
                  {pillar.link && (
                    <a
                      href={pillar.link}
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:text-primary-dark transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 rounded-md px-2 py-1 -ml-2"
                    >
                      Learn more
                      <svg className="h-4 w-4 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                      </svg>
                    </a>
                  )}
                </article>
              ))}
            </div>
          </StaggerReveal>
        </div>
      </section>

      {/* Platform strip */}
      <section className="section-py-lg bg-surface-2 dark:bg-surface-1">
        <div className="container-dn">
          <ScrollReveal direction="up" distance={30} duration={0.8}>
            <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold text-ink dark:text-white text-center mb-12 tracking-tight">
              {homeContent.platformStrip.title}
            </h2>
          </ScrollReveal>
          <StaggerReveal stagger={0.06} direction="up" distance={20} duration={0.5}>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {homeContent.platformStrip.cards.map((card, index) => (
                <article
                  key={index}
                  className="group card-base p-6 sm:p-7 card-hover-sm card-focus"
                  tabIndex={0}
                >
                  <h3 className="font-heading text-lg sm:text-xl font-semibold text-ink dark:text-white mb-3 tracking-tight">
                    {card.title}
                  </h3>
                  <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">{card.description}</p>
                </article>
              ))}
            </div>
          </StaggerReveal>
        </div>
      </section>

      {/* Proof */}
      <section className="section-py-lg bg-white dark:bg-ink">
        <div className="container-dn">
          <ScrollReveal direction="up" distance={30} duration={0.8}>
            <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold text-ink dark:text-white text-center mb-12 tracking-tight">
              {homeContent.proof.title}
            </h2>
          </ScrollReveal>
          <StaggerReveal stagger={0.08} direction="up" distance={24} duration={0.55}>
            <div className="grid md:grid-cols-2 gap-8">
              {homeContent.proof.items.map((item, index) => (
                <article
                  key={index}
                  className="group relative card-base p-7 sm:p-8 card-hover card-focus overflow-hidden"
                  tabIndex={0}
                >
                  <div className="relative z-10">
                    <h3 className="font-heading text-xl sm:text-2xl font-semibold text-ink dark:text-white mb-4 tracking-tight">
                      {item.title}
                    </h3>
                    <p className="text-muted-foreground leading-relaxed text-base sm:text-lg">{item.description}</p>
                  </div>
                  {/* Subtle glow accent on hover */}
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" aria-hidden="true" />
                </article>
              ))}
            </div>
          </StaggerReveal>
        </div>
      </section>

      {/* Closing statement */}
      <section className="section-py-lg bg-primary/5 dark:bg-primary/10 relative overflow-hidden">
        {/* Subtle decorative accent */}
        <div className="absolute inset-0 bg-gradient-to-r from-primary/10 via-transparent to-primary/10 dark:from-primary/20 dark:via-transparent dark:to-primary/20" aria-hidden="true" />
        <div className="container-dn text-center relative z-10">
          <ScrollReveal direction="up" distance={30} duration={0.8}>
            <blockquote className="max-w-4xl mx-auto">
              <p className="font-heading text-2xl sm:text-3xl md:text-4xl font-medium text-ink dark:text-white mb-6 leading-relaxed text-balance">
                &ldquo;{homeContent.closing.quote}&rdquo;
              </p>
              <footer className="text-muted-foreground text-sm sm:text-base">
                <p>{homeContent.closing.tkMarker}</p>
              </footer>
            </blockquote>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
}
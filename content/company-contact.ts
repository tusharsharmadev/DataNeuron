/**
 * Company Contact page content — transcribed from project-context/website-content.md
 * Do not modify this file directly. Update the source markdown and regenerate.
 */

export interface SEOData {
  title: string;
  metaDescription: string;
  targetKeywordTheme: string;
}

export interface CompanyContactContent {
  seo: SEOData;
  hero: {
    h1: string;
    subhead: string;
  };
  ctas: Array<{
    label: string;
    href: string;
    variant: "primary" | "secondary";
    description: string;
  }>;
  contactInfo: {
    email: string;
    office: string;
  };
}

export const companyContactContent: CompanyContactContent = {
  seo: {
    title: "Contact DataNeuron",
    metaDescription: "Get in touch with the DataNeuron team. Book a demo, try the sandbox, or email us directly.",
    targetKeywordTheme: "contact DataNeuron",
  },
  hero: {
    h1: "Let's talk about your AI deployment.",
    subhead: "Whether you're evaluating platforms, have a specific use case, or just want to understand how DataNeuron fits your stack — we're happy to help.",
  },
  ctas: [
    {
      label: "Book a Demo",
      href: "/demo",
      variant: "primary",
      description: "30-minute technical walkthrough with an ML engineer. We'll look at your use case and show you exactly how DataNeuron fits.",
    },
    {
      label: "Try the Sandbox",
      href: "/sandbox",
      variant: "secondary",
      description: "Self-serve 2-minute setup. Upload data, define a taxonomy, run your first labeling job — no credit card, no sales call.",
    },
    {
      label: "Email Us",
      href: "mailto:hello@dataneuron.ai",
      variant: "secondary",
      description: "Prefer email? We typically respond within 24 hours.",
    },
  ],
  contactInfo: {
    email: "hello@dataneuron.ai",
    office: "San Francisco, CA",
  },
};
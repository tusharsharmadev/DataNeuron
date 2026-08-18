/**
 * Platform Fine-Tuning page content — transcribed verbatim from project-context/website-content.md
 * Do not modify this file directly. Update the source markdown and regenerate.
 */

export interface SEOData {
  title: string;
  metaDescription: string;
  targetKeywordTheme: string;
}

export interface PlatformFineTuningContent {
  seo: SEOData;
  hero: {
    h1: string;
    subhead: string;
  };
  features: Array<{
    title: string;
    description: string;
  }>;
  cta: {
    label: string;
    href: string;
  };
}

export const platformFineTuningContent: PlatformFineTuningContent = {
  seo: {
    title: "LLM Fine-Tuning for Enterprise — DataNeuron",
    metaDescription: "Fine-tuning that starts with better data, not more data. DataNeuron's DSEAL sampling builds strategically sampled fine-tuning sets that outperform random sampling.",
    targetKeywordTheme: "domain-specific LLM fine-tuning",
  },
  hero: {
    h1: "Fine-tuning that starts with better data, not more data.",
    subhead: "Fine-tuning lives or dies on the dataset you feed it. DataNeuron's DSEAL sampling builds a fine-tuning set that covers more of the meaningful variation in your data with fewer examples — which matters because a fine-tuned model trained on a strategically sampled set consistently outperforms one trained on a randomly sampled set of the same size.",
  },
  features: [
    {
      title: "No-Code Interface",
      description: "Configure fine-tuning runs without writing training scripts or managing infrastructure.",
    },
    {
      title: "Side-by-Side Comparison",
      description: "Compare model versions across metrics, checkpoints, and sample outputs in one view.",
    },
    {
      title: "Prediction API Deployment",
      description: "Deploy your chosen model through DataNeuron's prediction API with a single click.",
    },
  ],
  cta: {
    label: "Try the Sandbox — 2 min setup",
    href: "/sandbox",
  },
};
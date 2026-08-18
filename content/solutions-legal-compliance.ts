/**
 * Solutions Legal & Compliance page content — transcribed verbatim from project-context/website-content.md
 * Do not modify this file directly. Update the source markdown and regenerate.
 */

export interface SEOData {
  title: string;
  metaDescription: string;
  targetKeywordTheme: string;
}

export interface SolutionsLegalComplianceContent {
  seo: SEOData;
  hero: {
    h1: string;
    subhead: string;
  };
  features: Array<{
    title: string;
    description: string;
  }>;
  tkMarker: string;
}

export const solutionsLegalComplianceContent: SolutionsLegalComplianceContent = {
  seo: {
    title: "AI Contract Review & Legal Document Classification — DataNeuron",
    metaDescription: "DataNeuron's classification models benchmarked on CUAD legal dataset, outperforming BERT and RoBERTa baselines without domain-specific pre-training.",
    targetKeywordTheme: "AI contract review, legal document classification",
  },
  hero: {
    h1: "Built for the workflows where getting it wrong is expensive.",
    subhead: "Contract review and compliance work share a pattern: high stakes, dense documents, and a need for traceable answers rather than confident-sounding guesses. DataNeuron's classification models were benchmarked against the CUAD legal contract dataset, where DataNeuron's Stage 1 models outperformed pre-trained baselines including BERT and RoBERTa without any domain-specific pre-training.",
  },
  features: [
    {
      title: "Benchmark-Grade Classification",
      description: "DataNeuron's Stage 1 models outperform BERT and RoBERTa on CUAD legal contract dataset without domain-specific pre-training.",
    },
    {
      title: "Contextual Search for Legal Work",
      description: "Toolbook's Contextual Search provides bounded, defensible answers scoped to a specific document set, with a validator step before anything reaches a person.",
    },
    {
      title: "Traceable Retrieval",
      description: "Every answer traces back to a source clause — not an unsourced generated answer — enabling audit trails required in legal and compliance workflows.",
    },
  ],
  tkMarker: "[TK: replace with a real legal/compliance customer case study when one exists]",
};
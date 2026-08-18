/**
 * Platform Data Curation page content — transcribed verbatim from project-context/website-content.md
 * Do not modify this file directly. Update the source markdown and regenerate.
 */

export interface SEOData {
  title: string;
  metaDescription: string;
  targetKeywordTheme: string;
}

export interface PlatformDataCurationContent {
  seo: SEOData;
  hero: {
    h1: string;
    subhead: string;
  };
  features: Array<{
    title: string;
    description: string;
  }>;
  masterlist: {
    title: string;
    description: string;
  };
  result: string;
}

export const platformDataCurationContent: PlatformDataCurationContent = {
  seo: {
    title: "Automated Data Labeling & Text Classification — DataNeuron",
    metaDescription: "DataNeuron flips the annotation workflow: models do the first pass, DSEAL picks the 5–10% worth human review. Handles multiclass, multilabel, NER, summarization, translation.",
    targetKeywordTheme: "automated data labeling, multiclass text classification",
  },
  hero: {
    h1: "Data labeling that validates itself.",
    subhead: "Most annotation tools ask a human to label everything and hope for consistency. DataNeuron flips that: an ensemble of unsupervised and semi-supervised models does the first pass, and DataNeuron's DSEAL approach picks the specific paragraphs most worth a human's attention — not a random sample.",
  },
  features: [
    {
      title: "Multiclass & Multilabel Classification",
      description: "Assign one or multiple labels per document with confidence scoring.",
    },
    {
      title: "Named Entity Recognition",
      description: "Extract entities — people, organizations, products, dates — from unstructured text.",
    },
    {
      title: "Summarization",
      description: "Generate structured summaries of long-form documents at scale.",
    },
    {
      title: "Translation",
      description: "Label and validate multilingual datasets with cross-lingual consistency checks.",
    },
  ],
  masterlist: {
    title: "The Masterlist",
    description: "Instead of writing labeling functions (the standard weak-supervision approach), you define a Masterlist — a taxonomy that allows class overlap. DataNeuron analyzes it and flags where classification is likely to struggle before you've labeled a single paragraph.",
  },
  result: "Roughly a 90% reduction in paragraphs a human has to validate, compared to fully manual human-in-the-loop labeling, at comparable accuracy.",
};
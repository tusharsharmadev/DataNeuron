/**
 * Solutions Financial Services & Insurance page content — transcribed verbatim from project-context/website-content.md
 * Do not modify this file directly. Update the source markdown and regenerate.
 */

export interface SEOData {
  title: string;
  metaDescription: string;
  targetKeywordTheme: string;
}

export interface SolutionsFinancialServicesContent {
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

export const solutionsFinancialServicesContent: SolutionsFinancialServicesContent = {
  seo: {
    title: "AI for Financial Services Compliance & Insurance Claims — DataNeuron",
    metaDescription: "Classification + structured RAG for claims processing and compliance review. Automated first-pass classification with human review only on 5-10% flagged as uncertain.",
    targetKeywordTheme: "AI for financial services compliance, insurance claims automation",
  },
  hero: {
    h1: "Built for the workflows where getting it wrong is expensive.",
    subhead: "Financial and insurance workflows tend to combine two needs at once: classifying unstructured input (claims, applications, correspondence) and answering questions against policy or regulatory documents with an audit trail. DataNeuron's classification flow and structured RAG toolset are built for that combination.",
  },
  features: [
    {
      title: "Structured RAG with Audit Trail",
      description: "Every answer traces back to a versioned source document — critical for claims processing and compliance review where traceability matters more than raw model capability.",
    },
    {
      title: "Automated Classification with Human-in-the-Loop",
      description: "DataNeuron's validation approach means a human only reviews the roughly 5–10% the system flags as genuinely uncertain, not the whole queue.",
    },
    {
      title: "Unstructured Input Handling",
      description: "Classifies claims correspondence, applications, and scanned forms — sorting and tagging the first pass so downstream workflows stay fast.",
    },
  ],
  tkMarker: "[TK: replace with a real financial services customer case study when one exists]",
};
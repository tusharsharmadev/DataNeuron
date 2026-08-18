/**
 * Blog Post: Financial Services AI page content — transcribed verbatim from project-context/website-content.md
 * Do not modify this file directly. Update the source markdown and regenerate.
 */

export interface SEOData {
  title: string;
  metaDescription: string;
  targetKeywordTheme: string;
}

export interface BlogPostFinancialServicesContent {
  seo: SEOData;
  hero: {
    h1: string;
    subhead: string;
  };
  sections: Array<{
    title: string;
    description: string;
  }>;
}

export const blogPostFinancialServicesContent: BlogPostFinancialServicesContent = {
  seo: {
    title: "The Boring Reason Financial Services AI Projects Stall",
    metaDescription: "It's usually not the model — it's that nobody trusts the answer because nobody can trace where it came from. Structured RAG with audit trail solves this.",
    targetKeywordTheme: "AI for financial services compliance, insurance claims automation",
  },
  hero: {
    h1: "The Boring Reason Financial Services AI Projects Stall",
    subhead: "Ask why a financial services AI project stalled and the answer is rarely 'the model wasn't good enough.' It's usually that nobody trusts the answer, because nobody can trace where it came from.",
  },
  sections: [
    {
      title: "A Retrieval Problem",
      description: "That's a retrieval problem, not a model problem. Structured RAG scoped to a specific, versioned set of policy or regulatory documents means every answer traces back to a source you can point to — which matters more in claims processing or compliance review than raw model capability does.",
    },
    {
      title: "Unstructured Input",
      description: "The other half of the problem is unstructured input: claims correspondence, applications, scanned forms. Classification handles the first pass — sorting and tagging — and DataNeuron's validation approach means a human only reviews the roughly 5–10% the system flags as genuinely uncertain, not the whole queue.",
    },
    {
      title: "The Stalled Projects",
      description: "Neither piece is exotic. The projects that stall are usually the ones that skipped the traceability question and went straight to 'can the model do it.'",
    },
  ],
};
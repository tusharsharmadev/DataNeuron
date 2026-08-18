/**
 * Solutions Public Sector page content — transcribed verbatim from project-context/website-content.md
 * Do not modify this file directly. Update the source markdown and regenerate.
 */

export interface SEOData {
  title: string;
  metaDescription: string;
  targetKeywordTheme: string;
}

export interface SolutionsPublicSectorContent {
  seo: SEOData;
  hero: {
    h1: string;
    subhead: string;
  };
  features: Array<{
    title: string;
    description: string;
  }>;
  proof: {
    title: string;
    description: string;
    link: string;
  };
}

export const solutionsPublicSectorContent: SolutionsPublicSectorContent = {
  seo: {
    title: "Government RAG Deployment — DataNeuron",
    metaDescription: "Structured RAG across 50+ live policy documents with zero retraining. New regulations indexed and queryable immediately with full traceability.",
    targetKeywordTheme: "government RAG deployment, policy search AI",
  },
  hero: {
    h1: "Built for the workflows where getting it wrong is expensive.",
    subhead: "Structured RAG across policy documents means new regulations or procedures don't require retraining a model — you index the new policy and it's queryable immediately, with full traceability back to the source document.",
  },
  features: [
    {
      title: "Zero-Retraining Policy Updates",
      description: "New regulations or procedures don't require retraining — index the new policy and it's queryable immediately with full traceability to the source document.",
    },
    {
      title: "Traceable Answers",
      description: "Every answer traces back to a specific source document, enabling auditability and compliance in regulated environments.",
    },
    {
      title: "Scalable Policy Corpus",
      description: "Layer structured RAG across 50+ live policies — new policies added without any retraining cycle.",
    },
  ],
  proof: {
    title: "In practice",
    description: "A public sector client layered RAG across 50+ live policies with zero retraining. Full story in Case Studies below.",
    link: "/resources/case-studies/public-sector-policy-rag",
  },
};
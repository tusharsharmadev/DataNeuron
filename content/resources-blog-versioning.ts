/**
 * Blog Post: Versioning Backbone page content — transcribed from project-context/website-content.md
 * Do not modify this file directly. Update the source markdown and regenerate.
 */

export interface SEOData {
  title: string;
  metaDescription: string;
  targetKeywordTheme: string;
}

export interface BlogPostVersioningContent {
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

export const blogPostVersioningContent: BlogPostVersioningContent = {
  seo: {
    title: "The Versioning Backbone of Reliable LLM Deployment",
    metaDescription: "Why data and model versioning is the infrastructure problem nobody talks about until it breaks.",
    targetKeywordTheme: "LLM model versioning, ML experiment tracking",
  },
  hero: {
    h1: "The Versioning Backbone of Reliable LLM Deployment",
    subhead: "Why data and model versioning is the infrastructure problem nobody talks about until it breaks.",
  },
  sections: [
    {
      title: "The Silent Failure Mode",
      description: "A fine-tuning run degrades quality. A bad embedding model corrupts the vector database. A dataset update breaks the retrieval pipeline. The model still runs — it just gives wrong answers.",
    },
    {
      title: "NetApp Snapshot + FlexClone",
      description: "DataNeuron builds on NetApp's infrastructure: every VectorDB volume is snapshot-versioned. FlexClone lets you fork experiments without duplicating data. A failed experiment is a five-minute revert, not a week of reprocessing.",
    },
    {
      title: "End-to-End Versioning",
      description: "Not just model weights — the dataset, the taxonomy, the embedding model, the chunking strategy, the VectorDB state. All versioned together so a rollback restores the entire pipeline.",
    },
    {
      title: "The Culture Shift",
      description: "When rollback is cheap, experimentation is free. Teams try more configurations. They ship faster. The infrastructure that enables this isn't visible in the UI — it's the backbone that makes reliable deployment possible.",
    },
  ],
};
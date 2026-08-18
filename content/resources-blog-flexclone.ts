/**
 * Blog Post: NetApp FlexClone page content — transcribed verbatim from project-context/website-content.md
 * Do not modify this file directly. Update the source markdown and regenerate.
 */

export interface SEOData {
  title: string;
  metaDescription: string;
  targetKeywordTheme: string;
}

export interface BlogPostFlexCloneContent {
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

export const blogPostFlexCloneContent: BlogPostFlexCloneContent = {
  seo: {
    title: "What NetApp FlexClone Actually Buys You in an LLM Pipeline",
    metaDescription: "Instead of copying your entire dataset every time you want to test a different chunking strategy, you clone the volume. The kind of thing you don't care about until the week you really do.",
    targetKeywordTheme: "NetApp FlexClone LLM, vector database experimentation",
  },
  hero: {
    h1: "What NetApp FlexClone Actually Buys You in an LLM Pipeline",
    subhead: "Most teams don't think about their vector database until it breaks. Then they think about it a lot.",
  },
  sections: [
    {
      title: "The Practical Version",
      description: "Here's the practical version of what NetApp FlexClone changes: instead of copying your entire dataset every time you want to test a different chunking strategy or embedding model, you clone the volume. The clone shares the underlying data until you actually change something, at which point only the difference gets written. You get a full working copy to experiment on without paying for storage twice or waiting for a multi-hour copy job.",
    },
    {
      title: "Real Undo Button",
      description: "Combine that with Snapshot-based versioning and you get something most labeling platforms don't offer: a real undo button. Ran a fine-tuning pass that degraded output quality? Revert the VectorDB volume to the last snapshot instead of re-processing source data from scratch.",
    },
    {
      title: "The Bottom Line",
      description: "It's not a flashy feature. It's the kind of thing you don't care about until the week you really do.",
    },
  ],
};
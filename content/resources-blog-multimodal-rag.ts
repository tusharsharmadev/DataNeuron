/**
 * Blog Post: Multimodal RAG page content — transcribed from project-context/website-content.md
 * Do not modify this file directly. Update the source markdown and regenerate.
 */

export interface SEOData {
  title: string;
  metaDescription: string;
  targetKeywordTheme: string;
}

export interface BlogPostMultimodalRAGContent {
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

export const blogPostMultimodalRAGContent: BlogPostMultimodalRAGContent = {
  seo: {
    title: "Multimodal RAG: Beyond Text",
    metaDescription: "How to handle images, tables, and structured data in retrieval-augmented generation pipelines.",
    targetKeywordTheme: "multimodal RAG, document understanding",
  },
  hero: {
    h1: "Multimodal RAG: Beyond Text",
    subhead: "Text is only part of the story. Real documents have tables, charts, diagrams, and images — and your RAG pipeline needs to handle all of it.",
  },
  sections: [
    {
      title: "The Missing Piece",
      description: "Standard RAG treats everything as text chunks. But financial statements live in tables, technical specs in diagrams, and product info in images. Ignoring these means losing the highest-value content.",
    },
    {
      title: "Multimodal Embeddings",
      description: "Use vision-language models to embed images, tables, and charts alongside text. A single vector space where a diagram of a neural architecture sits next to its textual description.",
    },
    {
      title: "Structured Extraction",
      description: "Don't just embed — extract. Parse tables into structured data. OCR diagrams. Feed both the raw visual and the extracted structure to the retriever.",
    },
    {
      title: "Retrieval Strategy",
      description: "Query across modalities: 'show me the revenue chart from Q3' retrieves the image. 'What was Q3 revenue?' retrieves the table cell. Both point to the same source.",
    },
  ],
};
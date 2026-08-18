/**
 * Blog Post: RAG vs Fine-Tuning vs Multi-Agent page content — transcribed verbatim from project-context/website-content.md
 * Do not modify this file directly. Update the source markdown and regenerate.
 */

export interface SEOData {
  title: string;
  metaDescription: string;
  targetKeywordTheme: string;
}

export interface BlogPostRAGContent {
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

export const blogPostRAGContent: BlogPostRAGContent = {
  seo: {
    title: "RAG vs. Fine-Tuning vs. Multi-Agent — How to Actually Choose",
    metaDescription: "The honest answer is that it's rarely one of them. Most production systems end up using two of the three. Technical essay on when to use each approach.",
    targetKeywordTheme: "RAG vs fine-tuning, when to use multi-agent AI",
  },
  hero: {
    h1: "RAG vs. Fine-Tuning vs. Multi-Agent — How to Actually Choose",
    subhead: "I get asked some version of 'which one do I need' more than almost anything else, and the honest answer is that it's rarely one of them.",
  },
  sections: [
    {
      title: "Fine-Tuning",
      description: "Fine-tuning makes sense when the task is narrow and won't change much — a support bot that needs to sound on-brand every time, a classifier for a taxonomy that's stable. It takes upfront investment: preparing data, training, validating. Worth it when you're not going to redo that work next month.",
    },
    {
      title: "RAG",
      description: "RAG makes sense when the answer depends on information that changes — policies, product catalogs, anything with a source of truth outside the model's weights. You're not teaching the model new behavior, you're giving it something to look up.",
    },
    {
      title: "Multi-Agent Systems",
      description: "Multi-agent systems earn their complexity when a task has multiple steps that depend on each other: a planner breaking down what needs to happen, a retriever pulling the right information, a validator checking the output before it ships. If your workflow is one question, one answer, you don't need three agents talking to each other.",
    },
    {
      title: "The Mix",
      description: "Most production systems end up using two of the three, not one. A support pipeline might fine-tune for tone and use RAG for facts. A compliance workflow might use RAG for retrieval and a validator agent to catch inconsistencies before a human sees the output.",
    },
  ],
};
/**
 * Platform Toolbook page content — transcribed verbatim from project-context/website-content.md
 * Do not modify this file directly. Update the source markdown and regenerate.
 */

export interface SEOData {
  title: string;
  metaDescription: string;
  targetKeywordTheme: string;
}

export interface PlatformToolbookContent {
  seo: SEOData;
  hero: {
    h1: string;
    subhead: string;
  };
  tools: Array<{
    title: string;
    description: string;
  }>;
}

export const platformToolbookContent: PlatformToolbookContent = {
  seo: {
    title: "Agent Tools & Orchestration — DataNeuron Toolbook",
    metaDescription: "DataNeuron Toolbook: pre-built agent tools for structured RAG, contextual search, and classifiers. Build custom tools without hand-coding orchestration logic.",
    targetKeywordTheme: "AI agent orchestration, RAG tools for agents",
  },
  hero: {
    h1: "Agents decide. Tools execute. Toolbook is where the tools live.",
    subhead: "An agent without tools can reason but can't act. Toolbook is DataNeuron's library of pre-built, production-ready tools an agent can call.",
  },
  tools: [
    {
      title: "Structured RAG",
      description: "Document indexing plus structured memory, pulling from regulatory documents, manuals, or knowledge bases in real time.",
    },
    {
      title: "Contextual Search",
      description: "Bounded-knowledge-base search for domain-specific work: legal, support, biomedical.",
    },
    {
      title: "Multiclass/Multilabel Classifiers",
      description: "Tag or route inputs — like sorting support tickets by urgency or classifying compliance documents.",
    },
    {
      title: "Custom Tools",
      description: "Build your own tools instead of hand-coding orchestration logic — extend agents with domain-specific capabilities.",
    },
  ],
};
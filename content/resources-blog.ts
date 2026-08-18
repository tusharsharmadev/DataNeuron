/**
 * Resources Blog index page content — transcribed verbatim from project-context/website-content.md
 * Do not modify this file directly. Update the source markdown and regenerate.
 */

export interface SEOData {
  title: string;
  metaDescription: string;
  targetKeywordTheme: string;
}

export interface BlogPost {
  slug: string;
  title: string;
  description: string;
  seoTarget: string;
}

export interface ResourcesBlogContent {
  seo: SEOData;
  posts: BlogPost[];
}

export const resourcesBlogContent: ResourcesBlogContent = {
  seo: {
    title: "Blog — DataNeuron",
    metaDescription: "Technical essays on RAG vs fine-tuning, NetApp FlexClone for LLMs, contract review classification, financial services AI compliance, and more.",
    targetKeywordTheme: "AI engineering blog, LLM deployment guides",
  },
  posts: [
    {
      slug: "rag-vs-fine-tuning-vs-multi-agent",
      title: "RAG vs. Fine-Tuning vs. Multi-Agent — How to Actually Choose",
      description: "The honest answer is that it's rarely one of them. Most production systems end up using two of the three.",
      seoTarget: "RAG vs fine-tuning, when to use multi-agent AI",
    },
    {
      slug: "netapp-flexclone-llm-pipeline",
      title: "What NetApp FlexClone Actually Buys You in an LLM Pipeline",
      description: "Instead of copying your entire dataset every time you want to test a different chunking strategy, you clone the volume. The kind of thing you don't care about until the week you really do.",
      seoTarget: "NetApp FlexClone LLM, vector database experimentation",
    },
    {
      slug: "ai-contract-review-classification",
      title: "Why Contract Review Is a Better Classification Problem Than You'd Expect",
      description: "DataNeuron's Stage 1 models outperformed BERT and RoBERTa on CUAD legal dataset without domain-specific pre-training. You need the right labeling approach, not a legal-trained model.",
      seoTarget: "AI contract review, legal document classification",
    },
    {
      slug: "financial-services-ai-compliance",
      title: "The Boring Reason Financial Services AI Projects Stall",
      description: "It's usually not the model — it's that nobody trusts the answer because nobody can trace where it came from. Structured RAG with audit trail solves this.",
      seoTarget: "AI for financial services compliance, insurance claims automation",
    },
    {
      slug: "multimodal-rag-beyond-text",
      title: "Multimodal RAG: Beyond Text",
      description: "How to handle images, tables, and structured data in retrieval-augmented generation pipelines.",
      seoTarget: "multimodal RAG, document understanding",
    },
    {
      slug: "mcp-agent-orchestration",
      title: "MCP and the Future of Agent Orchestration",
      description: "Model Context Protocol as the connective tissue between agents, tools, and data sources.",
      seoTarget: "MCP agent orchestration, model context protocol",
    },
    {
      slug: "model-distillation-cost-savings",
      title: "Model Distillation: Cost Savings Without the Quality Drop",
      description: "When and how to distill large models for production deployment without losing the capability that mattered.",
      seoTarget: "model distillation, LLM cost optimization",
    },
    {
      slug: "versioning-backbone-llm-deployment",
      title: "The Versioning Backbone of Reliable LLM Deployment",
      description: "Why data and model versioning is the infrastructure problem nobody talks about until it breaks.",
      seoTarget: "LLM model versioning, ML experiment tracking",
    },
  ],
};
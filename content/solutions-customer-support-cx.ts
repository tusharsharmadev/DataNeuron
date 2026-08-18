/**
 * Solutions Customer Support & CX page content — transcribed verbatim from project-context/website-content.md
 * Do not modify this file directly. Update the source markdown and regenerate.
 */

export interface SEOData {
  title: string;
  metaDescription: string;
  targetKeywordTheme: string;
}

export interface SolutionsCustomerSupportContent {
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

export const solutionsCustomerSupportContent: SolutionsCustomerSupportContent = {
  seo: {
    title: "LLM Customer Support Automation — DataNeuron",
    metaDescription: "Route support tickets through LLM Router combining SQL-backed answers and semantic policy search. DataNeuron cuts escalations and resolves 70% of tickets instantly.",
    targetKeywordTheme: "LLM customer support automation, AI ticket routing",
  },
  hero: {
    h1: "Built for the workflows where getting it wrong is expensive.",
    subhead: "Route support tickets through classification and structured RAG instead of a single monolithic chatbot. DataNeuron's LLM Router combines SQL-backed answers for product specs with semantic search across policy documents, escalating to a human only when confidence is low.",
  },
  features: [
    {
      title: "LLM Router with Confidence Scoring",
      description: "Combines SQL-backed answers for structured queries (product specs, order status) with semantic search across policy documents — escalates only when confidence is low.",
    },
    {
      title: "Structured RAG for Policy Documents",
      description: "Return windows, warranty terms, shipping rules — matched against a vector database of company manuals with grounded responses.",
    },
    {
      title: "Hybrid Fallback Design",
      description: "When classification confidence is low, the system routes to a human agent or a hybrid LLM fallback instead of guessing. Built-in evaluation metrics track performance before and after each tuning pass.",
    },
  ],
  proof: {
    title: "In practice",
    description: "A D2C retailer resolved roughly 70% of tickets instantly this way, deployed in under two weeks. Full story in Case Studies below.",
    link: "/resources/case-studies/d2c-retailer-support-automation",
  },
};
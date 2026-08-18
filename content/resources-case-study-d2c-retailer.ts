/**
 * Case Study: D2C Retailer page content — transcribed verbatim from project-context/website-content.md
 * Do not modify this file directly. Update the source markdown and regenerate.
 */

export interface SEOData {
  title: string;
  metaDescription: string;
  targetKeywordTheme: string;
}

export interface CaseStudyD2CRetailerContent {
  seo: SEOData;
  hero: {
    h1: string;
    subhead: string;
  };
  sections: Array<{
    title: string;
    description: string;
  }>;
  tkMarker: string;
}

export const caseStudyD2CRetailerContent: CaseStudyD2CRetailerContent = {
  seo: {
    title: "Case Study: Automating Support Routing for a D2C Retailer",
    metaDescription: "A home-and-sleep retailer resolved ~70% of support tickets instantly with LLM routing combining SQL-backed answers and semantic policy search.",
    targetKeywordTheme: "LLM customer support automation case study",
  },
  hero: {
    h1: "D2C Retailer Cuts Support Escalations with LLM Routing",
    subhead: "A home-and-sleep D2C retailer — selling across Indian and international markets, and also active in furniture retail — needed to cut response time on customer support without losing accuracy on product-specific questions.",
  },
  sections: [
    {
      title: "The Setup",
      description: "DataNeuron built two pipelines through LLM Studio. One handled structured queries (product specs, order status) with SQL-backed answers. The other ran semantic search across policy documents — return windows, warranty terms, shipping rules — matched against a vector database of company manuals and policies, with matched content passed to a custom LLM for a grounded response.",
    },
    {
      title: "Fallback Design",
      description: "When classification confidence was low, the system routed to a human agent or a hybrid LLM fallback instead of guessing. Built-in evaluation metrics tracked performance before and after each tuning pass.",
    },
    {
      title: "Result",
      description: "The combined router resolved roughly 70% of tickets instantly, cutting escalations and improving CSAT — deployed in under two weeks.",
    },
  ],
  tkMarker: "[TK: company name, logo, and named metrics pending customer permission]",
};
/**
 * Resources Case Studies index page content — transcribed verbatim from project-context/website-content.md
 * Do not modify this file directly. Update the source markdown and regenerate.
 */

export interface SEOData {
  title: string;
  metaDescription: string;
  targetKeywordTheme: string;
}

export interface CaseStudy {
  slug: string;
  title: string;
  description: string;
  seoTarget: string;
}

export interface ResourcesCaseStudiesContent {
  seo: SEOData;
  caseStudies: CaseStudy[];
}

export const resourcesCaseStudiesContent: ResourcesCaseStudiesContent = {
  seo: {
    title: "Case Studies — DataNeuron",
    metaDescription: "Real deployments: D2C retailer cut support escalations with LLM routing; public sector agency scaled policy-grounded RAG without retraining.",
    targetKeywordTheme: "AI case studies, LLM deployment examples",
  },
  caseStudies: [
    {
      slug: "d2c-retailer-support-automation",
      title: "D2C Retailer Cuts Support Escalations with LLM Routing",
      description: "A home-and-sleep retailer resolved ~70% of tickets instantly through SQL-backed product answers and semantic policy search — deployed in under two weeks.",
      seoTarget: "LLM customer support automation case study",
    },
    {
      slug: "public-sector-policy-rag",
      title: "Public Sector Agency Scales Policy-Grounded RAG Without Retraining",
      description: "A public sector client layered structured RAG across 50+ live policies, with new policies added without any retraining cycle.",
      seoTarget: "government RAG deployment case study",
    },
  ],
};
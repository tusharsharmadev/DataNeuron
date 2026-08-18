import { MetadataRoute } from "next";

const routes = [
  "",
  "/platform/llm-studio",
  "/platform/data-curation",
  "/platform/fine-tuning",
  "/platform/model-management",
  "/platform/toolbook",
  "/platform/multi-agent-systems",
  "/partners/netapp",
  "/solutions/customer-support-cx",
  "/solutions/public-sector",
  "/solutions/legal-compliance",
  "/solutions/financial-services-insurance",
  "/resources/blog",
  "/resources/blog/rag-vs-fine-tuning-vs-multi-agent",
  "/resources/blog/netapp-flexclone-llm-pipeline",
  "/resources/blog/ai-contract-review-classification",
  "/resources/blog/financial-services-ai-compliance",
  "/resources/blog/multimodal-rag-beyond-text",
  "/resources/blog/mcp-agent-orchestration",
  "/resources/blog/model-distillation-cost-savings",
  "/resources/blog/versioning-backbone-llm-deployment",
  "/resources/case-studies/d2c-retailer-support-automation",
  "/resources/case-studies/public-sector-policy-rag",
  "/company/about",
  "/company/contact",
  "/sandbox",
  "/demo",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://dataneuron.ai";
  const lastModified = new Date();

  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified,
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : 0.8,
  }));
}
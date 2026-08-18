/**
 * Platform LLM Studio page content — transcribed verbatim from project-context/website-content.md
 * Do not modify this file directly. Update the source markdown and regenerate.
 */

export interface SEOData {
  title: string;
  metaDescription: string;
  targetKeywordTheme: string;
}

export interface PlatformLLMStudioContent {
  seo: SEOData;
  hero: {
    h1: string;
    subhead: string;
  };
  subSections: Array<{
    title: string;
    description: string;
    link: string;
  }>;
}

export const platformLLMStudioContent: PlatformLLMStudioContent = {
  seo: {
    title: "LLM Studio — DataNeuron",
    metaDescription: "One workspace from raw data to deployed model. DataNeuron LLM Studio ties together data curation, fine-tuning, and model management.",
    targetKeywordTheme: "LLM customization platform",
  },
  hero: {
    h1: "LLM Studio: one workspace from raw data to deployed model.",
    subhead: "LLM Studio ties together data curation, fine-tuning, and model management so a team doesn't hop between a labeling tool, a training script, and a deployment dashboard. Upload data, define a taxonomy, validate the 5–10% DataNeuron flags for review, then fine-tune and deploy — same interface throughout.",
  },
  subSections: [
    {
      title: "Data Curation",
      description: "Automated multiclass, multilabel, NER, summarization, and translation labeling.",
      link: "/platform/data-curation",
    },
    {
      title: "Fine-Tuning",
      description: "Domain-specific LLM tuning with strategic data sampling, not random sampling.",
      link: "/platform/fine-tuning",
    },
    {
      title: "Model Management",
      description: "Train, compare, deploy, and version models from one console.",
      link: "/platform/model-management",
    },
  ],
};
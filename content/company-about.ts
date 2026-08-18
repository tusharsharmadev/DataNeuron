/**
 * Company About page content — transcribed from project-context/website-content.md
 * Do not modify this file directly. Update the source markdown and regenerate.
 */

export interface SEOData {
  title: string;
  metaDescription: string;
  targetKeywordTheme: string;
}

export interface CompanyAboutContent {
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

export const companyAboutContent: CompanyAboutContent = {
  seo: {
    title: "About DataNeuron",
    metaDescription: "The story behind DataNeuron — founded by ML engineers who built the platform they needed when deploying LLMs at scale.",
    targetKeywordTheme: "DataNeuron company, about DataNeuron",
  },
  hero: {
    h1: "We built the platform we needed when deploying LLMs at scale.",
    subhead: "DataNeuron started from a simple observation: every team deploying LLMs in production was solving the same infrastructure problems over and over. Data curation pipelines. Fine-tuning experiments. Model versioning. Agent orchestration. Each one a custom build. Each one fragile.",
  },
  sections: [
    {
      title: "The Origin",
      description: "Our founders led ML at companies where 'deploying a model' meant months of infrastructure work before the first real user saw it. The pattern was always the same: stitch together a labeling tool, write training scripts, build a deployment pipeline, figure out versioning, add monitoring — then do it all again for the next model.",
    },
    {
      title: "The Insight",
      description: "The hard part of AI isn't the model. It's the data infrastructure underneath — the versioning that lets you roll back a bad fine-tune, the sampling that means you validate 5% not 100%, the tooling that lets agents act instead of just chat. That's the layer DataNeuron owns.",
    },
    {
      title: "The NetApp Partnership",
      description: "We partnered with NetApp because they solve the storage side of this problem natively. Snapshot for versioning. FlexClone for experimentation. ONTAP for hybrid availability. It's not a marketing partnership — it's the infrastructure our platform runs on.",
    },
    {
      title: "What's Next",
      description: "We're building toward a world where any ML engineer can go from raw private data to a deployed, monitored, versioned AI system in hours — not months. No infrastructure code. No vendor sprawl. Just the platform.",
    },
  ],
};
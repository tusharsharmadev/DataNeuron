/**
 * Platform Model Management page content — transcribed verbatim from project-context/website-content.md
 * Do not modify this file directly. Update the source markdown and regenerate.
 */

export interface SEOData {
  title: string;
  metaDescription: string;
  targetKeywordTheme: string;
}

export interface PlatformModelManagementContent {
  seo: SEOData;
  hero: {
    h1: string;
    subhead: string;
  };
  features: Array<{
    title: string;
    description: string;
  }>;
}

export const platformModelManagementContent: PlatformModelManagementContent = {
  seo: {
    title: "Model Training, Versioning & Deployment — DataNeuron",
    metaDescription: "Train, compare, and roll back without losing a version. Every project versioned with NetApp Snapshot technology. Revert bad experiments, clone with FlexClone.",
    targetKeywordTheme: "LLM model lifecycle management",
  },
  hero: {
    h1: "Train, compare, and roll back — without losing a version.",
    subhead: "Every project's data and model artifacts are versioned using NetApp Snapshot technology, spanning both DataNeuron's front end and back end. Revert a bad experiment. Compare five hyperparameter runs side by side. Clone a project with NetApp FlexClone to test a configuration without touching the original.",
  },
  features: [
    {
      title: "NetApp Snapshot Versioning",
      description: "Automatic versioning of VectorDB volumes across front end and back end — revert to any prior state in seconds.",
    },
    {
      title: "FlexClone Experimentation",
      description: "Fork a project, test a different configuration, and compare results — without duplicating the underlying dataset or paying for storage twice.",
    },
    {
      title: "Post-Deployment Iteration",
      description: "Update Masterlist classes after deployment. Retrain iteratively to catch data drift before it shows up in production.",
    },
    {
      title: "Side-by-Side Run Comparison",
      description: "Compare five hyperparameter runs across metrics, checkpoints, and sample outputs in a single view.",
    },
  ],
};
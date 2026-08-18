/**
 * Partners NetApp page content — transcribed verbatim from project-context/website-content.md
 * Do not modify this file directly. Update the source markdown and regenerate.
 */

export interface SEOData {
  title: string;
  metaDescription: string;
  targetKeywordTheme: string;
}

export interface PartnersNetAppContent {
  seo: SEOData;
  hero: {
    h1: string;
    subhead: string;
  };
  features: Array<{
    title: string;
    description: string;
  }>;
  whyItMatters: string;
  tkMarker: string;
}

export const partnersNetAppContent: PartnersNetAppContent = {
  seo: {
    title: "DataNeuron + NetApp: AI Infrastructure Built to Last",
    metaDescription: "See how NetApp Snapshot, FlexClone, and ONTAP power DataNeuron's data versioning, rollback, and experimentation.",
    targetKeywordTheme: "NetApp AI data infrastructure, FlexClone LLM, vector database snapshot versioning",
  },
  hero: {
    h1: "The infrastructure layer most AI platforms don't talk about.",
    subhead: "Every AI platform will tell you about their models. Fewer will tell you what happens to your data underneath — how it's stored, versioned, and recovered when an experiment goes wrong. DataNeuron runs on NetApp's intelligent data infrastructure, and here's specifically what that buys you:",
  },
  features: [
    {
      title: "Snapshot-based rollback",
      description: "Every project's VectorDB volume is versioned with NetApp Snapshot copies, across both DataNeuron's front end and back end. Ran a fine-tuning experiment that made things worse? Revert to the last good state instead of re-processing your source data.",
    },
    {
      title: "FlexClone-based experimentation",
      description: "NetApp FlexClone lets you fork a project, test a different configuration, and compare results — without duplicating the underlying dataset or paying for storage twice. Run five RAG configurations in parallel and pick the best one.",
    },
    {
      title: "Always-available data across environments",
      description: "NetApp ONTAP keeps datasets and vector databases available across hybrid and multicloud environments, so your pipeline doesn't stall because storage lives in one place and compute lives in another.",
    },
  ],
  whyItMatters: "Why this matters more than it sounds like it should. Most data-versioning conversations happen after something breaks — a bad fine-tune, a corrupted embedding store, a dataset nobody can reproduce. Building on NetApp's infrastructure means that's a five-minute rollback instead of a week of reprocessing.",
  tkMarker: "[TK: add a technical diagram or architecture visual once a designer is available — noting as a gap, not building placeholder graphics]",
};
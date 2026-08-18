/**
 * Home page content — transcribed verbatim from project-context/website-content.md
 * Do not modify this file directly. Update the source markdown and regenerate.
 */

export interface SEOData {
  title: string;
  metaDescription: string;
  targetKeywordTheme: string;
}

export interface CTA {
  label: string;
  href: string;
}

export interface Pillar {
  title: string;
  description: string;
  link?: string;
}

export interface PlatformCard {
  title: string;
  description: string;
}

export interface ProofItem {
  title: string;
  description: string;
}

export interface ClosingStatement {
  quote: string;
  tkMarker: string;
}

export interface HomeContent {
  seo: SEOData;
  hero: {
    h1: string;
    subhead: string;
    ctas: CTA[];
  };
  whyDataNeuron: {
    title: string;
    pillars: Pillar[];
  };
  platformStrip: {
    title: string;
    cards: PlatformCard[];
  };
  proof: {
    title: string;
    items: ProofItem[];
  };
  closing: ClosingStatement;
}

export const homeContent: HomeContent = {
  seo: {
    title: "DataNeuron — LLM Fine-Tuning, Data Annotation & Agent Orchestration",
    metaDescription: "Automate data labeling, LLM fine-tuning, and agent orchestration on infrastructure backed by NetApp. Try the sandbox or book a demo.",
    targetKeywordTheme: "AI data annotation platform, LLM fine-tuning platform",
  },
  hero: {
    h1: "Turn raw data into production LLMs — without the labeling army.",
    subhead: "DataNeuron automates data curation, fine-tuning, and agent orchestration in one no-code platform, running on data infrastructure backed by NetApp.",
    ctas: [
      { label: "Try the Sandbox — 2 min setup", href: "/sandbox" },
      { label: "Book a Demo", href: "/demo" },
    ],
  },
  whyDataNeuron: {
    title: "Why DataNeuron",
    pillars: [
      {
        title: "95% less manual validation",
        description: "DataNeuron's DSEAL sampling and two-stage validation cut human review to roughly 5–10% of a dataset while holding accuracy within 1–2% of fully hand-labeled data.",
      },
      {
        title: "Backed by NetApp's data infrastructure",
        description: "Every project's vector database is versioned with NetApp Snapshot copies and cloned with FlexClone — so you can roll back a bad fine-tuning run or fork an experiment without re-processing your data.",
        link: "/partners/netapp",
      },
      {
        title: "One platform, not five vendors",
        description: "Curate data, fine-tune, evaluate, and deploy agents from the same workspace instead of stitching together a labeling tool, a training pipeline, and an agent framework.",
      },
    ],
  },
  platformStrip: {
    title: "Platform",
    cards: [
      {
        title: "Data Curation",
        description: "Automated multiclass, multilabel, NER, summarization, and translation labeling.",
      },
      {
        title: "Fine-Tuning",
        description: "Domain-specific LLM tuning with strategic data sampling, not random sampling.",
      },
      {
        title: "Model Management",
        description: "Train, compare, deploy, and version models from one console.",
      },
      {
        title: "Toolbook",
        description: "A library of pre-built agent tools: structured RAG, contextual search, classifiers.",
      },
      {
        title: "Multi-Agent Systems",
        description: "Orchestrate planner, retriever, and validator agents for multi-step tasks.",
      },
      {
        title: "NetApp-Backed Infrastructure",
        description: "Snapshot-based rollback and FlexClone-based experimentation for every project.",
      },
    ],
  },
  proof: {
    title: "In Production",
    items: [
      {
        title: "D2C Retailer — Support Automation",
        description: "A home-and-sleep retailer routes support queries through DataNeuron's LLM Router, resolving roughly 70% of tickets instantly through SQL-backed product answers and semantic policy search — deployed in under two weeks.",
      },
      {
        title: "Public Sector — Policy-Grounded RAG",
        description: "A public sector client layered structured RAG across more than 50 live policy documents with no model retraining required.",
      },
    ],
  },
  closing: {
    quote: "Most AI deployments stall on data, not models. We built DataNeuron to fix the part that actually breaks.",
    tkMarker: "[TK: swap for a real founder or customer quote when available — flagging rather than inventing one]",
  },
};
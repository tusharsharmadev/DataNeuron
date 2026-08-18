/**
 * Platform Multi-Agent Systems page content — transcribed verbatim from project-context/website-content.md
 * Do not modify this file directly. Update the source markdown and regenerate.
 */

export interface SEOData {
  title: string;
  metaDescription: string;
  targetKeywordTheme: string;
}

export interface PlatformMultiAgentSystemsContent {
  seo: SEOData;
  hero: {
    h1: string;
    subhead: string;
  };
  positioning: {
    fineTuning: string;
    multiAgent: string;
    whenToChoose: string;
  };
}

export const platformMultiAgentSystemsContent: PlatformMultiAgentSystemsContent = {
  seo: {
    title: "Multi-Agent AI Systems — DataNeuron",
    metaDescription: "Fine-tuning builds a single-action specialist. Multi-agent systems handle multi-step reasoning with planner, retriever, and validator agents. DataNeuron supports both.",
    targetKeywordTheme: "multi-agent AI system, AI agent vs fine-tuned LLM",
  },
  hero: {
    h1: "Some problems need one expert model. Others need a team.",
    subhead: "Fine-tuning builds a single-action specialist — reliable, on-brand, narrow. Multi-agent systems handle back-and-forth reasoning: a planner agent breaks the task down, a retriever pulls information, a validator checks the output before anything ships. DataNeuron supports both, because most real workflows need a mix, not a single answer.",
  },
  positioning: {
    fineTuning: "Fine-tuning for a task that won't change often and needs consistent tone or compliance.",
    multiAgent: "Multi-agent for a workflow with multiple steps, tools, or decision points that shift over time.",
    whenToChoose: "When to reach for which: Fine-tuning for a task that won't change often and needs consistent tone or compliance. Multi-agent for a workflow with multiple steps, tools, or decision points that shift over time.",
  },
};
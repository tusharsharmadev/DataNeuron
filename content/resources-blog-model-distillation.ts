/**
 * Blog Post: Model Distillation page content — transcribed from project-context/website-content.md
 * Do not modify this file directly. Update the source markdown and regenerate.
 */

export interface SEOData {
  title: string;
  metaDescription: string;
  targetKeywordTheme: string;
}

export interface BlogPostModelDistillationContent {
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

export const blogPostModelDistillationContent: BlogPostModelDistillationContent = {
  seo: {
    title: "Model Distillation: Cost Savings Without the Quality Drop",
    metaDescription: "When and how to distill large models for production deployment without losing the capability that mattered.",
    targetKeywordTheme: "model distillation, LLM cost optimization",
  },
  hero: {
    h1: "Model Distillation: Cost Savings Without the Quality Drop",
    subhead: "Large models are expensive to run. Distillation trains a smaller model to mimic a larger one — but doing it well requires more than just generating synthetic data.",
  },
  sections: [
    {
      title: "When to Distill",
      description: "Distill when you have a capable teacher model, a well-defined task, and latency/cost constraints that make the teacher impractical in production. Not before.",
    },
    {
      title: "Data Quality Over Quantity",
      description: "Better to distill on 10,000 carefully selected examples covering the task's edge cases than 100,000 random samples. DataNeuron's DSEAL sampling applies here too — pick the examples that teach the most.",
    },
    {
      title: "Evaluation is the Hard Part",
      description: "Don't just measure perplexity. Evaluate on the actual downstream task: classification accuracy, RAG answer quality, tool-use success rate. The student only needs to match the teacher on what matters.",
    },
    {
      title: "Iterative Refinement",
      description: "Deploy the student, collect failure cases, add them to the distillation set, retrain. The loop closes the gap without needing the teacher in production.",
    },
  ],
};
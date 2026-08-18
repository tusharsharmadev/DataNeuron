/**
 * Blog Post: Contract Review page content — transcribed verbatim from project-context/website-content.md
 * Do not modify this file directly. Update the source markdown and regenerate.
 */

export interface SEOData {
  title: string;
  metaDescription: string;
  targetKeywordTheme: string;
}

export interface BlogPostContractReviewContent {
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

export const blogPostContractReviewContent: BlogPostContractReviewContent = {
  seo: {
    title: "Why Contract Review Is a Better Classification Problem Than You'd Expect",
    metaDescription: "DataNeuron's Stage 1 models outperformed BERT and RoBERTa on CUAD legal dataset without domain-specific pre-training. You need the right labeling approach, not a legal-trained model.",
    targetKeywordTheme: "AI contract review, legal document classification",
  },
  hero: {
    h1: "Why Contract Review Is a Better Classification Problem Than You'd Expect",
    subhead: "Legal documents get treated like a special case in AI conversations, and in some ways they are — the stakes for getting a clause wrong are higher than getting a product tag wrong. But structurally, contract review is a classification and retrieval problem.",
  },
  sections: [
    {
      title: "Classification First",
      description: "Which clauses exist, what type are they, and can you answer a question about them with a traceable source. That's the setup DataNeuron's classification models were benchmarked against using CUAD, a legal contract dataset with expert annotations.",
    },
    {
      title: "The Result Worth Noting",
      description: "The result worth noting isn't just accuracy — it's that DataNeuron's Stage 1 models, which get no domain-specific pre-training, still outperformed general-purpose pre-trained baselines like BERT and RoBERTa on that dataset.",
    },
    {
      title: "Practical Implication",
      description: "You don't need a model trained specifically on legal text to get strong contract classification. You need a labeling approach that samples the right paragraphs to validate, and a retrieval layer that keeps every answer traceable to the source clause.",
    },
  ],
};
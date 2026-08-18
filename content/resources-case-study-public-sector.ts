/**
 * Case Study: Public Sector page content — transcribed verbatim from project-context/website-content.md
 * Do not modify this file directly. Update the source markdown and regenerate.
 */

export interface SEOData {
  title: string;
  metaDescription: string;
  targetKeywordTheme: string;
}

export interface CaseStudyPublicSectorContent {
  seo: SEOData;
  hero: {
    h1: string;
    subhead: string;
  };
  sections: Array<{
    title: string;
    description: string;
  }>;
  tkMarker: string;
}

export const caseStudyPublicSectorContent: CaseStudyPublicSectorContent = {
  seo: {
    title: "Case Study: Scaling Policy Search for a Public Sector Agency",
    metaDescription: "A public sector client scaled structured RAG across 50+ live policy documents with zero retraining — new policies indexed and queryable immediately.",
    targetKeywordTheme: "government RAG deployment case study",
  },
  hero: {
    h1: "Public Sector Agency Scales Policy-Grounded RAG Without Retraining",
    subhead: "A public sector client needed to make a growing body of policy documentation queryable — accurately, and without retraining a model every time a policy changed.",
  },
  sections: [
    {
      title: "The Setup",
      description: "DataNeuron layered structured RAG on top of a policy document corpus, indexing new material as it arrived rather than retraining. Retrieval was matched against the live document set for every query, keeping answers grounded in the current version of a policy rather than a snapshot from whenever the model was last trained.",
    },
    {
      title: "Result",
      description: "The deployment now runs live across more than 50 policies, with new policies added without any retraining cycle.",
    },
  ],
  tkMarker: "[TK: agency name pending customer permission]",
};
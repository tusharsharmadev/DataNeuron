/**
 * Blog Post: MCP Agent Orchestration page content — transcribed from project-context/website-content.md
 * Do not modify this file directly. Update the source markdown and regenerate.
 */

export interface SEOData {
  title: string;
  metaDescription: string;
  targetKeywordTheme: string;
}

export interface BlogPostMCPContent {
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

export const blogPostMCPContent: BlogPostMCPContent = {
  seo: {
    title: "MCP and the Future of Agent Orchestration",
    metaDescription: "Model Context Protocol as the connective tissue between agents, tools, and data sources.",
    targetKeywordTheme: "MCP agent orchestration, model context protocol",
  },
  hero: {
    h1: "MCP and the Future of Agent Orchestration",
    subhead: "Agents need tools. Tools need context. Model Context Protocol (MCP) is the connective tissue that makes this work without custom integrations for every combination.",
  },
  sections: [
    {
      title: "The Integration Problem",
      description: "Today, every agent-tool pair needs custom glue code. An agent that uses 10 tools needs 10 integrations. Multiply by the number of agents and you have a combinatorial explosion.",
    },
    {
      title: "MCP as the Standard",
      description: "MCP defines a standard interface: tools expose capabilities, agents discover and invoke them. The agent doesn't need to know the tool's implementation — just its schema.",
    },
    {
      title: "DataNeuron + MCP",
      description: "DataNeuron's Toolbook exposes every pre-built tool (Structured RAG, Contextual Search, Classifiers) via MCP. Custom tools you build in DataNeuron automatically become MCP-compatible.",
    },
    {
      title: "The Future",
      description: "An ecosystem where agents from different vendors interoperate, tools are reusable across frameworks, and context flows naturally from data source to agent to action.",
    },
  ],
};
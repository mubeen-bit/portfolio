export type Project = {
  slug: string;
  title: string;
  tagline: string;
  year: string;
  timeline: string;
  featured: boolean;
  tags: string[];
  stack: string[];
  liveUrl?: string;
  githubUrl?: string;
  results: { value: string; label: string }[];
  overview: string;
  problem: string;
  research: string;
  architecture: string; // Mermaid diagram source
  databaseSchema: string; // Mermaid erDiagram source
  apiDesign: { method: string; path: string; description: string }[];
  authFlow: string; // Mermaid sequenceDiagram source
  features: string[];
  challenges: { title: string; body: string }[];
  tradeoffs: { decision: string; body: string }[];
  lessons: string[];
  future: string[];
};

export type ExperienceItem = {
  period: string;
  role: string;
  org: string;
  location: string;
  summary: string;
  highlights: string[];
  current?: boolean;
};

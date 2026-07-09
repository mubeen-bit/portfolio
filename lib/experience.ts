import type { ExperienceItem } from "./types";

// TODO: Replace with your real experience. Ordered newest first.
export const experience: ExperienceItem[] = [
  {
    period: "2025 — Present",
    role: "MSc Artificial Intelligence",
    org: "University of Surrey",
    location: "Guildford, UK",
    current: true,
    summary:
      "Deepening the theory behind the systems I already ship — machine learning, deep learning, and applied NLP — while continuing to build production software.",
    highlights: [
      "Coursework applied directly to shipped projects, not left in notebooks",
      "Focus areas: retrieval systems, evaluation, and ML in production",
    ],
  },
  {
    period: "2024 — 2025",
    role: "Founding Engineer (independent)",
    org: "Briefly",
    location: "Remote",
    summary:
      "Took an AI research assistant from idea to 350+ users as a solo engineer: product research, architecture, implementation, deployment, and on-call.",
    highlights: [
      "Owned the full lifecycle — the same pipeline described in every case study on this site",
      "Ran production for 90+ days at 99.9% uptime",
    ],
  },
  {
    period: "2023 — 2024",
    role: "Software Engineer (community projects)",
    org: "Student developer community",
    location: "UK",
    summary:
      "Built and operated tools for a community of 102K+ members, including real-time queue management used at live events with over a thousand concurrent users.",
    highlights: [
      "Designed for the launch-moment load, not the average day",
      "Introduced audit logging and operational runbooks adopted by later maintainers",
    ],
  },
];

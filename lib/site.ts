// ---------------------------------------------------------------------------
// Single source of truth for personal details. Everything on the site reads
// from this file — update it once and the whole site follows.
// ---------------------------------------------------------------------------
export const site = {
  name: "Mubeen Abdul",
  role: "Software Engineer",
  headline:
    "Software Engineer building production-ready AI applications from idea to deployment.",
  intro:
    "I design, build, ship, and maintain software that people actually use. Currently deepening my AI expertise with an MSc at the University of Surrey — but first and always, an engineer.",
  location: "Guildford, United Kingdom",
  url: "https://mubeenabdul.dev", // TODO: replace with your real domain
  email: "mubeenabul601@gmail.com", // TODO: replace
  github: "mubeen-bit", // TODO: replace with your GitHub username
  linkedin: "www.linkedin.com/in/mubeen-abdul-444052233", // TODO: replace
  resumePath: "/resume.pdf", // Put your resume at public/resume.pdf
  stats: [
    { value: 350, suffix: "+", label: "Users on shipped products" },
    { value: 97, suffix: "K+", label: "Community reach" },
    { value: 6, suffix: "", label: "Production AI projects" },
    {
      value: 1,
      suffix: "",
      label: "MSc — Artificial Intelligence",
      display: "MSc",
    },
  ],
} as const;

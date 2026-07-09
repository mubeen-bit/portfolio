import type { Project } from "./types";

// ---------------------------------------------------------------------------
// SAMPLE PROJECTS — replace these with your real projects.
// Each entry drives a full case-study page at /projects/[slug].
// The structure is the case study: fill every field honestly and the page
// writes itself. Diagrams use Mermaid syntax and render automatically.
// ---------------------------------------------------------------------------
export const projects: Project[] = [
  {
    slug: "briefly",
    title: "Briefly",
    tagline: "AI research assistant that turns hour-long papers into five-minute briefs.",
    year: "2025",
    timeline: "10 weeks — solo, idea to production",
    featured: true,
    tags: ["AI", "Full Stack", "Production"],
    stack: ["Next.js", "TypeScript", "Supabase", "PostgreSQL", "OpenAI API", "Tailwind CSS", "Vercel"],
    liveUrl: "https://example.com", // TODO
    githubUrl: "https://github.com/mubeenabdul/briefly", // TODO
    results: [
      { value: "350+", label: "Registered users" },
      { value: "38s", label: "Median time to first brief" },
      { value: "99.9%", label: "Uptime over 90 days" },
    ],
    overview:
      "Briefly ingests academic PDFs, extracts their structure, and produces layered summaries — a one-paragraph brief, a section-by-section digest, and an interactive Q&A grounded in the source text. I owned the entire product: research, design, backend, frontend, deployment, and monitoring.",
    problem:
      "Researchers and students triage dozens of papers a week. Abstract-skimming loses methodology detail; full reads don't scale. Existing summarisers hallucinate because they summarise without grounding, and none preserve citations back to the source page.",
    research:
      "I interviewed eight MSc students and two postdocs about their reading workflow, then benchmarked three retrieval strategies (naive chunking, semantic sectioning, layout-aware parsing) on a 40-paper test set. Layout-aware parsing with section-level embeddings cut hallucinated claims by roughly 60% in my evaluation, so it became the core of the pipeline.",
    architecture: `flowchart TD
  B[Browser] --> F[Next.js App Router\nServer Components]
  F --> A[REST API — Route Handlers]
  A --> Q[(Job Queue\nSupabase functions)]
  Q --> P[PDF Parsing\nlayout-aware sectioning]
  P --> E[Embeddings + pgvector]
  A --> D[(PostgreSQL\nSupabase)]
  A --> Auth[Supabase Auth\nRLS policies]
  P --> LLM[OpenAI API\ngrounded summarisation]
  LLM --> D`,
    databaseSchema: `erDiagram
  users ||--o{ documents : uploads
  documents ||--o{ sections : contains
  sections ||--o{ embeddings : indexed_by
  documents ||--o{ briefs : produces
  users {
    uuid id PK
    text email
    timestamptz created_at
  }
  documents {
    uuid id PK
    uuid user_id FK
    text title
    text status
    timestamptz created_at
  }
  sections {
    uuid id PK
    uuid document_id FK
    int page
    text heading
    text body
  }
  briefs {
    uuid id PK
    uuid document_id FK
    text level
    jsonb content
  }`,
    apiDesign: [
      { method: "POST", path: "/api/documents", description: "Upload a PDF; returns a job id and streams parse progress." },
      { method: "GET", path: "/api/documents/:id", description: "Fetch document metadata, sections, and brief status." },
      { method: "POST", path: "/api/documents/:id/brief", description: "Generate or regenerate a brief at a given depth level." },
      { method: "POST", path: "/api/documents/:id/ask", description: "Grounded Q&A over the document; responses cite page numbers." },
    ],
    authFlow: `sequenceDiagram
  participant U as User
  participant N as Next.js
  participant S as Supabase Auth
  participant DB as PostgreSQL (RLS)
  U->>N: Sign in (email magic link)
  N->>S: Create auth session
  S-->>U: Signed link via email
  U->>S: Open link, session issued
  S-->>N: JWT (httpOnly cookie)
  N->>DB: Query with JWT
  DB-->>N: Rows scoped by RLS to auth.uid()`,
    features: [
      "Layered summaries: one-paragraph brief → section digest → grounded Q&A",
      "Every claim links back to the exact source page",
      "Streaming parse progress so uploads never feel stuck",
      "Reading queue with status tracking across devices",
      "Row-level security so users can only ever read their own documents",
    ],
    challenges: [
      {
        title: "PDFs are hostile input",
        body: "Two-column layouts, rotated tables, and scanned pages broke naive text extraction. I built a layout-aware parser that classifies blocks before ordering them, with an OCR fallback for scans, and a quarantine state for documents that still fail — with a clear message instead of a silent error.",
      },
      {
        title: "Keeping the model honest",
        body: "Early versions summarised confidently from thin context. I switched to retrieval over section embeddings with a strict grounding prompt, and added an evaluation harness of 40 papers with known facts to catch regressions before deploying prompt changes.",
      },
    ],
    tradeoffs: [
      {
        decision: "Supabase over a custom backend",
        body: "I traded some flexibility for speed and built-in RLS. For a solo project targeting production in ten weeks, managed auth and Postgres bought me weeks — and the RLS model is genuinely stronger than what I'd have hand-rolled.",
      },
      {
        decision: "Server-side rendering over a client SPA",
        body: "Briefs are read far more than they are generated. Server Components made the reading experience fast on any device at the cost of slightly more complex data flow during generation, which streaming solved.",
      },
    ],
    lessons: [
      "Evaluation harnesses beat intuition: I only trusted prompt changes once I could measure them.",
      "The unhappy path is the product — parse failures handled gracefully earned more user trust than any feature.",
      "Shipping weekly to real users found problems no amount of local testing did.",
    ],
    future: [
      "Cross-document synthesis: briefs that compare methods across a reading list",
      "Team workspaces with shared annotations",
      "Fine-tuned extraction model to replace the OCR fallback",
    ],
  },
  {
    slug: "queuepilot",
    title: "QueuePilot",
    tagline: "Real-time queue management for university society events — 102K-member community.",
    year: "2024",
    timeline: "6 weeks — built with one collaborator",
    featured: true,
    tags: ["Full Stack", "Real-time", "Production"],
    stack: ["React", "TypeScript", "Node.js", "PostgreSQL", "WebSockets", "Redis", "Docker"],
    liveUrl: "https://example.com", // TODO
    githubUrl: "https://github.com/mubeenabdul/queuepilot", // TODO
    results: [
      { value: "1,200", label: "Peak concurrent users" },
      { value: "0", label: "Dropped check-ins at launch event" },
      { value: "4x", label: "Faster entry vs paper lists" },
    ],
    overview:
      "QueuePilot replaced paper sign-up sheets for high-demand student events with live virtual queues: join from your phone, watch your position update in real time, get called when it's your turn. Built for a community of over 102,000 members across affiliated societies.",
    problem:
      "Popular events oversold instantly and check-in queues stretched for an hour. Organisers had no visibility into no-shows, and attendees had no idea how long they'd wait. The failure mode was social, not technical — people simply stopped coming.",
    research:
      "I shadowed organisers at three events, timing every stage of entry. The bottleneck wasn't scanning tickets — it was reconciling paper lists against arrivals. That reframed the product: the queue itself had to be the source of truth, updated live on both sides.",
    architecture: `flowchart TD
  B[Browser / Mobile web] --> CDN[Static assets — CDN]
  B <--> WS[WebSocket Gateway]
  WS --> API[Node.js API]
  API --> R[(Redis\nlive queue state)]
  API --> PG[(PostgreSQL\nevents, members, audit log)]
  API --> Auth[JWT sessions\nsociety SSO]
  R -->|pub/sub fanout| WS`,
    databaseSchema: `erDiagram
  events ||--o{ queues : has
  queues ||--o{ entries : contains
  members ||--o{ entries : joins
  events {
    uuid id PK
    text name
    timestamptz starts_at
    int capacity
  }
  entries {
    uuid id PK
    uuid queue_id FK
    uuid member_id FK
    int position
    text status
    timestamptz joined_at
  }`,
    apiDesign: [
      { method: "POST", path: "/api/queues/:id/join", description: "Join a queue; idempotent per member, returns live position." },
      { method: "POST", path: "/api/queues/:id/call", description: "Organiser calls the next N members; fans out over WebSocket." },
      { method: "GET", path: "/api/events/:id/stats", description: "Live throughput, no-show rate, and wait-time percentiles." },
    ],
    authFlow: `sequenceDiagram
  participant M as Member
  participant A as API
  participant S as Society SSO
  M->>A: Login request
  A->>S: OAuth redirect
  S-->>A: Auth code + membership claims
  A-->>M: Short-lived JWT (15 min) + refresh token
  M->>A: WebSocket connect (JWT)
  A-->>M: Live queue position stream`,
    features: [
      "Live position updates with sub-second fanout via Redis pub/sub",
      "Idempotent joins — refreshing or reconnecting never duplicates you",
      "Organiser console: call next, mark no-shows, see live wait times",
      "Full audit log so disputes are settled with data, not arguments",
    ],
    challenges: [
      {
        title: "The thundering herd at doors-open",
        body: "1,200 people joining within two minutes overwhelmed the first design. I moved live state to Redis with the database as an async write-behind log, and load-tested with scripted clients until p99 join latency stayed under 300ms at 3x expected load.",
      },
      {
        title: "Reconnection without lost positions",
        body: "Phones on venue Wi-Fi drop constantly. Position became server-derived, never client-held: on reconnect, the client re-authenticates and re-subscribes, and the server replays current state. Attendees could kill the app entirely and lose nothing.",
      },
    ],
    tradeoffs: [
      {
        decision: "Redis as the live source of truth",
        body: "Accepting eventual consistency between Redis and Postgres bought the latency the product needed. The audit log meant we could always reconstruct state if Redis was lost — which we rehearsed before launch, not after.",
      },
    ],
    lessons: [
      "Load-test the launch moment, not the average day.",
      "Operational rehearsal (killing Redis on purpose) turned a scary failure mode into a runbook.",
      "The organiser console mattered as much as the attendee view — internal users are users.",
    ],
    future: [
      "Native push notifications for call-ups",
      "Predictive wait times from historical throughput",
      "Multi-venue events with transferable positions",
    ],
  },
];

export const featuredProjects = projects.filter((p) => p.featured);
export const getProject = (slug: string) => projects.find((p) => p.slug === slug);

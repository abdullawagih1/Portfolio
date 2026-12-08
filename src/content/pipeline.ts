import type { Mode } from "@/lib/mode";

/**
 * The hero's live pipeline. Engineer mode shows how the production systems are
 * built; Instructor mode shows how a course is built. Every "links" entry must
 * point at a real page and match what that page says.
 */
export type PipelineLink = { label: string; href: string };

export type PipelineStage = {
  id: string;
  title: string;
  short: string;
  detail: string;
  linksLabel: string;
  links: PipelineLink[];
};

export const pipelines: Record<Mode, PipelineStage[]> = {
  engineer: [
    {
      id: "sources",
      title: "Sources",
      short: "Guidelines, BOQs, CVs, messages",
      detail:
        "Every system starts with messy, real inputs: medical guidelines, construction BOQs and offers, CVs, and WhatsApp messages and files. Intake is controlled and reviewed before anything reaches a model.",
      linksLabel: "Used in",
      links: [
        { label: "UMRANY", href: "/work/umrany" },
        { label: "NOOR", href: "/work/noor" },
        { label: "LogiBrain", href: "/work/logibrain" },
        { label: "CareerOS", href: "/work/careeros" },
      ],
    },
    {
      id: "retrieval",
      title: "Retrieval",
      short: "Hybrid and vector search",
      detail:
        "Hybrid and vector retrieval over structured chunks, so an answer can be traced back to the passage it came from instead of being taken on trust.",
      linksLabel: "Used in",
      links: [
        { label: "UMRANY", href: "/work/umrany" },
        { label: "NOOR", href: "/work/noor" },
        { label: "CareerOS", href: "/work/careeros" },
        { label: "Rashad", href: "/work/rashad" },
        { label: "Real estate", href: "/work/real-estate" },
      ],
    },
    {
      id: "routing",
      title: "Routing",
      short: "Model routing, caching, quotas",
      detail:
        "Requests are routed across models to balance quality and cost, with caching and quota controls so usage cannot run away at scale.",
      linksLabel: "Used in",
      links: [{ label: "CareerOS", href: "/work/careeros" }],
    },
    {
      id: "agents",
      title: "Agents",
      short: "Multi-step workflows",
      detail:
        "Agents and orchestrated workflows turn a request into actions: shipments, tasks, and incidents from a chat thread, or a full technical proposal from an RFP.",
      linksLabel: "Used in",
      links: [
        { label: "LogiBrain", href: "/work/logibrain" },
        { label: "Rashad", href: "/work/rashad" },
      ],
    },
    {
      id: "review",
      title: "Review",
      short: "Human review and audit",
      detail:
        "Consequential outputs go through human review, actions are auditable, and quality is measured and traced with RAGAS, LangSmith, and Langfuse.",
      linksLabel: "Used in",
      links: [
        { label: "UMRANY", href: "/work/umrany" },
        { label: "NOOR", href: "/work/noor" },
        { label: "LogiBrain", href: "/work/logibrain" },
        { label: "CareerOS", href: "/work/careeros" },
      ],
    },
  ],
  instructor: [
    {
      id: "concept",
      title: "Concept",
      short: "Theory tied to a real system",
      detail:
        "Each idea is introduced through the system it powers: Transformers and embeddings through a RAG pipeline, CNNs through a medical image classifier.",
      linksLabel: "Taught at",
      links: [{ label: "DEPI, Instant, AMIT", href: "/teaching" }],
    },
    {
      id: "lab",
      title: "Lab",
      short: "Hands-on, every session",
      detail:
        "Learners build it themselves: regression for sales prediction, k-means for customer segmentation, CNN and RNN labs, and live coding on hyperparameter tuning.",
      linksLabel: "See",
      links: [{ label: "Curricula I designed", href: "/teaching" }],
    },
    {
      id: "project",
      title: "Project",
      short: "Capstones on real problems",
      detail:
        "Cohorts finish with real-world NLP capstone projects in healthcare and finance, with 100+ trainees per DEPI cohort.",
      linksLabel: "See",
      links: [{ label: "Teaching experience", href: "/teaching" }],
    },
    {
      id: "mentoring",
      title: "Mentoring",
      short: "One-on-one debugging",
      detail:
        "One-on-one mentorship on real project workflows, so learners can debug and solve problems on their own afterwards.",
      linksLabel: "See",
      links: [{ label: "Teaching experience", href: "/teaching" }],
    },
    {
      id: "challenge",
      title: "Challenge",
      short: "Hackathons I designed",
      detail:
        "I design and lead medical AI hackathons, from challenge workflow to evaluation criteria, with Orange Digital Center and under MCIT supervision.",
      linksLabel: "See",
      links: [{ label: "Hackathons", href: "/hackathons" }],
    },
  ],
};

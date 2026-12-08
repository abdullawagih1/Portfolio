export type Experience = {
  role: string;
  org: string;
  location: string;
  period: string;
  employment: string;
  scope: string;
  responsibility: string;
  capabilities: string[];
};

// Primary engineering roles, shown in full on the homepage and About page.
// Titles, dates, and metrics must match the approved Technical CV. Teaching
// roles are intentionally summarized separately — see teaching.ts.
export const primaryExperience: Experience[] = [
  {
    role: "AI Engineer",
    org: "Rubix",
    location: "Cairo, Egypt",
    period: "Jan 2026 — Present",
    employment: "Full-time",
    scope: "Designing and implementing enterprise AI systems using LLMs, retrieval pipelines, and MLOps practices.",
    responsibility:
      "Own the AI engineering lifecycle across data pipelines, model development, evaluation, deployment, and monitoring, translating business requirements into technical solutions with cross-functional teams focused on reliability, scalability, and cost efficiency.",
    capabilities: [
      "LLM-powered platforms",
      "Retrieval pipelines",
      "MLOps practices",
      "Evaluation & monitoring",
    ],
  },
  {
    role: "AI Engineer",
    org: "Syntech",
    location: "Cairo, Egypt",
    period: "Sep 2026 — Present",
    employment: "Project-based",
    scope: "Building a centralized AI intelligence layer for UMRANY, a construction platform.",
    responsibility:
      "Design and develop a 17-capability AI layer spanning BOQ analysis, provider matching, and offer comparison, and define its hybrid retrieval, API contracts, and governance controls: tenant isolation, role-based authorization, auditability, and human review.",
    capabilities: [
      "Hybrid retrieval",
      "API contracts",
      "Tenant isolation",
      "Role-based authorization",
      "Human review",
    ],
  },
  {
    role: "AI Engineer",
    org: "Vitamera",
    location: "KSA (Remote)",
    period: "Jun 2026 — Nov 2026",
    employment: "Project-based",
    scope: "Led a multidisciplinary engineering team building AI products for the Saudi market.",
    responsibility:
      "Owned solution architecture, code reviews, engineering standards, task allocation, and delivery coordination across AI, backend, and data workstreams, and guided the development and evaluation of LLM, RAG, agent, computer vision, and interview-analysis capabilities.",
    capabilities: [
      "Team leadership",
      "LLM & RAG systems",
      "AI agents",
      "Computer vision",
      "Interview analysis",
    ],
  },
  {
    role: "Data Scientist",
    org: "Sahwah",
    location: "KSA (Remote)",
    period: "Sep 2023 — Dec 2025",
    employment: "Part-time",
    scope: "Scalable machine learning for real-time logistics operations.",
    responsibility:
      "Developed shipment delay prediction and risk detection models that improved forecast accuracy by 15%, built Spark and Hadoop data pipelines, and deployed predictive models for real-time operations at 920 shipments/day scale.",
    capabilities: [
      "Real-time predictive ML",
      "Spark & Hadoop pipelines",
      "Power BI / Tableau dashboards",
      "NLP on operational text",
    ],
  },
];

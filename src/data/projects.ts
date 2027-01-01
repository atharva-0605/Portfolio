/**
 * Structured project records derived strictly from the verified resume,
 * confirmed repository/live URLs, and genuine application screenshots.
 *
 * Rules:
 * - Preserve exact qualifications accompanying verified evaluation metrics.
 * - Preserve prototype/synthetic-data limitations faithfully.
 * - Keep unavailable demo video links unset so no broken buttons appear.
 */

export type ProjectSlug = "documind" | "datalyze" | "driveguard" | "suvidha";

export interface ProjectMetric {
  value: string;
  label: string;
  qualification: string;
}

export interface ProjectScreenshot {
  src: string;
  alt: string;
  label: string;
  width: number;
  height: number;
  isPrimary?: boolean;
}

export interface ArchitectureStep {
  step: string;
  title: string;
  detail: string;
}

export interface ProjectCaseStudy {
  overview: string;
  problemStatement: string;
  solutionSummary: string;
  architecture: readonly ArchitectureStep[];
  engineeringDecisions: readonly string[];
  limitations: readonly string[];
}

export interface ProjectItem {
  slug: ProjectSlug;
  title: string;
  subtitle: string;
  domain: string;
  accentColor: string;
  accentSoft: string;
  accentBorder: string;
  summary: string;
  problemSolution: string;
  features: readonly string[];
  highlights: readonly string[];
  metrics: readonly ProjectMetric[];
  stack: readonly string[];
  githubUrl: string;
  liveUrl?: string;
  liveLabel: "Live App" | "Live Showcase";
  demoVideoUrl?: string;
  screenshots: readonly ProjectScreenshot[];
  featuredOrder: number;
  caseStudy: ProjectCaseStudy;
}

export const PROJECTS: readonly ProjectItem[] = [
  {
    slug: "documind",
    title: "DocuMind",
    subtitle: "Document Intelligence & Privacy",
    domain: "NLP / RAG / Agentic AI",
    accentColor: "#4F46E5",
    accentSoft: "#EEF2FF",
    accentBorder: "rgba(79, 70, 229, 0.24)",
    summary:
      "Five-class document classification, OCR, and hybrid PII detection/redaction paired with cited RAG and approval-gated workflows.",
    problemSolution:
      "Automates sorting, masking sensitive entities, and grounded Q&A across private document libraries with human approval checkpoints before external AI calls.",
    features: [
      "Five-class document classification & OCR pipeline powered by DistilBERT",
      "Hybrid PII detection and text-level redaction scoped per authenticated owner",
      "Cited RAG retrieval backed by PostgreSQL and pgvector",
      "Approval-gated LangGraph and Google ADK workflows in Streamlit and FastAPI",
    ],
    highlights: [
      "Built five-class document classification, OCR and hybrid PII detection/redaction using DistilBERT; achieved 81.25% strict micro-F1 on 6,214 held-out synthetic documents.",
      "Implemented cited RAG with PostgreSQL/pgvector and approval-gated LangGraph/Google ADK workflows in Streamlit and FastAPI.",
    ],
    metrics: [
      {
        value: "81.25%",
        label: "strict micro-F1",
        qualification: "on 6,214 held-out synthetic documents",
      },
    ],
    stack: [
      "DistilBERT",
      "OCR",
      "PostgreSQL",
      "pgvector",
      "RAG",
      "LangGraph",
      "Google ADK",
      "Streamlit",
      "FastAPI",
    ],
    githubUrl: "https://github.com/atharva-0605/DocuMind",
    liveUrl: "https://documind-suite.streamlit.app/",
    liveLabel: "Live App",
    demoVideoUrl: undefined,
    screenshots: [
      {
        src: "/images/projects/documind/03_document_classification.png",
        alt: "DocuMind five-class document classification interface displaying invoice prediction and classifier diagnostic metrics.",
        label: "Classification",
        width: 1024,
        height: 640,
        isPrimary: true,
      },
      {
        src: "/images/projects/documind/04_privacy_protection.png",
        alt: "DocuMind hybrid PII detection and privacy redaction view.",
        label: "Privacy Protection",
        width: 1024,
        height: 640,
      },
      {
        src: "/images/projects/documind/02_dashboard.png",
        alt: "DocuMind workspace dashboard showing indexed documents, masked PII entities, and privacy posture controls.",
        label: "Dashboard",
        width: 1024,
        height: 640,
      },
      {
        src: "/images/projects/documind/01_login_register.png",
        alt: "DocuMind authentication screen with owner-isolated sign in and registration.",
        label: "Login & Register",
        width: 1024,
        height: 640,
      },
    ],
    featuredOrder: 1,
    caseStudy: {
      overview:
        "DocuMind combines document classification, optical character recognition, hybrid PII redaction, and cited retrieval-augmented generation inside an owner-isolated workspace delivered via Streamlit and FastAPI.",
      problemStatement:
        "Unstructured documents often mix operational details with sensitive personally identifiable information. Sending raw files directly to external LLMs risks privacy leakage while making auditing and source verification difficult.",
      solutionSummary:
        "DocuMind routes uploaded documents through five-class classification and OCR, masks sensitive PII entities before downstream indexing, stores owner-scoped embeddings in PostgreSQL/pgvector, and gates external AI calls behind explicit human-approval steps using LangGraph and Google ADK.",
      architecture: [
        {
          step: "01",
          title: "Authenticated Ingestion",
          detail: "Owner-isolated sign-in and file intake scoped per authenticated workspace account.",
        },
        {
          step: "02",
          title: "OCR & Classification",
          detail: "Extracts text from documents and classifies them into five categories using DistilBERT.",
        },
        {
          step: "03",
          title: "Hybrid PII Redaction",
          detail: "Detects and applies text-level masking to sensitive entities before vector storage.",
        },
        {
          step: "04",
          title: "Cited RAG & Approval Gates",
          detail: "Queries PostgreSQL/pgvector for grounded answers with citations, gated by LangGraph/Google ADK checkpoints.",
        },
      ],
      engineeringDecisions: [
        "Paired DistilBERT classification with OCR and hybrid PII detection to balance inference efficiency and structured redaction coverage.",
        "Kept all indexed documents, masked chunks, and workflow checkpoints scoped per authenticated owner in PostgreSQL/pgvector.",
        "Introduced human-approval gates before external AI requests so users maintain control over sensitive document workflows.",
      ],
      limitations: [
        "Reported evaluation (81.25% strict micro-F1) was measured on 6,214 held-out synthetic documents — real-world scans with heavy noise, handwriting, or unseen layouts can produce lower accuracy.",
        "Live Streamlit demo operates with user-supplied or workspace-scoped files and may experience cold-start wake latency on hosted infrastructure.",
      ],
    },
  },
  {
    slug: "datalyze",
    title: "Datalyze",
    subtitle: "AI Data Analytics Platform",
    domain: "Data Engineering / Full-Stack AI",
    accentColor: "#059669",
    accentSoft: "#ECFDF5",
    accentBorder: "rgba(5, 150, 105, 0.24)",
    summary:
      "Workspace-isolated data profiling, automated cleaning, forecasting, clustering, and conversational analytics with interactive dashboards.",
    problemSolution:
      "Streamlines raw CSV exploration into repeatable, cleaned workspaces complete with statistical analysis, drift monitoring, and shareable offline HTML exports.",
    features: [
      "Workspace-isolated profiling, automated cleaning, forecasting & clustering",
      "Conversational analytics powered by Groq and FastAPI",
      "Interactive React dashboards with cross-filtering and RBAC",
      "Exportable offline HTML dashboards and cleaned CSV downloads",
    ],
    highlights: [
      "Built workspace-isolated data profiling, automated cleaning, forecasting, clustering and conversational analytics using Pandas, FastAPI, PostgreSQL and Groq.",
      "Developed interactive React dashboards, offline HTML exports with cross-filtering, and role-based access.",
    ],
    metrics: [],
    stack: [
      "Pandas",
      "FastAPI",
      "PostgreSQL",
      "Groq",
      "React",
      "RBAC",
    ],
    githubUrl: "https://github.com/atharva-0605/Datalyze",
    liveUrl: "https://datalyze-w8g3.onrender.com/",
    liveLabel: "Live App",
    demoVideoUrl: undefined,
    screenshots: [
      {
        src: "/images/projects/datalyze/02_dashboard.png",
        alt: "Datalyze AI analytics dashboard displaying cleaned telemetry KPIs, download options, and advanced statistics.",
        label: "Dashboard",
        width: 1440,
        height: 900,
        isPrimary: true,
      },
      {
        src: "/images/projects/datalyze/01_landing_page.png",
        alt: "Datalyze landing page overview.",
        label: "Landing Page",
        width: 1440,
        height: 900,
      },
      {
        src: "/images/projects/datalyze/03_data_upload.png",
        alt: "Datalyze data upload and automated profiling workflow.",
        label: "Data Upload",
        width: 1440,
        height: 900,
      },
      {
        src: "/images/projects/datalyze/04_advanced_analytics.png",
        alt: "Datalyze advanced analytics view with correlations, forecasting, and clustering.",
        label: "Advanced Analytics",
        width: 1440,
        height: 900,
      },
      {
        src: "/images/projects/datalyze/05_ai_analyst.png",
        alt: "Datalyze conversational AI analyst interface.",
        label: "AI Analyst",
        width: 1440,
        height: 900,
      },
      {
        src: "/images/projects/datalyze/06_drift_monitor.png",
        alt: "Datalyze dataset drift monitor view.",
        label: "Drift Monitor",
        width: 1440,
        height: 900,
      },
    ],
    featuredOrder: 2,
    caseStudy: {
      overview:
        "Datalyze is a full-stack AI data analytics platform that isolates datasets per workspace, automates profiling and cleaning, runs statistical analysis (correlations, forecasting, clustering), and adds conversational analytics.",
      problemStatement:
        "Exploratory analysis across raw spreadsheets often requires repetitive manual cleaning, ad-hoc scripts, and fragile notebook sharing without role isolation or drift awareness.",
      solutionSummary:
        "Using FastAPI, Pandas, PostgreSQL, Groq, and React, Datalyze separates uploaded datasets into role-controlled workspaces, surfaces deterministic statistics independently of LLM explanations, tracks dataset changes via drift monitoring, and exports standalone offline HTML dashboards with cross-filtering.",
      architecture: [
        {
          step: "01",
          title: "Workspace Isolation & RBAC",
          detail: "Uploads, versions, and dashboards stay isolated inside role-controlled PostgreSQL workspaces.",
        },
        {
          step: "02",
          title: "Profiling & Automated Cleaning",
          detail: "Pandas pipelines inspect missing values, types, quality checks, and produce cleaned CSV versions.",
        },
        {
          step: "03",
          title: "Analytics & Drift Monitoring",
          detail: "Computes summary statistics, correlations, forecasting, clustering, and structural change checks.",
        },
        {
          step: "04",
          title: "Conversational AI & Exports",
          detail: "Pairs Groq-powered conversational analytics with interactive React dashboards and offline HTML exports.",
        },
      ],
      engineeringDecisions: [
        "Separated deterministic Pandas computations from conversational AI responses so core metrics remain reproducible.",
        "Added offline HTML export with built-in cross-filtering so stakeholders can inspect findings without needing live server access.",
        "Used role-based access control and isolated workspaces to keep multi-dataset experiments organized.",
      ],
      limitations: [
        "No formal benchmark metrics are claimed here; focus is functional coverage across profiling, cleaning, analytics, and RBAC.",
        "Hosted Render deployment may require a brief cold-start wake period on first request.",
      ],
    },
  },
  {
    slug: "driveguard",
    title: "DriveGuard",
    subtitle: "AI Driver Monitoring",
    domain: "Computer Vision / Safety Systems",
    accentColor: "#2563EB",
    accentSoft: "#EFF6FF",
    accentBorder: "rgba(37, 99, 235, 0.24)",
    summary:
      "Real-time fatigue, distraction, and phone detection with face authentication, liveness verification, risk-based alerts, and session analytics.",
    problemSolution:
      "Monitors driver alertness in real time while protecting biometric identity through liveness verification, encrypted storage, and clear prototype risk indicators.",
    features: [
      "Real-time fatigue, distraction, and phone detection via OpenCV, MediaPipe & YOLO11",
      "Face authentication, randomized liveness verification & encrypted biometric storage",
      "Risk-based alerts and parked-only head-controlled rest game",
      "React + FastAPI session analytics backed by 109 passing automated tests",
    ],
    highlights: [
      "Built real-time fatigue, distraction and phone detection with OpenCV, MediaPipe and YOLO11; integrated face authentication, liveness and encrypted biometric storage.",
      "Implemented risk-based alerts, parked-only head-controlled rest game and session analytics using React and FastAPI; 109 automated tests passed.",
    ],
    metrics: [
      {
        value: "109",
        label: "automated tests passed",
        qualification: "verified automated test suite",
      },
    ],
    stack: [
      "OpenCV",
      "MediaPipe",
      "YOLO11",
      "React",
      "FastAPI",
    ],
    githubUrl: "https://github.com/atharva-0605/safedrive-cockpit",
    liveUrl: "https://atharva-0605.github.io/DriveGuard/",
    liveLabel: "Live Showcase",
    demoVideoUrl: undefined,
    screenshots: [
      {
        src: "/images/projects/driveguard/03_live_monitoring.png",
        alt: "DriveGuard live driver monitoring console with adaptive risk score, stream health, and fatigue metric panels.",
        label: "Live Monitoring",
        width: 1024,
        height: 640,
        isPrimary: true,
      },
      {
        src: "/images/projects/driveguard/01_landing_page.png",
        alt: "DriveGuard platform landing page.",
        label: "Landing Page",
        width: 1024,
        height: 640,
      },
      {
        src: "/images/projects/driveguard/02_dashboard.png",
        alt: "DriveGuard safety cockpit overview dashboard.",
        label: "Dashboard",
        width: 1024,
        height: 640,
      },
      {
        src: "/images/projects/driveguard/04_safety_analytics.png",
        alt: "DriveGuard session history and safety analytics view.",
        label: "Safety Analytics",
        width: 1024,
        height: 640,
      },
    ],
    featuredOrder: 3,
    caseStudy: {
      overview:
        "DriveGuard is a real-time computer vision driver monitoring prototype built with OpenCV, MediaPipe, YOLO11, FastAPI, and React. It combines fatigue/distraction/phone detection with biometric face authentication, liveness verification, and session analytics.",
      problemStatement:
        "Drowsiness, visual distraction, and phone usage increase road safety risks, while camera-based driver profiles require careful handling of biometric identity and clear communication of prototype limits.",
      solutionSummary:
        "DriveGuard authenticates drivers using face recognition with randomized liveness checks and encrypted biometric storage, fuses weighted fatigue, attention, and phone-activity cues into an adaptive risk score, issues risk-based alerts, offers a parked-only head-controlled break game, and logs session analytics.",
      architecture: [
        {
          step: "01",
          title: "Identity & Liveness Gate",
          detail: "Face authentication with randomized liveness verification and encrypted biometric storage before monitoring starts.",
        },
        {
          step: "02",
          title: "Vision Detection Pipeline",
          detail: "OpenCV, MediaPipe landmarks, and YOLO11 object detection track fatigue cues, head pose/attention, and phone activity.",
        },
        {
          step: "03",
          title: "Weighted Risk & Alerts",
          detail: "Combines fatigue (0.45), attention (0.35), and phone activity (0.20) heuristics into risk-based alerts.",
        },
        {
          step: "04",
          title: "Analytics & Break Mode",
          detail: "React + FastAPI cockpit tracks stream health, session/incident history, and a parked-only head-controlled rest game.",
        },
      ],
      engineeringDecisions: [
        "Gated monitoring behind liveness verification and encrypted biometric storage to protect driver profile data.",
        "Restricted the head-controlled rest game strictly to parked-only sessions.",
        "Backed core backend and pipeline behavior with 109 automated passing tests.",
      ],
      limitations: [
        "Prototype monitoring heuristic only — NOT an accident probability predictor, medical diagnosis tool, or fitness-to-drive certification.",
        "The public GitHub Pages link is a Live Showcase; real-time webcam inference requires local hardware and camera permissions.",
        "Low-light conditions, eyewear glare, or camera occlusion can degrade landmark and phone-detection reliability.",
      ],
    },
  },
  {
    slug: "suvidha",
    title: "SUVIDHA",
    subtitle: "Industrial Intelligence Platform",
    domain: "Multimodal AI / Industrial Web",
    accentColor: "#D97706",
    accentSoft: "#FFFBEB",
    accentBorder: "rgba(217, 119, 6, 0.28)",
    summary:
      "Multilingual voice-to-SOP generation and hybrid RAG for factory operators, integrated with role-based workflows and anomaly analysis.",
    problemSolution:
      "Captures experienced factory floor knowledge into multilingual, operator-ready SOPs while unifying machine capacity sharing, energy tracking, and sound anomaly tools.",
    features: [
      "Multilingual voice-to-SOP generation and hybrid RAG using Gemini & pgvector",
      "Role-based senior and operator factory workflows",
      "Shared machine-capacity marketplace with lifecycle work orders",
      "Sound anomaly analysis and energy/sustainability advisory tools",
    ],
    highlights: [
      "Built multilingual voice-to-SOP generation and hybrid RAG for factory operators using Gemini, React, Node.js and PostgreSQL/pgvector.",
      "Integrated role-based factory workflows, machine-capacity marketplace, sound anomaly analysis and sustainability advisory tools.",
    ],
    metrics: [
      {
        value: "Top 50",
        label: "of 1,500+ submissions",
        qualification: "at Hack Devengers 2.0",
      },
    ],
    stack: [
      "Gemini",
      "React",
      "Node.js",
      "PostgreSQL",
      "pgvector",
      "Hybrid RAG",
    ],
    githubUrl: "https://github.com/atharva-0605/SUVIDHA",
    liveUrl: "https://suvidha-ycbv.onrender.com/",
    liveLabel: "Live App",
    demoVideoUrl: undefined,
    screenshots: [
      {
        src: "/images/projects/suvidha/02_senior_dashboard.png",
        alt: "SUVIDHA senior factory dashboard showing approved procedures, machine listings, utility metrics, and core platform modules.",
        label: "Senior Dashboard",
        width: 1024,
        height: 640,
        isPrimary: true,
      },
      {
        src: "/images/projects/suvidha/01_landing_page.png",
        alt: "SUVIDHA industrial intelligence landing page.",
        label: "Landing Page",
        width: 1024,
        height: 640,
      },
      {
        src: "/images/projects/suvidha/03_knowledge_hub.png",
        alt: "SUVIDHA AI knowledge hub for voice-to-SOP workflows.",
        label: "Knowledge Hub",
        width: 1024,
        height: 640,
      },
      {
        src: "/images/projects/suvidha/04_capacity_marketplace.png",
        alt: "SUVIDHA shared machine capacity marketplace.",
        label: "Capacity Marketplace",
        width: 1024,
        height: 640,
      },
      {
        src: "/images/projects/suvidha/05_sustainability_advisor.png",
        alt: "SUVIDHA sustainability and energy advisory tool.",
        label: "Sustainability Advisor",
        width: 1024,
        height: 640,
      },
      {
        src: "/images/projects/suvidha/06_operator_training.png",
        alt: "SUVIDHA operator training interface.",
        label: "Operator Training",
        width: 1024,
        height: 640,
      },
    ],
    featuredOrder: 4,
    caseStudy: {
      overview:
        "SUVIDHA is an industrial intelligence platform selected among the Top 50 of 1,500+ submissions at Hack Devengers 2.0. It unites multilingual voice-to-SOP generation, hybrid RAG, shared machine capacity booking, sound anomaly analysis, and sustainability advisory tools.",
      problemStatement:
        "Small and mid-sized factories lose critical tribal knowledge when senior operators leave, face language barriers across shop-floor SOPs, and often lack lightweight tools for idle machine capacity and utility visibility.",
      solutionSummary:
        "Built with Gemini, React, Node.js, and PostgreSQL/pgvector, SUVIDHA lets senior operators record shop-floor knowledge into structured multilingual procedures for approval, gives operators searchable hybrid RAG training support, manages shared machine-capacity slots, and tracks energy metrics.",
      architecture: [
        {
          step: "01",
          title: "Role-Based Factory Workspaces",
          detail: "Separate Senior and Operator views govern procedure approval, training, and administration.",
        },
        {
          step: "02",
          title: "Voice-to-SOP & Hybrid RAG",
          detail: "Gemini converts multilingual voice recordings into structured SOPs indexed in PostgreSQL/pgvector.",
        },
        {
          step: "03",
          title: "Capacity Marketplace",
          detail: "Allows factories to list available machine slots, book production capacity, and track lifecycle work orders.",
        },
        {
          step: "04",
          title: "Anomaly & Sustainability Tools",
          detail: "Integrates sound anomaly analysis with utility usage tracking and sustainability recommendations.",
        },
      ],
      engineeringDecisions: [
        "Split workflows into Senior (approval/management) and Operator (guided execution/training) roles to match real shop-floor responsibilities.",
        "Stored procedures alongside vector embeddings in PostgreSQL/pgvector to keep relational approvals and hybrid RAG in one datastore.",
        "Unified knowledge transfer, capacity sharing, and energy tracking under one modular workspace.",
      ],
      limitations: [
        "Showcased utility metrics and sample company profiles in screenshots represent synthetic demo data.",
        "Hosted Render instance may experience brief cold-start delay on initial load.",
      ],
    },
  },
] as const;

export function getProjectBySlug(slug: string): ProjectItem | undefined {
  return PROJECTS.find((project) => project.slug === slug);
}

export function getPrimaryScreenshot(
  project: ProjectItem,
): ProjectScreenshot | undefined {
  return (
    project.screenshots.find((shot) => shot.isPrimary) ?? project.screenshots[0]
  );
}

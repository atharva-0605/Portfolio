/**
 * Centralized, verified portfolio data for Atharva Pawar.
 *
 * Source of truth: verified resume, inspected certificates/photos, and
 * confirmed conversation requirements.
 *
 * Rules:
 * - Course-based training is kept strictly under Certifications (never Experience).
 * - No invented dates, metrics, testimonials, or unverified verification URLs.
 * - Phone number intentionally omitted until explicitly approved.
 * - Assets containing third-party emails, pass IDs, or barcodes are held back
 *   from public display until sanitized or explicitly approved.
 */

export interface SocialLink {
  id: "github" | "linkedin" | "email";
  label: string;
  value: string;
  href: string;
}

export interface EducationItem {
  id: string;
  institution: string;
  location?: string;
  degree: string;
  period: string;
  grade?: string;
  description: string;
  coursework?: readonly string[];
}

export interface SkillCategory {
  id: string;
  title: string;
  shortLabel: string;
  summary: string;
  skills: readonly string[];
  bentoSpan?: "wide" | "normal";
}

export interface EvidenceAsset {
  src: string;
  type: "image" | "pdf";
  label: string;
  alt: string;
}

export interface AchievementItem {
  id: string;
  title: string;
  statusLabel: string;
  organization: string;
  date?: string;
  highlight: string;
  description: string;
  relatedArtifact?: string;
  evidence?: EvidenceAsset;
}

export interface LeadershipItem {
  id: string;
  title: string;
  role: string;
  organization?: string;
  period?: string;
  description: string;
  statusNote?: string;
  photo?: {
    src: string;
    alt: string;
    caption: string;
  };
  certificate?: EvidenceAsset;
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  date: string;
  type: string;
  pdfPath: string;
  certificateCode?: string;
  verificationUrl?: string;
  note?: string;
  accentColor: string;
  accentSoft: string;
}

export interface PortfolioAssets {
  profileImage?: string;
  resumePdfUrl?: string;
}

export type FocusDomainId = "ai-nlp" | "data-ml" | "computer-vision" | "fullstack";

export interface FocusDomain {
  id: FocusDomainId;
  label: string;
  shortLabel: string;
  color: string;
  description: string;
  keyTech: readonly string[];
}

export interface HeroHighlight {
  value: string;
  label: string;
  detail: string;
}

export interface AboutPillar {
  title: string;
  description: string;
}

export const SITE_META = {
  title: "Atharva Pawar — Portfolio",
  shortTitle: "AP — Intelligent Systems",
  concept: "AP — Intelligent Systems",
  author: "Atharva Pawar",
  description:
    "Portfolio of Atharva Pawar, an Artificial Intelligence & Data Science undergraduate building applied AI, RAG, computer vision, and full-stack software systems.",
  keywords: [
    "Atharva Pawar",
    "AI Engineer",
    "Full-Stack Developer",
    "Intelligent Systems",
    "RAG",
    "Computer Vision",
    "Mumbai",
  ] as const,
} as const;

export const PERSONAL_INFO = {
  name: "Atharva Pawar",
  initials: "AP",
  concept: "AP — Intelligent Systems",
  role: "AI & Full-Stack Engineering Student",
  location: "Mumbai, Maharashtra",
  email: "atharvapawar0605@gmail.com",
  githubHandle: "atharva-0605",
  githubUrl: "https://github.com/atharva-0605",
  linkedinUrl: "https://www.linkedin.com/in/atharva-pawar-16819b371/",
} as const;

export const PORTFOLIO_ASSETS: PortfolioAssets = {
  profileImage: "/images/profile/profile.png",
  resumePdfUrl: "/resume/Atharva-Pawar-Resume.pdf",
};

export const SOCIAL_LINKS: readonly SocialLink[] = [
  {
    id: "github",
    label: "GitHub",
    value: "atharva-0605",
    href: PERSONAL_INFO.githubUrl,
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    value: "atharva-pawar-16819b371",
    href: PERSONAL_INFO.linkedinUrl,
  },
  {
    id: "email",
    label: "Email",
    value: PERSONAL_INFO.email,
    href: `mailto:${PERSONAL_INFO.email}`,
  },
] as const;

export const FOCUS_DOMAINS: readonly FocusDomain[] = [
  {
    id: "ai-nlp",
    label: "Artificial Intelligence & NLP",
    shortLabel: "AI & NLP",
    color: "#4F46E5",
    description:
      "Cited RAG pipelines, document intelligence with DistilBERT, and approval-gated LangGraph / Google ADK workflows.",
    keyTech: ["DistilBERT", "RAG", "LangGraph", "Gemini API"],
  },
  {
    id: "data-ml",
    label: "Data Science & Machine Learning",
    shortLabel: "Data & ML",
    color: "#059669",
    description:
      "Automated profiling, cleaning, forecasting, clustering, and conversational analytics powered by Python and PostgreSQL.",
    keyTech: ["PyTorch", "scikit-learn", "Pandas", "pgvector"],
  },
  {
    id: "computer-vision",
    label: "Computer Vision",
    shortLabel: "Vision",
    color: "#2563EB",
    description:
      "Real-time fatigue, distraction, and phone detection with face authentication, liveness checks, and OCR pipelines.",
    keyTech: ["OpenCV", "MediaPipe", "YOLO11", "Tesseract"],
  },
  {
    id: "fullstack",
    label: "Full-Stack Engineering",
    shortLabel: "Full-Stack",
    color: "#D97706",
    description:
      "Role-based FastAPI, React, Next.js, and Node.js systems with WebSockets, encrypted storage, and automated test suites.",
    keyTech: ["FastAPI", "React", "Next.js", "PostgreSQL"],
  },
] as const;

export const HERO_HIGHLIGHTS: readonly HeroHighlight[] = [
  {
    value: "9.1/10",
    label: "B.Tech CGPA",
    detail: "DMCE, Mumbai University",
  },
  {
    value: "4",
    label: "Featured Projects",
    detail: "AI, RAG, Vision & Web",
  },
  {
    value: "Top 50",
    label: "Hack Devengers 2.0",
    detail: "of 1,500+ submissions",
  },
] as const;

export const ABOUT_CONTENT = {
  eyebrow: "About Me",
  headline: "Engineering AI from research pipelines to usable software.",
  paragraphs: [
    "I'm an Artificial Intelligence and Data Science undergraduate at Datta Meghe College of Engineering, Mumbai University, focused on turning machine learning models and agentic workflows into dependable, human-centered web products.",
    "Across document privacy, workspace-isolated analytics, real-time driver safety, and multilingual industrial tooling, I enjoy owning the full engineering loop — from data modeling, OCR, and retrieval pipelines to clean APIs, role-based access, and responsive interfaces.",
  ],
  academicNote:
    "Previously completed Higher Secondary Education in Science stream at B.N. Bandodkar College (2022–2024) and currently pursuing B.Tech. in AI & Data Science (Expected June 2028) with core coursework in DSA, DBMS, Operating Systems, OOP, and Machine Learning.",
  currentFocus:
    "Selected as Contributor and Project Admin for Elite Coders Winter of Code 2027 (ECWoC'27), with an active focus on open-source contributions, agentic AI workflows, and production-grade web architecture.",
  pillars: [
    {
      title: "Applied AI & RAG",
      description:
        "Document classification, hybrid PII redaction, pgvector retrieval with citations, and approval-gated agent workflows.",
    },
    {
      title: "Computer Vision & OCR",
      description:
        "Real-time monitoring with OpenCV, MediaPipe, and YOLO11 alongside liveness checks and OCR text extraction.",
    },
    {
      title: "Full-Stack Delivery",
      description:
        "Typed FastAPI, Node.js, React, and Next.js systems backed by PostgreSQL, RBAC, and automated test suites.",
    },
  ] as readonly AboutPillar[],
} as const;

export const EDUCATION: readonly EducationItem[] = [
  {
    id: "dmce",
    institution: "Datta Meghe College of Engineering, Mumbai University",
    location: "Airoli, Navi Mumbai",
    degree: "B.Tech. in Artificial Intelligence and Data Science",
    period: "Expected June 2028",
    grade: "CGPA: 9.1/10.0",
    description:
      "Undergraduate degree specializing in applied AI, machine learning systems, database engineering, and full-stack software development.",
    coursework: [
      "Data Structures & Algorithms",
      "DBMS",
      "Operating Systems",
      "OOP",
      "Machine Learning",
    ],
  },
  {
    id: "bnb",
    institution: "B.N. Bandodkar College",
    degree: "Higher Secondary Education — Science Stream",
    period: "2022–2024",
    description:
      "Built core foundations in mathematics, physics, and analytical problem solving prior to undergraduate engineering studies.",
  },
] as const;

export const SKILL_CATEGORIES: readonly SkillCategory[] = [
  {
    id: "languages",
    title: "Programming Languages",
    shortLabel: "Languages",
    summary: "Typed application logic, systems fundamentals, and SQL querying.",
    bentoSpan: "wide",
    skills: [
      "Python",
      "SQL",
      "JavaScript",
      "TypeScript",
      "C++",
      "C",
      "HTML5",
      "CSS3",
    ],
  },
  {
    id: "ml-nlp",
    title: "Machine Learning & NLP",
    shortLabel: "ML & NLP",
    summary: "Model training, transformers, classification, and embeddings.",
    bentoSpan: "normal",
    skills: [
      "scikit-learn",
      "PyTorch",
      "Hugging Face Transformers",
      "DistilBERT",
      "SentenceTransformers",
    ],
  },
  {
    id: "computer-vision-ocr",
    title: "Computer Vision & OCR",
    shortLabel: "Vision & OCR",
    summary: "Real-time detection, landmarks, inference, and PDF parsing.",
    bentoSpan: "normal",
    skills: ["OpenCV", "MediaPipe", "YOLO", "ONNX", "Tesseract", "PyMuPDF"],
  },
  {
    id: "generative-agentic-ai",
    title: "Generative & Agentic AI",
    shortLabel: "GenAI & Agents",
    summary: "Cited RAG, LLM APIs, and stateful multi-step orchestration.",
    bentoSpan: "wide",
    skills: [
      "Gemini API",
      "Groq API",
      "RAG",
      "LangChain",
      "LangGraph",
      "Google ADK",
    ],
  },
  {
    id: "web-apis",
    title: "Web & APIs",
    shortLabel: "Web & APIs",
    summary: "Modern React frontends, backend APIs, and real-time sockets.",
    bentoSpan: "wide",
    skills: [
      "FastAPI",
      "React",
      "Streamlit",
      "Node.js",
      "Express.js",
      "Next.js",
      "REST APIs",
      "WebSockets",
    ],
  },
  {
    id: "data-databases",
    title: "Data & Databases",
    shortLabel: "Data & DB",
    summary: "Analytical dataframes, relational storage, and vector search.",
    bentoSpan: "normal",
    skills: [
      "Pandas",
      "NumPy",
      "SciPy",
      "PostgreSQL",
      "pgvector",
      "SQLite",
      "MongoDB",
      "Supabase",
    ],
  },
  {
    id: "orm-security",
    title: "ORM & Security",
    shortLabel: "ORM & Security",
    summary: "Schema migrations, token authentication, and role isolation.",
    bentoSpan: "normal",
    skills: ["SQLAlchemy", "Alembic", "Prisma", "JWT", "RBAC"],
  },
  {
    id: "tools-deployment",
    title: "Tools & Deployment",
    shortLabel: "Tools & DevOps",
    summary: "Version control, containers, automated testing, and hosting.",
    bentoSpan: "wide",
    skills: [
      "Git",
      "GitHub",
      "Docker",
      "Render",
      "Vercel",
      "pytest",
      "Vite",
      "Tailwind CSS",
    ],
  },
] as const;

export const ACHIEVEMENTS: readonly AchievementItem[] = [
  {
    id: "confluence-2",
    title: "Confluence 2.0 Hackathon",
    statusLabel: "Selected · Top 100",
    organization: "The Helper — International Innovation Hackathon",
    date: "25–28 June 2026",
    highlight: "Top 100 of 1,000+ participants",
    description:
      "Recognized with a Certificate of Appreciation as a Top 100 Participant at Confluence 2.0 — International Innovation Hackathon.",
    evidence: {
      src: "/images/achievements/Confluence Hackathon.pdf",
      type: "pdf",
      label: "View Certificate (PDF)",
      alt: "Confluence 2.0 International Innovation Hackathon Certificate of Appreciation awarded to Atharva Pawar as a Top 100 Participant.",
    },
  },
  {
    id: "hack-devengers-2",
    title: "Hack Devengers 2.0",
    statusLabel: "Shortlisted · Top 50",
    organization: "Team Devengers · .xyz · Unstop · MLH",
    highlight: "Top 50 of 1,500+ submissions",
    description:
      "Selected among the Top 50 projects of 1,500+ submissions for SUVIDHA, an industrial intelligence platform built for factory operators.",
    relatedArtifact: "SUVIDHA",
    evidence: {
      src: "/images/achievements/Hack Devengers Hackathon.jpg",
      type: "image",
      label: "Preview Certificate",
      alt: "Hack Devengers 2.0 Certificate of Achievement recognizing Atharva Pawar among the Top 50 projects.",
    },
  },
  {
    id: "gemini-4-idea-sprints",
    title: "Google Gemini 4 Idea Sprints",
    statusLabel: "Shortlisted · Road to MVP",
    organization: "Google DeepMind & Google Cloud · Coditas, Pune",
    date: "17–19 December 2026",
    highlight: "Selected for Road to MVP",
    description:
      "Idea pitch shortlisted for Gemini 4 Sprints (Road to MVP at Coditas, Pune), where ShramShield AI was built.",
    relatedArtifact: "ShramShield AI",
  },
] as const;

export const LEADERSHIP: readonly LeadershipItem[] = [
  {
    id: "ecwoc-2027",
    title: "Elite Coders Winter of Code 2027",
    role: "Selected Contributor & Project Admin",
    organization: "ECWoC'27",
    period: "2027",
    description:
      "Selected as both Contributor and Project Admin for ECWoC'27, with an active focus on open-source contributions as a Contributor.",
    statusNote: "Active focus on contributing",
  },
  {
    id: "beyond-bytes-4",
    title: "Beyond Bytes 4.0",
    role: "Workshop Instructor & Speaker",
    organization: "SHAIDS · DMCE, Airoli",
    period: "2 September 2026",
    description:
      "Led a live coding workshop covering AI tools, chat automation, and smart AI workflows for students as part of SHAIDS DMCE.",
    // Note: actual filenames on disk are interchanged — mapped accurately by content!
    photo: {
      src: "/images/leadership/Beyond Bytes 4.0 certificate.jpeg",
      alt: "Atharva Pawar speaking and leading live coding on AI coding assistants at Beyond Bytes 4.0, DMCE.",
      caption: "Leading the live session at Beyond Bytes 4.0, DMCE",
    },
    certificate: {
      src: "/images/leadership/Beyond Bytes 4.0 workshop instructor photograph.jpeg",
      type: "image",
      label: "Preview Speaker Certificate",
      alt: "Certificate of Appreciation from Datta Meghe College of Engineering (SHAIDS) recognizing Atharva Pawar as Speaker at Beyond Bytes on 2nd September 2026.",
    },
  },
  {
    id: "shaids-committee",
    title: "Technical Committee",
    role: "Core Technical Committee Member",
    organization: "SHAIDS · DMCE",
    description:
      "Contributes to organizing technical events, workshops, and peer mentoring initiatives within the Student's Hive of Artificial Intelligence & Data Science.",
  },
] as const;

/**
 * Five verified course & workshop certificates extracted directly from PDF contents.
 */
export const CERTIFICATIONS: readonly CertificationItem[] = [
  {
    id: "agile-enterprise-delivery",
    title: "Foundations for Agile Enterprise Delivery Course",
    issuer: "Simplilearn SkillUP",
    date: "10 July 2026",
    type: "Course Completion",
    pdfPath: "/images/certificates/Agile Course.pdf",
    certificateCode: "10452934",
    accentColor: "#4F46E5",
    accentSoft: "#EEF2FF",
  },
  {
    id: "genai-data-analytics",
    title: "GenAI Powered Data Analytics Job Simulation",
    issuer: "Tata · Forage",
    date: "10 June 2026",
    type: "Job Simulation",
    pdfPath: "/images/certificates/GenAi Data Analytics Course.pdf",
    note: "Practical tasks in EDA, risk profiling, AI delinquency prediction, and data storytelling.",
    accentColor: "#2563EB",
    accentSoft: "#EFF6FF",
  },
  {
    id: "power-bi-workshop",
    title: "PowerBI Workshop",
    issuer: "OfficeMaster",
    date: "29 June 2025",
    type: "Workshop Completion",
    pdfPath: "/images/certificates/Power BI Workshop.pdf",
    note: "Hands-on workshop focused on building interactive AI-assisted dashboards in Power BI.",
    accentColor: "#D97706",
    accentSoft: "#FFFBEB",
  },
  {
    id: "intro-ms-excel",
    title: "Introduction to MS Excel",
    issuer: "Simplilearn SkillUP (Powered by Microsoft)",
    date: "27 June 2025",
    type: "Course Completion",
    pdfPath: "/images/certificates/Microsoft MS Excel Course.pdf",
    certificateCode: "8529396",
    note: "Acknowledges completion of Microsoft coursework on the Simplilearn portal; not an official Microsoft certification.",
    accentColor: "#059669",
    accentSoft: "#ECFDF5",
  },
  {
    id: "array-mastery-bootcamp",
    title: "Array Mastery : Crack Array Puzzles Like a Pro",
    issuer: "DevTown × GDG On Campus, VIT-AP",
    date: "24 June 2025",
    type: "Bootcamp & Project",
    pdfPath: "/images/certificates/Array Mastery Bootcamp (Google).pdf",
    verificationUrl: "https://cert.devtown.in/verify/Z2fHacz",
    accentColor: "#0284C7",
    accentSoft: "#E0F2FE",
  },
] as const;

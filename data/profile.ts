export interface ResumeItem {
  id: string;
  label: string;
  shortLabel: string;
  description: string;
  href: string;
  updated: string;
}

export interface ExperienceWorkstream {
  name: string;
  context: string;
  stack: string[];
  highlights: string[];
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  location: string;
  duration: string;
  type: string;
  summary: string;
  workstreams?: ExperienceWorkstream[];
  highlights?: string[];
  stack: string[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  location: string;
  duration: string;
  cgpa: string;
  coursework: string[];
}

export interface CertificationItem {
  name: string;
  issuer: string;
  date: string;
  detail: string;
  badge?: string;
  link?: string;
}

export interface TrackPillar {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  description: string;
  highlights: string[];
}

export const profile = {
  name: "Kiran Pallathu",
  firstName: "Kiran",
  role: "Software, AI/ML & Cloud Engineer",
  statusLabel: "Open to Full-Stack, AI/ML & DevOps Roles",
  headline: "Building reliable software, AI agents, & cloud infrastructure.",
  bio: "CS graduate and Web Developer Intern at Medowa Globals working across full-stack web engineering, LLM & automation workflows, and AWS/GCP containerized deployments.",
  description:
    "B.Tech Computer Science graduate (College of Engineering Chengannur, 2026) with hands-on experience shipping Django & Next.js platforms, hardening backend security, orchestrating PostGIS/Redis/Qdrant services with Docker Compose, building n8n & OpenClaw agent workflows, and deploying containerized workloads on AWS and Google Cloud.",
  interests: [
    "Full-Stack Systems",
    "AI / ML & LLMs",
    "Agentic Automation",
    "Cloud & DevOps",
    "Security Hardening",
  ],
  openTo: [
    "Software / Full-Stack Developer",
    "AI / ML & Automation Engineer",
    "DevOps / Cloud / Platform (Entry-Level)",
  ],
  languages: [
    { name: "English", level: "Professional" },
    { name: "Malayalam", level: "Native" },
  ],
  currentlyLearning: [
    "Terraform (IaC)",
    "Advanced CI/CD Pipelines",
    "Production Kubernetes",
    "Monitoring & Observability",
  ],
  contact: {
    email: "kiranpallathu1@gmail.com",
    linkedin: "https://www.linkedin.com/in/kiran-pallathu-8473a5410",
    github: "https://github.com/k140n",
    location: "Thiruvalla, Kerala, India",
    portfolioUrl: "http://16.4.46.119/",
  },
  resumes: [
    {
      id: "software",
      label: "Software & Full-Stack Resume",
      shortLabel: "Full-Stack / CS",
      description: "Python, Django, Next.js, TypeScript, REST APIs, PostgreSQL & AWS",
      href: "/resumes/kiran-pallathu-software.pdf",
      updated: "Nov 2026",
    },
    {
      id: "aiml",
      label: "AI / ML & Automation Resume",
      shortLabel: "AI / ML & Agents",
      description: "LLMs, HuggingFace, Ollama, Qdrant, Scikit-learn, n8n & OpenClaw",
      href: "/resumes/kiran-pallathu-aiml.pdf",
      updated: "Dec 2026",
    },
    {
      id: "devops",
      label: "DevOps & Cloud Resume",
      shortLabel: "DevOps & Cloud",
      description: "AWS (EC2, ECR, S3), GCP, Docker, Kubernetes (kOps), Linux & Security",
      href: "/resumes/kiran-pallathu-devops.pdf",
      updated: "Dec 2026",
    },
  ] as ResumeItem[],
  resumeUrl: "/resume.pdf",
  stats: [
    { value: "Oct 2026", label: "Current Internship · Medowa Globals" },
    { value: "AWS & GCP", label: "EC2, ECR, S3, kOps & Compute Engine" },
    { value: "7.49", label: "B.Tech CSE CGPA · CE Chengannur" },
    { value: "3 Tracks", label: "Full-Stack · AI/ML · DevOps & Cloud" },
  ],
  pillars: [
    {
      id: "fullstack",
      index: "01",
      title: "Full-Stack & Backend Systems",
      subtitle: "Django · DRF · Next.js 16 · PostgreSQL",
      description:
        "Shipping multilingual marketplaces, ERP systems, payment & logistics integrations (Razorpay, Shiprocket, India Post DIGIPIN), and responsive React/Next.js interfaces.",
      highlights: [
        "Django 5.1/5.2, DRF & GeoDjango",
        "Next.js 16, React, TypeScript & Tailwind CSS",
        "Google OAuth 2.0, JWT & Brevo TLS SMTP",
        "Role-isolated PostgreSQL & PostGIS schemas",
      ],
    },
    {
      id: "aiml",
      index: "02",
      title: "AI / ML, LLMs & Automation",
      subtitle: "HuggingFace · Ollama · Qdrant · n8n",
      description:
        "Integrating local and API-based LLMs into production-style software with vector retrieval, response validation, failure-case evaluation, and containerized agent workflows.",
      highlights: [
        "Semantic retrieval with Qdrant vector DB",
        "Prompt engineering & output validation pipelines",
        "n8n webhooks & OpenClaw multi-model routing",
        "Pandas, NumPy, Scikit-learn & EDA workflows",
      ],
    },
    {
      id: "devops",
      index: "03",
      title: "Cloud, DevOps & Security",
      subtitle: "AWS · GCP · Docker · Kubernetes",
      description:
        "Containerizing multi-service stacks with healthchecks and multi-stage builds, deploying to EC2 and Compute Engine, running kOps clusters, and closing backend vulnerabilities.",
      highlights: [
        "Docker multi-stage builds & Compose orchestration",
        "AWS EC2, ECR, S3, Auto Scaling & GCP VMs",
        "Kubernetes (kOps, Minikube, kubectl) & Linux ops",
        "Open Redirect, IDOR, OTP timing & KYC hardening",
      ],
    },
  ] as TrackPillar[],
  experience: [
    {
      id: "medowa-globals",
      role: "Web Developer Intern",
      company: "Medowa Globals",
      location: "Technopark, Kerala",
      duration: "Oct 2026 – Present",
      type: "Internship",
      summary:
        "Contributing across full-stack product engineering, cloud deployment, container orchestration, and application security on two active platforms.",
      stack: [
        "Django 5.1/5.2",
        "DRF",
        "GeoDjango",
        "Next.js 16",
        "PostgreSQL",
        "PostGIS",
        "Redis",
        "Docker Compose",
        "AWS EC2",
        "GCP",
        "Security Hardening",
      ],
      workstreams: [
        {
          name: "KeraNivas — Real Estate Marketplace",
          context: "GCP Compute Engine · Docker Compose · Multilingual (EN / ML / HI)",
          stack: ["Django 5.1", "DRF", "Next.js 16", "PostGIS 16", "Redis 7", "GeoDjango"],
          highlights: [
            "Orchestrated PostGIS (16-3.4-alpine on port 5433 to prevent host collision) and Redis (7-alpine) with persistent volumes, restart policies, and native healthchecks (pg_isready, redis-cli ping) on a GCP VM.",
            "Built and refined full-stack features including seller KYC review workflows, admin-managed sponsored ad slots & listing caps, related-listing discovery, and responsive editorial UI across desktop and mobile.",
            "Diagnosed ALLOWED_HOSTS, CORS_ALLOWED_ORIGINS, LAN binding, and Next.js .env.local precedence issues; verified releases via Django system checks, unit tests, and TypeScript checks (tsc --noEmit).",
          ],
        },
        {
          name: "RuralConnect / PostKart — Marketplace & Logistics",
          context: "AWS EC2 (Ubuntu 24.04) · Security Audit · Payments & Shipping",
          stack: ["Django 5.2", "PostgreSQL", "Gunicorn", "Razorpay", "Shiprocket", "DIGIPIN"],
          highlights: [
            "Deployed Django 5.2 + PostgreSQL on AWS EC2 inside a Python 3.12 venv; pruned 416 Conda entries from requirements.txt down to core runtime packages (incl. Gunicorn), fixed PostgreSQL 15+ public schema privileges, configured Security Groups, and synced 17 products/media via dumpdata/loaddata and Git.",
            "Hardened security: built security_utils.py (url_has_allowed_host_and_scheme) blocking Open Redirects, closed order IDOR (@login_required + ownership checks), removed UPI payment spoofing, gated KYC files (Cache-Control: private, no-store), and fixed OTP timing attacks (secrets.compare_digest), verified with RequestFactory.",
            "Consolidated nested Git repos into k140n/ruralconnect-server-aws with strict .gitignore hygiene, isolated conflicting schemas with pg_roles, and built idempotent management commands (expire_boosts, process_loyalty_maturity).",
            "Integrated Google OAuth 2.0, Brevo TLS SMTP, Razorpay, Shiprocket multi-courier tracking, India Post DIGIPIN GPS addressing, and return/QC flows; authored a LaTeX AMC plan (P1–P3 SLAs, backups) and Scope of Work.",
          ],
        },
      ],
    },
    {
      id: "vinayaka-seals",
      role: "AI & Backend Software Developer",
      company: "Vinayaka Seals",
      location: "Mavelikara, Kerala",
      duration: "Jun 2025 – Apr 2026",
      type: "Academic Project · Team of 4",
      summary:
        "Built a custom Enterprise Resource Planning (ERP) and order management system for a manufacturing business, integrating a local AI chatbot and containerized multi-service backend.",
      stack: [
        "Python",
        "Django",
        "PostgreSQL",
        "Redis",
        "Qdrant",
        "Ollama",
        "HuggingFace Transformers",
        "Docker Compose",
      ],
      highlights: [
        "Engineered backend workflows for ERP, inventory, and order management using Python and Django within a 4-member team.",
        "Integrated local LLM pipelines via HuggingFace Transformers and Ollama alongside PostgreSQL, Redis caching, and Qdrant vector DB for semantic context retrieval and conversation logging.",
        "Applied prompt engineering, model selection, response validation, and failure-case analysis to improve output reliability across edge-case inputs.",
        "Containerized the multi-service architecture with Docker Compose (networking, persistent volumes, env config) and authored Python automation scripts for system logging.",
      ],
    },
  ] as ExperienceItem[],
  education: [
    {
      degree: "B.Tech in Computer Science and Engineering",
      institution: "College of Engineering Chengannur",
      location: "Kerala, India",
      duration: "2022 – Apr 2026",
      cgpa: "7.49",
      coursework: [
        "Data Structures & Algorithms",
        "Operating Systems",
        "Computer Networks",
        "DBMS",
        "Software Engineering",
      ],
    },
  ] as EducationItem[],
  certifications: [
    {
      name: "Certified Specialist in AI/ML",
      issuer: "ICT Academy of Kerala",
      date: "Nov 2026 – Present",
      badge: "Ongoing · 6 Months",
      detail:
        "Specialized hands-on training in Artificial Intelligence, machine learning algorithms, tooling, and applied model development.",
    },
    {
      name: "Developing a Learning Mindset in the Age of AI",
      issuer: "LinkedIn Learning",
      date: "Oct 2026",
      detail:
        "Continuous learning strategies and adaptive workflows for modern AI-assisted software engineering.",
      link: "https://www.linkedin.com/learning/certificates/660211639e31850ce6bce48040b7f02c3422a84a3f6d440cd7c478ad6e207250",
    },
    {
      name: "The Joy of Computing using Python",
      issuer: "NPTEL (IIT Madras)",
      date: "2025",
      badge: "Elite · 79%",
      detail:
        "Python programming, computational thinking, and algorithmic problem-solving.",
    },
    {
      name: "Data Structures and Algorithms Training",
      issuer: "IIT Bombay (Mood Indigo) × Corizo",
      date: "2024",
      detail:
        "Structured training in data structures, algorithmic problem-solving, and time/space complexity analysis.",
    },
  ] as CertificationItem[],
};

export type ProjectCategory = "All" | "DevOps & Cloud" | "AI / ML" | "Full-Stack";

export type ProjectDiagramKey =
  | "keranivas"
  | "ruralconnect"
  | "vinayaka"
  | "kops-cluster"
  | "portfolio-aws"
  | "ai-agents"
  | "foodvision";

export interface Project {
  id: string;
  title: string;
  subtitle: string;
  year: string;
  role: string;
  category: Exclude<ProjectCategory, "All">;
  tags: string[];
  description: string;
  techStack: string[];
  diagram: ProjectDiagramKey;
  githubUrl?: string;
  liveUrl?: string;
  repoLabel?: string;
  featured: boolean;
  details: {
    problem: string;
    solution: string;
    keyFeatures: string[];
    architecture: string;
    challenges: string;
    learnings: string;
  };
}

export interface SecondaryRepo {
  name: string;
  description: string;
  stack: string[];
  githubUrl: string;
}

export const projects: Project[] = [
  {
    id: "keranivas",
    title: "KeraNivas",
    subtitle: "Multilingual Kerala Real Estate Platform",
    year: "2026",
    role: "Web Developer Intern · Medowa Globals",
    category: "Full-Stack",
    tags: ["Full-Stack", "DevOps & Cloud"],
    description:
      "Multi-user property marketplace (English, Malayalam, Hindi) running Django 5.1/DRF, GeoDjango, Next.js 16, PostGIS 16, and Redis 7 orchestrated with Docker Compose on a Google Cloud VM.",
    techStack: [
      "Next.js 16",
      "Django 5.1",
      "DRF",
      "PostGIS 16",
      "Redis 7",
      "Docker Compose",
      "GCP",
    ],
    diagram: "keranivas",
    featured: true,
    details: {
      problem:
        "Kerala's property market spans residential, land, rental, commercial, and tower projects across 14 districts with multilingual users, mixed agent/owner roles, and strict verification and listing-limit rules.",
      solution:
        "Contributed across the full Django 5.1/DRF + GeoDjango backend and Next.js 16 frontend: built seller KYC workflows, admin-controlled sponsored ads and listing caps, related-listing discovery, responsive editorial UI, and Docker Compose orchestration on GCP.",
      keyFeatures: [
        "Containerized PostGIS (16-3.4-alpine on port 5433) and Redis (7-alpine) with persistent volumes, restart policies, and native healthchecks (pg_isready, redis-cli ping)",
        "Multilingual UI (English, Malayalam, Hindi) with responsive mobile/desktop layouts and an editorial architectural design system",
        "Seller KYC document submission, review states, and per-user listing-limit overrides managed from the admin panel",
        "Configurable sponsored ad slots, tower/project lister attribution, and related-listing discovery endpoints",
        "Verified releases with Django system checks, unit tests, and TypeScript checks (tsc --noEmit)",
      ],
      architecture:
        "Next.js 16 frontend consuming Django 5.1 / DRF + GeoDjango APIs backed by containerized PostGIS 16 (spatial indexing on port 5433) and Redis 7 (caching/broker) deployed on a Google Cloud Compute Engine VM.",
      challenges:
        "Resolving host PostgreSQL port collisions, LAN mobile-testing bindings, ALLOWED_HOSTS / CORS_ALLOWED_ORIGINS mismatches, Next.js .env.local precedence bugs, and keeping listings in sync across local dev and the GCP VM.",
      learnings:
        "Gained practical discipline running stateful Docker Compose services with real healthchecks, debugging cross-origin env precedence, and crafting restrained, non-generic editorial interfaces.",
    },
  },
  {
    id: "ruralconnect-postkart",
    title: "RuralConnect / PostKart",
    subtitle: "Hardened E-Commerce & Logistics Platform",
    year: "2026",
    role: "Web Developer Intern · Medowa Globals",
    category: "Full-Stack",
    tags: ["Full-Stack", "DevOps & Cloud"],
    description:
      "Django 5.2 + PostgreSQL marketplace deployed on AWS EC2 (Ubuntu 24.04) with end-to-end security hardening, Google OAuth 2.0, Razorpay, Shiprocket multi-courier tracking, and India Post DIGIPIN addressing.",
    techStack: [
      "Django 5.2",
      "PostgreSQL",
      "AWS EC2",
      "Gunicorn",
      "OAuth 2.0",
      "Razorpay",
      "Shiprocket",
      "DIGIPIN",
    ],
    diagram: "ruralconnect",
    githubUrl: "https://github.com/k140n/ruralconnect-server-aws",
    repoLabel: "k140n/ruralconnect-server-aws",
    featured: true,
    details: {
      problem:
        "Rural artisans needed a secure, publicly reachable marketplace supporting reliable postal addressing, courier shipping, payments, seller KYC, and returns—while migrating cleanly from messy local Conda environments to AWS.",
      solution:
        "Deployed Django 5.2 + PostgreSQL on AWS EC2 (Ubuntu 24.04) in a clean Python 3.12 venv, executed a targeted security audit across auth/payments/KYC, unified nested Git repos into a single clean repository, and shipped logistics, OAuth, and SLA documentation.",
      keyFeatures: [
        "Pruned 416 Conda entries from requirements.txt down to core runtime packages (incl. Gunicorn), fixed PostgreSQL 15+ public schema privileges, configured EC2 Security Groups, and synced 17 products/media via dumpdata/loaddata & Git",
        "Centralized security_utils.py (url_has_allowed_host_and_scheme) blocking Open Redirects, closed order IDOR (@login_required + ownership checks), removed UPI spoofing, gated KYC files (Cache-Control: private, no-store), and fixed OTP timing attacks (secrets.compare_digest)",
        "Integrated Google OAuth 2.0 sign-in, Brevo TLS SMTP for OTPs, Razorpay checkout, Shiprocket multi-courier aggregator, and India Post DIGIPIN GPS-based addressing",
        "Isolated conflicting DB schemas via pg_roles and built idempotent Django commands (expire_boosts, process_loyalty_maturity)",
        "Authored LaTeX Scope of Work and AMC maintenance documentation covering P1–P3 SLAs and backup schedules",
      ],
      architecture:
        "Ubuntu 24.04 EC2 instance behind AWS Security Groups running Django 5.2 (Python 3.12 venv, Gunicorn-ready) with PostgreSQL, external SMTP/OAuth/Razorpay/Shiprocket integrations, and private-cache KYC file gating.",
      challenges:
        "Untangling nested Git repositories without leaking .env secrets, eliminating 400+ extraneous Conda dependencies, isolating conflicting database schemas without losing data, and validating security fixes with Django RequestFactory tests.",
      learnings:
        "Strengthened defensive backend engineering, AWS EC2 Linux administration, PostgreSQL privilege/role isolation, clean dependency hygiene, and translating operational requirements into formal SLA/AMC specs.",
    },
  },
  {
    id: "vinayaka",
    title: "Vinayaka Seals ERP & LLM",
    subtitle: "Enterprise Order System with Local AI Pipeline",
    year: "2025 – 2026",
    role: "AI & Backend Developer · Team of 4",
    category: "AI / ML",
    tags: ["AI / ML", "Full-Stack", "DevOps & Cloud"],
    description:
      "Custom manufacturing ERP and order management platform powered by Django, PostgreSQL, Redis, Qdrant vector DB, and local LLM pipelines (HuggingFace Transformers & Ollama) containerized with Docker Compose.",
    techStack: [
      "Python",
      "Django",
      "Ollama",
      "HuggingFace",
      "Qdrant",
      "PostgreSQL",
      "Redis",
      "Docker Compose",
    ],
    diagram: "vinayaka",
    githubUrl: "https://github.com/k140n/vinayaka-seals",
    repoLabel: "k140n/vinayaka-seals",
    featured: true,
    details: {
      problem:
        "Manufacturing order teams needed a custom ERP alongside an internal AI assistant capable of retrieving structured business context without sending sensitive data to third-party APIs or returning unreliable raw LLM answers.",
      solution:
        "Built a Python/Django ERP in a 4-member team combining PostgreSQL for relational records, Redis for caching, Qdrant for semantic context retrieval, and local LLM inference via HuggingFace Transformers and Ollama with custom validation middleware.",
      keyFeatures: [
        "Multi-LLM local inference pipeline supporting both HuggingFace Transformers and Ollama backends",
        "Semantic context retrieval and conversation logging backed by Qdrant vector DB and PostgreSQL",
        "Prompt engineering, model comparison, response validation, and failure-case analysis to harden output consistency",
        "Multi-service Docker Compose setup managing inter-service networking, persistent volumes, and environment configuration",
        "Python automation scripts for structured system logging and operational diagnostics",
      ],
      architecture:
        "Containerized Django ERP service coordinating PostgreSQL (transactional state), Redis (caching), Qdrant (vector embeddings & context retrieval), and local LLM runners (Ollama / HuggingFace) behind a Python validation layer.",
      challenges:
        "Evaluating edge-case prompts and failure modes across multiple local models while keeping memory usage, container networking, and context latency practical for real-time workflows.",
      learnings:
        "Developed strong foundations in applied RAG pipelines, vector search with Qdrant, multi-container Docker Compose orchestration, and collaborative ERP backend architecture.",
    },
  },
  {
    id: "aws-kops-cluster",
    title: "Multi-Node Kubernetes on AWS",
    subtitle: "kOps Cluster Provisioning & Autoscaling Lab",
    year: "2026",
    role: "Cloud & DevOps Lab",
    category: "DevOps & Cloud",
    tags: ["DevOps & Cloud"],
    description:
      "Provisioned and validated a multi-node Kubernetes cluster in us-east-1a (2× t2.medium) using kOps and Amazon S3 remote state, managing instance groups and inspecting EC2 Auto Scaling via AWS CLI.",
    techStack: ["Kubernetes", "kOps", "AWS EC2", "AWS S3", "Auto Scaling", "kubectl", "AWS CLI"],
    diagram: "kops-cluster",
    featured: true,
    details: {
      problem:
        "Local single-node clusters like Minikube abstract away real cloud networking, state storage, IAM wiring, control-plane/worker separation, and Auto Scaling Groups required in AWS-hosted Kubernetes.",
      solution:
        "Executed an end-to-end cloud cluster lab in us-east-1a using kOps with an Amazon S3 state store, provisioning 2× t2.medium instances, modifying instance group specs, and validating node readiness and autoscaling events through kubectl and AWS CLI.",
      keyFeatures: [
        "Created, updated (update --yes --admin), and validated a multi-node Kubernetes cluster in us-east-1a via kOps",
        "Configured Amazon S3 bucket remote state storage to track cluster configuration declaratively",
        "Inspected and edited control-plane and worker instance groups using kops get/edit ig",
        "Cross-checked underlying EC2 instances and Auto Scaling Group activity directly with the AWS CLI",
      ],
      architecture:
        "kOps CLI reading/writing cluster state to an Amazon S3 bucket, orchestrating control-plane and worker EC2 instance groups (2× t2.medium) managed by AWS Auto Scaling Groups inside us-east-1a.",
      challenges:
        "Coordinating cluster validation checks against EC2/ASG lifecycle timing, verifying IAM permissions and SSH access, and keeping lab infrastructure lean to avoid unnecessary cloud spend.",
      learnings:
        "Bridged the gap between local Minikube experiments and real cloud-backed Kubernetes lifecycle management, strengthening confidence with AWS CLI diagnostics and instance group operations.",
    },
  },
  {
    id: "portfolio-aws",
    title: "Portfolio — AWS CI/CD Deployment",
    subtitle: "Multi-Stage Docker, Amazon ECR, EC2 & GitHub Actions",
    year: "2026",
    role: "Design, Frontend & Infrastructure",
    category: "DevOps & Cloud",
    tags: ["DevOps & Cloud", "Full-Stack"],
    description:
      "This portfolio website: Next.js 16 + TypeScript built with a 3-stage Alpine Docker image, published to Amazon ECR via AWS CLI, deployed to AWS EC2 with GitHub Actions SSH automation, and tested on Minikube.",
    techStack: [
      "Next.js 16",
      "TypeScript",
      "Docker",
      "Amazon ECR",
      "AWS EC2",
      "GitHub Actions",
      "Minikube",
    ],
    diagram: "portfolio-aws",
    githubUrl: "https://github.com/k140n/portfolio-website",
    repoLabel: "k140n/portfolio-website",
    liveUrl: "http://16.4.46.119/",
    featured: true,
    details: {
      problem:
        "Wanted a live, self-hosted portfolio that demonstrates real full-stack craft and production-style container delivery—not just static source code sitting in a repository.",
      solution:
        "Built a Next.js 16 standalone TypeScript app packaged via a 3-stage node:22-alpine Dockerfile (non-root nextjs user), pushed images to Amazon ECR via AWS CLI, wired GitHub Actions (appleboy/ssh-action) for automated EC2 Compose redeploys, and authored Kubernetes Deployment/NodePort Service manifests tested on Minikube.",
      keyFeatures: [
        "3-stage Docker build (deps → builder → minimal non-root runner) using Next.js standalone output",
        "GitHub Actions workflow (.github/workflows/deploy.yml) automating pull, container prune, and Docker Compose rebuild on push to main",
        "Image registry publishing to Amazon ECR and public hosting on AWS EC2 behind Security Group rules",
        "Kubernetes Deployment & NodePort Service manifests with CPU/memory requests & limits tested via Minikube and kubectl",
        "SSH-based server management and container log inspection for runtime troubleshooting",
      ],
      architecture:
        "Push to main triggers GitHub Actions SSH deployment pulling onto Ubuntu EC2 and running Docker Compose (port 80 → 3000), alongside an Amazon ECR image workflow and Minikube Kubernetes manifests (k8s/deployment.yaml, service.yaml).",
      challenges:
        "Managing limited disk space on a small EC2 host during repeated image rebuilds—resolved by adding targeted Docker image and builder pruning in the GitHub Actions deploy script.",
      learnings:
        "Practiced lean multi-stage container builds, non-root runtime security, CI/CD automation via SSH, ECR image tagging, and translating Compose apps into Kubernetes Deployment/Service specs.",
    },
  },
  {
    id: "ai-agent-workflows",
    title: "AI Automation & Agent Workflows",
    subtitle: "n8n, OpenClaw & Multi-Model LLM Orchestration",
    year: "2026",
    role: "AI Automation Developer",
    category: "AI / ML",
    tags: ["AI / ML", "DevOps & Cloud"],
    description:
      "Containerized automation pipelines using n8n webhooks and REST APIs with conditional routing, paired with OpenClaw configured for multi-model LLM routing and aliases on Linux via Docker Compose.",
    techStack: ["n8n", "OpenClaw", "LLMs", "REST APIs", "Webhooks", "Docker Compose", "Linux"],
    diagram: "ai-agents",
    featured: true,
    details: {
      problem:
        "Teams juggling repetitive triage, routing, and notification tasks need reliable, self-hosted automation that can switch between LLM providers without locking workflows to a single model or manual scripting.",
      solution:
        "Built n8n webhook and REST API pipelines implementing conditional routing and automated AI responses, paired with OpenClaw configured with multi-model aliases and containerized cleanly using Docker Compose on Linux.",
      keyFeatures: [
        "Webhook-triggered n8n workflows ingesting incoming payloads and executing conditional branching logic",
        "Multi-model LLM routing and alias management through OpenClaw for resilient AI generation",
        "Self-hosted Linux deployment orchestrated with Docker Compose for reproducible local services",
        "REST API chaining integrating external messaging and automation triggers",
      ],
      architecture:
        "Incoming webhooks hit n8n workflow nodes for validation and conditional routing; AI nodes call OpenClaw model aliases abstracting underlying LLM providers, all running as isolated Docker Compose services on Linux.",
      challenges:
        "Structuring deterministic fallback routing when LLM outputs vary or external endpoints fail, while keeping self-hosted container configs portable across environments.",
      learnings:
        "Gained hands-on fluency designing practical agentic automation workflows, provider-agnostic LLM routing, and webhook-driven integration patterns.",
    },
  },
  {
    id: "foodvision",
    title: "FoodVision",
    subtitle: "AI-Powered Food Recognition & Nutrition App",
    year: "2024",
    role: "Frontend & AI Integration Developer",
    category: "AI / ML",
    tags: ["AI / ML", "Full-Stack"],
    description:
      "React web application integrating computer-vision food recognition APIs for image-based dish identification and nutritional analysis, with resilient UI handling for edge-case predictions.",
    techStack: ["React", "JavaScript", "Computer Vision APIs", "REST APIs"],
    diagram: "foodvision",
    featured: true,
    details: {
      problem:
        "Manual meal logging is slow and error-prone, while raw vision API outputs can be ambiguous or inconsistent on real-world photos.",
      solution:
        "Integrated computer-vision food recognition REST APIs into a responsive React frontend that guides users from image upload to dish identification and nutritional breakdown, handling uncertain or failed predictions gracefully.",
      keyFeatures: [
        "Image-based food identification and structured nutritional breakdown",
        "Prediction evaluation across diverse real-world lighting, angle, and multi-item inputs",
        "Resilient frontend states covering low-confidence outputs, API errors, and unsupported media",
      ],
      architecture:
        "Client-side React SPA handling media input and validation, communicating over REST APIs with computer-vision inference endpoints and presenting normalized nutritional summaries.",
      challenges:
        "Handling ambiguous multi-dish images and unexpected API payloads without breaking the user experience or surfacing misleading nutritional figures.",
      learnings:
        "Built intuition for evaluating real-world vision model outputs and designing fault-tolerant frontend UX around probabilistic AI services.",
    },
  },
];

export const secondaryRepos: SecondaryRepo[] = [
  {
    name: "NovaStore",
    description:
      "Minimalist electronics e-commerce storefront in Django 5.2 LTS with Gunicorn, WhiteNoise, PostgreSQL support, Render blueprint, and 74 automated tests.",
    stack: ["Python 3.12", "Django 5.2", "PostgreSQL", "Gunicorn", "WhiteNoise"],
    githubUrl: "https://github.com/k140n/NovaStore",
  },
  {
    name: "Binance Futures Testnet Bot",
    description:
      "CLI trading bot in Python placing validated MARKET/LIMIT orders on USDT-M testnet with modular client/validator architecture and structured API logging.",
    stack: ["Python", "python-binance", "argparse", "Logging"],
    githubUrl: "https://github.com/k140n/trading-bot-binance-testnet",
  },
];

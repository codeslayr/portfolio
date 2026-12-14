import type { PortfolioData } from "@/types/portfolio";

export const portfolioData: PortfolioData = {
  profile: {
    name: "Abdurrahman Ansari",
    wordmark: "Abdurrahman Ansari",
    role: "Software Engineer",
    location: "Ottawa, ON",
    headline:
      "Software engineer building guardrailed AI agents and clinical backend systems.",
    supportingCopy:
      "Architecting multi-hop GraphRAG engines, deterministic safety firewalls, and production APIs with Python, FastAPI, Neo4j, TypeScript, and Next.js.",
    email: "ansariabdurrahman614@gmail.com",
    phone: "+1 431-668-8077",
    // shortcut: uses print-ready /resume route until raw PDF is placed at public/resume.pdf, swap to "/resume.pdf" when added
    resumeUrl: "/resume",
    githubHandle: "codeslayr",
    socials: [
      {
        platform: "github",
        label: "GitHub",
        href: "https://github.com/codeslayr",
      },
      {
        platform: "linkedin",
        label: "LinkedIn",
        href: "https://www.linkedin.com/in/abdurrahmanansari61/",
      },
      {
        platform: "email",
        label: "Email",
        href: "mailto:ansariabdurrahman614@gmail.com",
      },
    ],
  },

  navigation: [
    { label: "Work", href: "#work" },
    { label: "Experience", href: "#experience" },
    { label: "Capabilities", href: "#capabilities" },
    { label: "Education", href: "#education" },
  ],

  workbenchScenarios: [
    {
      id: "caregraph-guardrail",
      tabLabel: "CareGraph clinical firewall",
      systemName: "CareGraph · Multi-hop pharmacological navigator",
      queryPrompt:
        "Can I take ibuprofen for post-op pain while on prescribed warfarin and metoprolol 25 mg?",
      verifiedOutput:
        "Contraindication flagged: Ibuprofen (NSAID) elevates bleeding risk alongside Warfarin. Exact discharge dosage locked at Metoprolol 25 mg; routing safer analgesic guidance from discharge section 4.2.",
      totalLatency: "142 ms local",
      stages: [
        {
          id: "firewall",
          node: "Input safety firewall",
          detail: "PII redaction + red-flag acute symptom screen",
          metric: "6.4 ms",
        },
        {
          id: "cache",
          node: "Redis semantic router",
          detail: "Profile-keyed vector check (>=0.90 cosine gate)",
          metric: "4.1 ms",
        },
        {
          id: "graph",
          node: "Neo4j + pgvector hop",
          detail: "2-hop Warfarin to NSAID interaction + discharge chunk",
          metric: "38 ms",
        },
        {
          id: "lock",
          node: "Pydantic dosage lock",
          detail: "Exact-token 25 mg verification via Ollama local LLM",
          metric: "93 ms",
        },
      ],
    },
    {
      id: "nexus-hybrid-rrf",
      tabLabel: "Nexus hybrid GraphRAG",
      systemName: "Nexus Studio · Vector + knowledge graph RRF engine",
      queryPrompt:
        "Trace how service authentication tokens propagate across microservices and audit sinks.",
      verifiedOutput:
        "Streamed 4 grounded citations fusing HNSW dense chunks with 3-hop Neo4j service-dependency edges via Reciprocal Rank Fusion (k=60).",
      totalLatency: "185 ms first token",
      stages: [
        {
          id: "hyde",
          node: "Coreference & HyDE",
          detail: "Query rewrite + hypothetical document embedding",
          metric: "48 ms",
        },
        {
          id: "hnsw",
          node: "pgvector 768-dim HNSW",
          detail: "Top-20 semantic chunks scoped by document isolation",
          metric: "19 ms",
        },
        {
          id: "cypher",
          node: "Neo4j multi-hop Cypher",
          detail: "Deduplicated entity neighborhood traversal",
          metric: "34 ms",
        },
        {
          id: "rrf",
          node: "RRF fusion & SSE stream",
          detail: "Reciprocal rank rerank + clickable citation tokens",
          metric: "84 ms",
        },
      ],
    },
    {
      id: "aivalon-clinical-api",
      tabLabel: "AiVALON clinical scoring",
      systemName: "AiVALON Health · FastAPI & PHI Firestore pipeline",
      queryPrompt:
        "POST /v1/assessments/lifestyle · Compute LE8 cardiovascular score & CKM stage",
      verifiedOutput:
        "Validated biomarker payload against medical tolerances, computed deterministic LE8 & CKM stage, and persisted segregated PHI record with immutable audit trail.",
      totalLatency: "64 ms Cloud Run",
      stages: [
        {
          id: "schema",
          node: "FastAPI contract gate",
          detail: "Strict biomarker range & clinical unit validation",
          metric: "3.2 ms",
        },
        {
          id: "scoring",
          node: "LE8 & CKM engine",
          detail: "Cardiovascular staging verified by regression suite",
          metric: "14 ms",
        },
        {
          id: "phi",
          node: "Firestore PHI split",
          detail: "8-collection identity isolation + composite index write",
          metric: "39 ms",
        },
        {
          id: "telemetry",
          node: "Audit & Datadog trace",
          detail: "Immutable compliance event + sensor pipeline span",
          metric: "7.8 ms",
        },
      ],
    },
  ],

  projects: [
    {
      slug: "caregraph",
      title: "CareGraph",
      subtitle: "Autonomous post-discharge clinical care navigator",
      year: "2026",
      category: "ai-systems",
      visualVariant: "caregraph",
      featured: true,
      problem:
        "Post-discharge patients face high-risk medication and symptom questions where standard LLM chatbots hallucinate dosages, leak PHI, or miss acute red-flag escalations.",
      outcome:
        "Architected a local-first multi-hop GraphRAG clinical agent pairing Neo4j pharmacological graphs and section-aware pgvector retrieval with dual-layer input/output safety firewalls and zero-cost local Ollama inference.",
      metrics: [
        { value: "100%", label: "pass rate across 50 clinical eval cases" },
        { value: "<10 ms", label: "deterministic red-flag crisis bypass" },
        { value: ">=0.90", label: "Redis semantic cache cosine threshold" },
      ],
      techStack: [
        "Python",
        "FastAPI",
        "LangGraph",
        "Neo4j",
        "PostgreSQL (pgvector)",
        "Redis",
        "Ollama",
        "Next.js",
        "Arize Phoenix",
      ],
      liveUrl: "https://caregraph-phi.vercel.app/",
      repoUrl: "https://github.com/codeslayr/Caregraph",
    },
    {
      slug: "nexus-graphrag",
      title: "Nexus GraphRAG Studio",
      subtitle: "Hybrid vector and knowledge graph retrieval engine",
      year: "2026",
      category: "ai-systems",
      visualVariant: "nexus",
      featured: true,
      problem:
        "Vector-only RAG pipelines lose multi-hop relational context across complex technical documents and surface ungrounded answers without verifiable source lineage.",
      outcome:
        "Engineered an asynchronous ingestion and hybrid retrieval engine fusing 768-dim pgvector HNSW search with multi-hop Neo4j Cypher traversals via Reciprocal Rank Fusion, HyDE expansion, and real-time SSE token streaming with clickable citations.",
      metrics: [
        { value: "768-dim", label: "HNSW vector + Neo4j RRF hybrid fusion" },
        { value: "SSE", label: "real-time token streaming with citations" },
        { value: "Scoped", label: "entity deduplication and graph isolation" },
      ],
      techStack: [
        "Python",
        "FastAPI",
        "Neo4j",
        "PostgreSQL (pgvector)",
        "Redis",
        "Cytoscape.js",
        "Gemini / OpenAI API",
      ],
      liveUrl: "https://nexusrag.vercel.app/",
      repoUrl: "https://github.com/codeslayr/Nexus",
    },
    {
      slug: "requirements-elicitation-chatbot",
      title: "Requirements Elicitation Chatbot",
      subtitle: "Master's software engineering research benchmark",
      year: "2025",
      category: "research",
      visualVariant: "elicitation",
      featured: true,
      problem:
        "Ambiguous and contradictory stakeholder requirements routinely slip through early software discovery before formal specification reviews.",
      outcome:
        "Built an NLP conflict-detection pipeline combining Sentence-BERT embeddings, SVM classification, and FAISS vector search over MongoDB, co-authoring an empirical study evaluating elicitation methods across 25 benchmark metrics.",
      metrics: [
        { value: "25", label: "benchmark metrics evaluated in study" },
        { value: "FAISS", label: "semantic conflict vector retrieval" },
      ],
      techStack: [
        "Python",
        "Sentence-BERT",
        "FAISS",
        "SVM",
        "MongoDB",
        "OpenAI API",
      ],
    },
    {
      slug: "ddi-llm",
      title: "DDI-LLM Drug Interaction Predictor",
      subtitle: "Multi-view pharmacological representation learning",
      year: "2025",
      category: "research",
      visualVariant: "ddi",
      featured: false,
      problem:
        "Single-modality molecular representations miss rich textual pharmacological context when predicting adverse drug-drug interactions.",
      outcome:
        "Experimented with LLM-derived drug information embeddings fused into multi-view representation learning pipelines to improve interaction prediction fidelity.",
      metrics: [
        { value: "Multi-view", label: "LLM pharmacological embedding fusion" },
      ],
      techStack: ["Python", "PyTorch", "LLMs", "scikit-learn", "NLP"],
      repoUrl: "https://github.com/codeslayr/DDI-LLM",
    },
  ],

  experience: [
    {
      id: "aivalon-health",
      monogram: "AiV",
      role: "Software Engineer",
      company: "AiVALON Health Technologies",
      location: "Longueuil, QC",
      period: "Jan 2026 to Dec 2026",
      highlights: [
        "Designed and shipped Python and FastAPI REST endpoints for a clinical Lifestyle Assessment product, verifying LE8 cardiovascular scoring and CKM staging logic against strict medical specification tolerances.",
        "Architected an 8-collection Firebase Firestore schema with dedicated PHI segregation, indexing strategies, and immutable audit trail layers from development through production.",
        "Diagnosed and resolved a critical rPPG optical sensor pipeline defect using Datadog telemetry and root cause analysis across concurrent Google Cloud Run release cycles.",
        "Accelerated backend scenario coverage using context-driven Generative AI workflows, auditing every generated change for architectural fit, edge-case safety, and integration risk prior to merge.",
      ],
      techUsed: [
        "Python",
        "FastAPI",
        "Firebase Firestore",
        "Google Cloud Run",
        "Datadog",
        "Bitbucket",
      ],
    },
    {
      id: "ontario-tech-support",
      monogram: "OTU",
      role: "Technical Help Desk Support",
      company: "Ontario Tech University",
      location: "Oshawa, ON",
      period: "Nov 2024 to Jul 2025",
      highlights: [
        "Diagnosed and resolved 1,200+ hardware, software, and network incidents across Windows and Linux environments while sustaining a 98% first-contact resolution rate.",
        "Deployed and validated 150+ institutional system configurations with structured tracking records that lifted team operational efficiency by 25%.",
      ],
      techUsed: ["Linux", "Windows", "Networking", "Root Cause Analysis"],
    },
  ],

  education: [
    {
      id: "meng-ontario-tech",
      monogram: "M.Eng",
      degree: "Master of Engineering in Software Engineering",
      institution: "Ontario Tech University",
      location: "Oshawa, ON",
      graduationDate: "Aug 2025",
      detail: "GPA: 4.18 / 4.30",
    },
    {
      id: "be-mumbai",
      monogram: "B.E.",
      degree: "Bachelor of Engineering in Computer Science (AI & ML)",
      institution: "University of Mumbai",
      location: "Mumbai, India",
      graduationDate: "May 2024",
    },
  ],

  skillGroups: [
    {
      category: "Languages",
      skills: [
        "Python",
        "TypeScript / JavaScript",
        "SQL",
        "Cypher",
        "Dart (Flutter)",
        "HTML / CSS",
      ],
    },
    {
      category: "AI, agents and RAG",
      skills: [
        "LangGraph",
        "GraphRAG",
        "HyDE & RRF Reranking",
        "Safety Guardrails",
        "PyTorch & scikit-learn",
        "OpenAI, Gemini & Ollama",
        "Sentence-BERT & FAISS",
      ],
    },
    {
      category: "Backend, data and cloud",
      skills: [
        "FastAPI & REST / SSE",
        "PostgreSQL (pgvector)",
        "Neo4j",
        "Redis",
        "Firebase Firestore",
        "MongoDB",
        "Google Cloud Run",
        "Next.js & Flutter",
      ],
    },
    {
      category: "Verification and observability",
      skills: [
        "Automated Clinical & RAG Evals",
        "Regression Testing",
        "Arize Phoenix",
        "Datadog",
        "Docker & Linux",
        "Git & Bitbucket",
      ],
    },
  ],

  engineeringWorkflow: {
    heading: "AI-augmented engineering with deterministic verification",
    summary:
      "Shipping ambitious systems quickly matters only when correctness holds under adversarial inputs and clinical tolerances.",
    principles: [
      {
        title: "Context-locked specification first",
        description:
          "Model schemas, PHI boundaries, and API contracts upfront in structured context docs before accelerating implementation with AI tooling.",
      },
      {
        title: "Automated eval gates over intuition",
        description:
          "Every retrieval pipeline and clinical rule ships behind deterministic regression suites, Pydantic schema locks, and Arize Phoenix / Datadog tracing.",
      },
      {
        title: "Human review at every trust boundary",
        description:
          "Audit generated diffs line-by-line for integration risk, latency regressions, and edge-case failure modes before code reaches Cloud Run.",
      },
    ],
  },

  seo: {
    title: "Abdurrahman Ansari | Software Engineer (AI Systems & Backend)",
    description:
      "Software Engineer in Ottawa, ON building guardrailed Multi-Hop GraphRAG agents, clinical FastAPI backends, and full-stack web software. M.Eng. Software Engineering (4.18/4.3 GPA).",
    siteUrl: "https://abdurrahman-ansari-dev.vercel.app",
    ogImage: "/og-image.png",
  },
};

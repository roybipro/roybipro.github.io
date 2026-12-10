export type PortfolioProject = {
  slug: string;
  name: string;
  subtitle: string;
  description: string;
  tags: string[];
  features: string[];
  github: string;
  demo?: string;
  thumbnail: "careerlab" | "fluentup" | "fake-news" | "faculty-data" | "scholarrag" | "daamkhoj" | "pr-reviewer";
  status?: string;
  stack: string[];
};

export const projects: PortfolioProject[] = [
  {
    slug: "scholarrag",
    name: "ScholarRAG",
    subtitle: "Cited, faithfulness-checked answers over your own research papers.",
    description: "A retrieval-augmented research assistant where every claim cites a real passage and is checked against its source, with an evaluation harness to measure retrieval and faithfulness.",
    tags: ["Python", "RAG", "FAISS", "FastAPI", "Next.js"],
    features: [
      "Ingests PDF, Markdown, LaTeX and BibTeX with section-aware chunking and optional Tesseract OCR",
      "Dense, hybrid and reranked retrieval with tag, section and paper filters",
      "Inline [n] citations, with every claim checked by an LLM judge and an NLI faithfulness checker",
      "Evaluation harness for recall@k, faithfulness, parameter sweeps, ablations and error analysis",
      "Streaming REST API and a web chat with source viewer and paper library",
      "Runs on a local Ollama model or free hosted LLM providers",
    ],
    github: "https://github.com/roybipro/scholarrag",
    thumbnail: "scholarrag",
    status: "Thesis project",
    stack: ["Python", "BGE embeddings", "FAISS", "FastAPI (SSE)", "Next.js", "Ollama / hosted LLMs"],
  },
  {
    slug: "daamkhoj",
    name: "DaamKhoj",
    subtitle: "Price comparison across Bangladeshi online shops, in English or Bangla.",
    description: "A live price comparison site that crawls 37 shops twice a day and shows every shop's price for a product side by side, cheapest first.",
    tags: ["TypeScript", "Node.js", "SQLite", "MCP", "GitHub Actions"],
    features: [
      "About 147,000 prices from 37 shops, crawled twice a day from shop sitemaps",
      "Instant search with suggestions, spelling correction and Bangla queries",
      "Like-for-like matching so different variants and accessories are never compared",
      "Daily price history, saved products, and a PC builder that picks compatible in-stock parts",
      "MCP server so AI agents can ask which shop is cheapest",
    ],
    github: "https://github.com/roybipro/daamkhoj-price-comparison",
    demo: "https://daamkhoj.onrender.com",
    thumbnail: "daamkhoj",
    stack: ["TypeScript (no framework)", "Node.js http", "node:sqlite", "MCP", "Render", "GitHub Actions"],
  },
  {
    slug: "fluentup",
    name: "FluentUp",
    subtitle: "AI-powered English learning for Bengali speakers.",
    description: "A mobile learning app that assesses a learner's starting point, guides practice, and tracks progress with an AI tutor.",
    tags: ["React Native", "TypeScript", "FastAPI", "PostgreSQL", "Gemini API"],
    features: [
      "Five-question placement assessment recommends a CEFR or IELTS path",
      "Six levelled paths, lesson prerequisites, quiz types, and a mistake bank",
      "SM-2 spaced repetition schedules vocabulary review from recall performance",
      "Gemini conversation, grammar feedback, and IELTS answer evaluation with rule-based fallbacks",
      "Progress dashboard for XP, streaks, lessons, and achievements",
    ],
    github: "https://github.com/roybipro/fluentup",
    thumbnail: "fluentup",
    stack: ["React Native / Expo", "TypeScript", "FastAPI", "PostgreSQL", "Gemini API"],
  },
  {
    slug: "careerlab",
    name: "CareerLab",
    subtitle: "Career and research opportunities in one workspace.",
    description: "A full-stack tracker for job applications, research opportunities, and research projects.",
    tags: ["Next.js", "TypeScript", "FastAPI", "PostgreSQL"],
    features: [
      "Kanban boards, deadlines, and reminders for applications and research work",
      "Status charts and monthly application trends calculated from the database",
      "239 backend tests against PostgreSQL and Playwright end-to-end coverage",
    ],
    github: "https://github.com/roybipro/careerlab",
    demo: "https://careerlab-opal.vercel.app",
    thumbnail: "careerlab",
    stack: ["Next.js / TypeScript", "FastAPI", "PostgreSQL", "Playwright"],
  },
  {
    slug: "ai-pr-reviewer",
    name: "AI PR Reviewer",
    subtitle: "A GitHub App that reviews pull requests with inline comments.",
    description: "A GitHub App that will review pull requests as they open or change, posting inline comments on likely bugs, security issues and missing tests, with a dashboard for review history and cost.",
    tags: ["NestJS", "Next.js", "PostgreSQL", "Redis", "BullMQ"],
    features: [
      "Webhook endpoint with HMAC SHA-256 signature checks using a timing-safe comparison",
      "Delivery de-duplication in PostgreSQL and a BullMQ job queue on Redis",
      "Installation events tracked from zod-validated payloads; secrets redacted from logs",
      "pnpm monorepo with CI running lint, typecheck, Vitest tests and builds",
      "Planned next: diff parsing, structured LLM review and a review dashboard",
    ],
    github: "https://github.com/roybipro/ai-pr-reviewer",
    thumbnail: "pr-reviewer",
    status: "In progress",
    stack: ["NestJS", "Next.js", "PostgreSQL 16", "Redis + BullMQ", "zod", "Vitest", "Docker Compose"],
  },
  {
    slug: "bangla-fake-news-detector",
    name: "Bangla Fake News Detector",
    subtitle: "Bangla news classification with fine-tuned DistilBERT.",
    description: "A text classification project that distinguishes authentic and fake Bangla news using headline and article text.",
    tags: ["Python", "Transformers", "PyTorch", "Streamlit"],
    features: [
      "Fine-tuned multilingual DistilBERT on combined headline and article text",
      "Undersampled the imbalanced source dataset for balanced training",
      "Evaluated on held-out data using accuracy, precision, recall, and F1",
      "Interactive single-article prediction interface built with Streamlit",
    ],
    github: "https://github.com/roybipro/fake-news-project",
    thumbnail: "fake-news",
    stack: ["Python", "Hugging Face Transformers", "PyTorch", "Streamlit"],
  },
  {
    slug: "aiub-faculty-data-collector",
    name: "AIUB Faculty Data Collector",
    subtitle: "Regex-based extraction and search for NLP coursework.",
    description: "A Python information-retrieval project that collects faculty details and indexes research-interest text.",
    tags: ["Python", "NLP", "Regular expressions", "Information retrieval"],
    features: [
      "Extracted names, emails, and room numbers for 197 faculty members",
      "Located the JSON feed behind a JavaScript-rendered page",
      "Built stemming, an inverted index of 641 stems, and a regex query tool",
    ],
    github: "https://github.com/roybipro/NLP-Faculty-Data-Scraper-AIUB",
    thumbnail: "faculty-data",
    stack: ["Python", "Regular expressions", "Stemming", "Inverted index"],
  },
];

export const skills = [
  { category: "Programming", items: ["Python", "TypeScript", "JavaScript", "SQL", "C++"] },
  { category: "Frontend & mobile", items: ["Next.js", "React", "React Native", "Expo", "Tailwind CSS", "Streamlit"] },
  { category: "Backend & data", items: ["FastAPI", "NestJS", "Node.js", "PostgreSQL", "SQLite", "Redis", "BullMQ", "SQLAlchemy", "Pandas"] },
  { category: "LLMs & retrieval", items: ["RAG", "FAISS", "Sentence embeddings", "Reranking", "LLM evaluation", "Ollama", "MCP servers"] },
  { category: "Machine learning & NLP", items: ["Scikit-learn", "Hugging Face Transformers", "PyTorch", "DistilBERT", "LSTM", "NLI"] },
  { category: "Modeling & analytics", items: ["SVR", "ARIMA", "Prophet", "Recharts", "Classification metrics"] },
  { category: "Tools", items: ["Docker", "Git", "GitHub Actions", "GitHub Apps", "pytest", "Vitest", "Playwright"] },
];

export const publications = [
  {
    title: "Development of a Cloud-Linked Low-Cost Machine Learning-Enabled Weather Monitoring System",
    venue: "2026 IEEE Region 10 Symposium (TENSYMP 2026)",
    url: "https://ieeexplore.ieee.org/document/11704037",
    linkLabel: "IEEE Xplore",
    authorName: "Bipro Roy",
  },
  {
    title: "AI for Stock Market Forecasting in Emerging Economies",
    venue: "7th International Conference on Integrated Sciences (ICIS 2025) · Dhaka, Bangladesh",
    url: "https://aiub.edu/Files/student-research/AI_for_Stock_Market_Forecasting_in_Emerging_Economies.html",
    linkLabel: "AIUB research page",
    authorName: "Roy Bipro",
  },
];

export const navItems = [
  ["About", "about"],
  ["Skills", "skills"],
  ["Projects", "projects"],
  ["Research", "research"],
  ["Blog", "blog"],
  ["Contact", "contact"],
];

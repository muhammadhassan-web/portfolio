export type Project = {
  id: string;
  name: string;
  kind: string;
  year: string;
  summary: string;
  detail: string[];
  stack: string[];
  live?: string;
  repo?: string;
  image?: string;
  status: "live" | "source" | "private";
};

export const site = {
  name: "Muhammad Hassan",
  role: "Full-stack MERN developer",
  location: "Islamabad, Pakistan",
  timezone: "UTC+5",
  overlap: "09:00-15:00 CET",
  available: "Open to remote freelance projects",

  thesis:
    "I build systems that stay correct while several things change them at once: concurrent edits, batch expiry, payment state, and extracted records.",

  intro:
    "Full-stack developer (React, Next.js, Node.js, Express, MongoDB, TypeScript) who ships production software end to end: a live flight booking platform with Stripe, an offline multi-cashier POS system, and AI-powered SaaS products. Currently Oracle APEX Developer on Invenzra, a live inventory platform. Upwork Rising Talent, 100% Job Success.",

  contact: {
    email: "muhammadhassan2326@gmail.com",
    github: "https://github.com/muhammadhassan-web",
    linkedin: "https://www.linkedin.com/in/muhammadhassan-web",
    whatsapp: "923111527433",
    cv: "/Muhammad-Hassan-CV.pdf",
  },

  stats: [
    { value: 10, suffix: "", label: "Curated projects" },
    { value: 2, suffix: "", label: "Freelance platforms" },
    { value: 100, suffix: "%", label: "Job Success Score" },
  ],

  services: [
    {
      index: "01",
      title: "Real-time & collaborative systems",
      description:
        "CRDT-based concurrent editing, live cursors and presence, and the debounced write patterns that keep a shared document consistent under load.",
    },
    {
      index: "02",
      title: "Business & inventory systems",
      description:
        "Stock and inventory platforms in production: Oracle APEX forms and interactive reports, PL/SQL workflow automation, offline multi-cashier POS, and batch and expiry logic.",
    },
    {
      index: "03",
      title: "Edge commerce & AI tooling",
      description:
        "Cloudflare Workers/D1 flight booking with Stripe webhooks, RAG over company documents with cited sources, and AI SaaS products.",
    },
    {
      index: "04",
      title: "Full-stack web applications",
      description:
        "React and Next.js frontends over Node/Express APIs and MongoDB, deployed and tested end to end rather than handed off half-built.",
    },
  ],

  projects: [
    {
      id: "meridian-fares",
      name: "Meridian Fares",
      kind: "Flight booking · edge commerce",
      year: "2026",
      summary:
        "Live flight search and booking platform on Cloudflare's edge with multi-city routing, 24+ currencies, and tamper-resistant Stripe checkout.",
      detail: [
        "Built and deployed on Cloudflare Workers and D1 (SQLite) with CSP/HSTS headers, cron workers, 2-6 leg multi-city search, dynamic pricing, and 24+ currencies.",
        "Includes server-side repricing, HMAC-SHA256 quote verification, idempotent Stripe webhooks with atomic D1 transitions, plus an admin dashboard for PNR/e-ticket assignment, PDF receipts, automated emails, and fare-drop alerts.",
      ],
      stack: ["Cloudflare Workers", "D1 (SQLite)", "JavaScript", "Stripe", "Resend/SMTP"],
      live: "https://meridianfares.com/",
      status: "live",
    },
    {
      id: "offline-pos",
      name: "Offline Multi-Cashier POS System",
      kind: "Retail & restaurant POS",
      year: "2026",
      summary:
        "Point-of-sale system that runs fully offline, supporting multiple cashiers on 2+ devices in the same store or restaurant.",
      detail: [
        "Designed for stores and restaurants where connectivity cannot be assumed during peak checkout windows.",
        "Coordinates multi-device cashier workflows locally with MERN stack architecture so sales, receipts, and stock stay aligned.",
      ],
      stack: ["MongoDB", "Express.js", "React", "Node.js"],
      status: "private",
    },
    {
      id: "invenzra",
      name: "Invenzra",
      kind: "Inventory SaaS · production",
      year: "2026",
      summary:
        "Stock, orders and warehousing in one system: counts stay accurate across every warehouse, batch and sales channel.",
      detail: [
        "A live inventory management platform for teams that move real product. Items are tracked by batch, serial and bin location across multiple warehouses, with reorder points that raise alerts before stock runs out.",
        "Built on Oracle APEX, where I work as a developer on the production application: interactive forms and reports for stock and inventory operations, and PL/SQL for validation, data processing and scheduled routines.",
      ],
      stack: ["Oracle APEX", "PL/SQL", "Oracle SQL 19c", "Interactive Reports", "ORDS"],
      live: "https://www.invenzra.com/",
      image: "/projects/invenzra.webp",
      status: "live",
    },
    {
      id: "relaysync",
      name: "RelaySync",
      kind: "Real-time collaboration",
      year: "2026",
      summary:
        "A collaborative code editor. Several people edit the same file at once, and nobody loses a keystroke.",
      detail: [
        "RelaySync uses Yjs CRDTs with Monaco Editor so concurrent edits converge on every client without a central lock.",
        "Live cursors and presence run over Socket.IO with debounced MongoDB persistence, Zod validation, and Dockerized deployment.",
      ],
      stack: ["TypeScript", "React", "Node.js", "Socket.IO", "Yjs", "MongoDB", "Docker"],
      live: "https://relaysync.vercel.app/",
      repo: "https://github.com/muhammadhassan-web/Relay-Real-Time-Collaborative-Code-Editor",
      image: "/projects/relay.webp",
      status: "live",
    },
    {
      id: "contentforge",
      name: "ContentForge AI",
      kind: "AI SaaS",
      year: "2026",
      summary:
        "AI SaaS platform with email and Google OAuth, row-level security, usage-tracked free tier, and Stripe subscription billing.",
      detail: [
        "Built on Next.js, Supabase, Stripe, and Tailwind CSS with server-side usage tracking so free-tier limits are enforced before upgrades.",
        "Generates platform-tailored captions and hashtags with an interactive pricing flow.",
      ],
      stack: ["Next.js", "Supabase", "Stripe", "AI/LLM", "Tailwind CSS"],
      live: "https://contentforge-ai-eta.vercel.app/",
      repo: "https://github.com/muhammadhassan-web/contentforge-ai",
      image: "/projects/contentforge.webp",
      status: "live",
    },
    {
      id: "resumeforge",
      name: "ResumeForge AI",
      kind: "AI writing tool",
      year: "2026",
      summary:
        "Paste a job description and your background, get a tailored resume or cover letter exported straight to PDF.",
      detail: [
        "Single-purpose by design: no accounts, no payments, no database. Paste or upload a background (old resume/cover letter via pdf-parse and mammoth), paste the job posting, generate, edit inline, export.",
        "Groq's Llama 3.3 70B restructures the background into a complete tailored resume, and PDF export runs through @react-pdf/renderer.",
      ],
      stack: ["Next.js", "Groq", "Tailwind CSS", "Framer Motion", "react-pdf"],
      live: "https://resumeforge-tailor.vercel.app/",
      repo: "https://github.com/muhammadhassan-web/resumeforge-ai",
      image: "/projects/resumeforge.webp",
      status: "live",
    },
    {
      id: "pharmacy",
      name: "Pharmacy Stock Management",
      kind: "Inventory · client work",
      year: "2026",
      summary:
        "Medicine stock tracked by batch and expiry date, not by a single quantity field.",
      detail: [
        "Batches are modelled as sub-documents against each medicine, each carrying its own quantity and expiry. Dispensing follows FEFO (first expired, first out) so shortest-dated stock moves first.",
        "Built for a client through Fiverr.",
      ],
      stack: ["Node.js", "Express", "MongoDB", "React"],
      status: "private",
    },
    {
      id: "docyra",
      name: "Docyra",
      kind: "Multi-tenant AI policy assistant",
      year: "2026",
      summary:
        "Employees query HR and IT policy documents in plain language; answers are cited from source documents, never invented.",
      detail: [
        "Each company gets an isolated workspace where admins upload policy PDFs and staff ask questions with source-grounded citations.",
        "Includes tenant isolation, rate limiting, JWT session revocation, and hardened HTTP headers.",
      ],
      stack: ["React", "Node.js", "LLM integration", "Vite", "MongoDB Atlas", "JWT"],
      live: "https://docyra.vercel.app/",
      repo: "https://github.com/muhammadhassan-web/Docyra-AI-Powered-PDF-Search-Platform",
      image: "/projects/docyra.webp",
      status: "live",
    },
    {
      id: "fakescope",
      name: "FakeScope",
      kind: "Machine learning",
      year: "2025",
      summary:
        "Flags likely disinformation by the way an article is written, not by what it claims.",
      detail: [
        "A TF-IDF vectoriser feeds a scikit-learn classifier trained on labelled news text.",
        "Served behind a Flask REST API with rate limiting and payload validation, packaged with Docker.",
      ],
      stack: ["Python", "Flask", "scikit-learn", "Docker"],
      live: "https://fakescope-nx97.onrender.com/",
      repo: "https://github.com/muhammadhassan-web/FakeScope-Full-Stack-AI-Fake-News-Detection-Platform",
      image: "/projects/fakescope.webp",
      status: "live",
    },
    {
      id: "weathernow",
      name: "WeatherNow",
      kind: "Side project",
      year: "2025",
      summary:
        "Forecast app with JWT auth and an animated globe built in Three.js.",
      detail: [
        "Earlier project kept here for its Three.js and GSAP frontend work.",
      ],
      stack: ["Node.js", "Express", "JWT", "Three.js", "GSAP"],
      repo: "https://github.com/mhasan-7/WeatherNow",
      status: "source",
    },
  ] satisfies Project[],

  stack: [
    {
      label: "Languages",
      items: ["TypeScript", "JavaScript (ES6+)", "Python", "SQL", "C++", "HTML5", "CSS3"],
    },
    {
      label: "Frontend & Backend",
      items: ["React.js", "Next.js", "Tailwind CSS", "Vite", "Node.js", "Express.js", "NestJS", "Flask", "Socket.IO", "Cloudflare Workers", "Stripe Webhooks"],
    },
    {
      label: "Databases & AI",
      items: ["MongoDB", "PostgreSQL", "Supabase", "Cloudflare D1", "Oracle SQL", "LLM integration", "Docker", "Git", "Vercel", "Zod", "Linux", "Technical SEO"],
    },
    {
      label: "Enterprise",
      items: ["Oracle APEX", "PL/SQL", "Oracle SQL 19c", "Interactive reports", "Workflow automation"],
    },
  ],

  timeline: [
    {
      period: "Aug 2026 - Present",
      title: "Oracle APEX Developer",
      place: "Invenzra · Islamabad, Pakistan (On-site)",
      notes: [
        "Develop a stock and inventory management platform on Oracle APEX in live production: interactive forms, reports, and PL/SQL workflow automation, validation, and scheduled routines.",
      ],
    },
    {
      period: "Jan 2025 - Present",
      title: "Full Stack Developer (Freelance)",
      place: "Upwork & Fiverr · Remote",
      notes: [
        "Earned Upwork Rising Talent badge and 100% Job Success Score; ship web apps, SaaS MVPs, and admin dashboards for international clients, from authentication and payments to deployment.",
      ],
    },
    {
      period: "2026",
      title: "Full-Stack Software Engineer",
      place: "Meridian Fares · Upwork Client Project (Remote)",
      notes: [
        "Built and deployed a live flight search and booking platform on Cloudflare's edge with CSP/HSTS headers, cron workers, 2-6 leg multi-city search, dynamic pricing, and 24+ currencies.",
        "Implemented server-side repricing, HMAC-SHA256 quote verification, idempotent Stripe webhooks, admin PNR/e-ticket workflows, and 100/100 Lighthouse SEO, Accessibility, and Best Practices.",
      ],
    },
    {
      period: "Oct 2026",
      title: "Islamabad Hack 2026 - Certificate of Appreciation",
      place: "BIIT / YES Pakistan · Rawalpindi",
      notes: [
        "Built VoiceBridge in one day: an AI voice agent helping people who cannot read use websites across 7 regional languages, with PIN-protected payments and scam detection.",
      ],
    },
    {
      period: "2026 - Present",
      title: "BS Computer Science (5th Semester, In Progress)",
      place: "Iqra University, Islamabad",
      notes: ["Upwork Rising Talent & 100% Job Success Score · McKinsey Forward - AI Badge."],
    },
    {
      period: "Completed",
      title: "Associate Degree in Computer Science",
      place: "Air University, Islamabad",
      notes: [
        "Languages: English (Professional / Fluent), Urdu (Native).",
      ],
    },
  ],
};
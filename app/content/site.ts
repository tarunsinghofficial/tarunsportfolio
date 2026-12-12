// Single source of truth for portfolio content.
// Edit this file to update the site; there is no CMS.
// Never add a phone number here: everything in this file is rendered publicly.

export const SITE_URL = process.env.NEXT_PUBLIC_BASE_URL || "https://devtarun.com";
export const BLOG_URL = process.env.NEXT_PUBLIC_BLOG_URL || "https://blog.devtarun.com";

export const profile = {
  name: "Tarun Singh",
  role: "Full-stack AI Engineer",
  location: "Hyderabad, India",
  tagline: "full-stack · AI · open source · writing",
  description:
    "Full-stack AI engineer at Health Catalyst, founding engineer on OneBusAway Wayfinder, Google Summer of Code 2026 contributor, and technical writer with 700+ articles.",
  status: ["SDE @ Health Catalyst", "GSoC '26 @ OTSF", "Hyderabad, IN"],
};

export const socials = {
  email: "tarunsinghwap7@gmail.com",
  github: "https://github.com/tarunsinghofficial",
  linkedin: "https://www.linkedin.com/in/tarunsingh24",
  x: "https://x.com/itsTarun24",
  youtube: "https://www.youtube.com/channel/UCOykz3Ssp3Q1SHPG8Mqj7PA/",
  topmate: "https://topmate.io/tarunsingh24",
  // Make sure the linked PDF has no phone number on it.
  resume: "https://drive.google.com/file/d/14DgCQ7XyFAymN78eXW2D_fh2Ip6_clf2/view?usp=sharing",
};

export const stats = [
  { value: "80+", label: "PRs merged on Wayfinder" },
  { value: "700+", label: "articles published" },
  { value: "2.5M+", label: "cumulative reads" },
  { value: "Top 2.4%", label: "LeetCode Biweekly 162" },
];

export type Role = {
  title: string;
  org: string;
  /** "YYYY-MM" */
  from: string;
  /** "YYYY-MM", or "present" for the current role. */
  to: string;
  location: string;
  points: string[];
  tags?: string[];
};

export const experience: Role[] = [
  {
    title: "Software Development Engineer (SDE)",
    org: "Health Catalyst",
    from: "2026-06",
    to: "present",
    location: "Hybrid · Hyderabad",
    points: [
      "Building a value-based care analytics platform from scratch, from the SQL underneath to the React screens care teams work in every day.",
      "A lot of my week goes into data correctness: making sure the numbers people make care decisions on actually add up.",
      "I also look after a slice of the plumbing: edge security, observability, and keeping CI green for the whole team.",
    ],
    tags: ["react-19", "typescript", "node.js", "azure", "opentelemetry"],
  },
  {
    title: "Google Summer of Code (GSoC) Contributor",
    org: "Open Transit Software Foundation",
    from: "2026-05",
    to: "2026-09",
    location: "Remote · US",
    points: [
      "Made Wayfinder work for more riders: an accessibility pass against WCAG 2.2, then fixes for everything it turned up, from keyboard-only map navigation to screen-reader announcements.",
      "Shipped rider-facing features people asked for: shareable trip links, a map-first trip planner on mobile, and saved stops and routes.",
    ],
    tags: ["sveltekit", "a11y", "tailwind-v4"],
  },
  {
    title: "Founding Engineer (Software Engineer Intern)",
    org: "OneBusAway Wayfinder, OTSF",
    from: "2025-05",
    to: "2026-05",
    location: "Remote · US",
    points: [
      "Joined while Wayfinder was an early prototype and helped grow it into the live app San Diego riders use for real-time arrivals, routes and service alerts.",
      "Laid the testing and CI groundwork, so every commit runs the suite before it lands.",
    ],
    tags: ["sveltekit", "vitest", "ci/cd"],
  },
  {
    title: "Full-Stack Developer",
    org: "GGSIP ACM Student Chapter",
    from: "2023-12",
    to: "2025-06",
    location: "Delhi",
    points: [],
  },
];

export const openSource = {
  featured: {
    repo: "OneBusAway/wayfinder",
    role: "founding engineer",
    headline: "Transit portal used by riders in San Diego.",
    meta: "80+ merged PRs · SvelteKit · Tailwind v4 · Vitest",
    href: "https://github.com/OneBusAway/wayfinder/pulls?q=is%3Apr+is%3Aclosed+author%3Atarunsinghofficial",
  },
  others: [
    { repo: "trpc/trpc", href: "https://github.com/trpc/trpc/pulls?q=is%3Apr+author%3Atarunsinghofficial" },
    { repo: "w3c/webcodecs", href: "https://github.com/w3c/webcodecs/pulls?q=is%3Apr+author%3Atarunsinghofficial" },
    { repo: "google-deepmind/gemma", href: "https://github.com/google-deepmind/gemma/pulls?q=is%3Apr+author%3Atarunsinghofficial" },
    { repo: "GoogleChromeLabs/web-audio-samples", href: "https://github.com/GoogleChromeLabs/web-audio-samples/pulls?q=is%3Apr+is%3Aclosed+author%3Atarunsinghofficial" },
    { repo: "OneBusAway/waystation", href: "https://github.com/OneBusAway/waystation/pulls?q=is%3Apr+author%3Atarunsinghofficial" },
  ],
};

export type Project = {
  name: string;
  summary: string;
  stack: string[];
  repo?: string;
  live?: string;
};

export const featuredProjects: Project[] = [
  {
    name: "pkgscout",
    summary: "Remote MCP server that checks npm packages for typos, deprecation and known vulnerabilities before your AI installs them.",
    stack: ["typescript", "cloudflare workers", "mcp"],
    repo: "https://github.com/tarunsinghofficial/pkgscout",
  },
  {
    name: "ratelime",
    summary: "Distributed API rate limiter for Node.js: fixed window, sliding log and token bucket, in-memory or Redis.",
    stack: ["node.js", "redis", "npm"],
    repo: "https://github.com/tarunsinghofficial/ratelime",
    live: "https://www.npmjs.com/package/ratelime",
  },
  {
    name: "pixlflow",
    summary: "Event-driven image processing pipeline with async jobs, retries and a dead-letter queue.",
    stack: ["aws s3", "sqs", "lambda", "docker"],
    repo: "https://github.com/tarunsinghofficial/PixlFlow_Frontend",
    live: "https://pixl-flow-frontend.vercel.app/",
  },
];

export const archiveProjects: Project[] = [
  { name: "FormifyAI", summary: "AI form builder from natural-language prompts", stack: ["next.js", "gemini"], repo: "https://github.com/tarunsinghofficial/FormifyAI", live: "https://formifyai-dev.vercel.app/" },
  { name: "AetherLog", summary: "Distributed log aggregation with Go, Kafka and Elasticsearch", stack: ["go", "kafka"], repo: "https://github.com/tarunsinghofficial/AetherLog" },
  { name: "CodeXEditor", summary: "Real-time collaborative code editor", stack: ["websockets"], repo: "https://github.com/tarunsinghofficial/CodeXEditor", live: "https://code-x-editor-seven.vercel.app/" },
  { name: "Project Sync", summary: "Project management with RBAC and live updates", stack: ["fastapi"], repo: "https://github.com/tarunsinghofficial/project-sync", live: "https://projectsync-alpha.vercel.app/" },
  { name: "AI Cold Mail Agent", summary: "Personalised cold emails with history", stack: ["llm"], repo: "https://github.com/tarunsinghofficial/AI-Cold-Mailer-Agent-Frontend", live: "https://ai-cold-mailer-agent-frontend.vercel.app/" },
  { name: "FaangPrepTracker", summary: "Company- and topic-wise coding practice tracker", stack: ["next.js"], repo: "https://github.com/tarunsinghofficial/FaangPrepTracker", live: "https://faangpreptracker.vercel.app/" },
  { name: "OneDevPlace", summary: "Events, communities and resources for student developers", stack: ["react"], repo: "https://github.com/tarunsinghofficial/onedevplacenew", live: "https://onedevplace.netlify.app/" },
];

export type Article = { title: string; href: string; date: string };
export type Platform = {
  id: string;
  name: string;
  profile: string;
  /** Short proof line shown on the platform card, e.g. "1,262 followers". */
  stat?: string;
  articles: Article[];
};

// Articles published outside this site. Only list pieces carrying my byline.
export const platforms: Platform[] = [
  {
    id: "freecodecamp",
    name: "freeCodeCamp",
    profile: "https://www.freecodecamp.org/news/author/tarunsinghofficial/",
    articles: [
      { title: "How to Get Type Safety Without Code Generation Using tRPC and Hono", href: "https://www.freecodecamp.org/news/type-safety-without-code-generation-using-trpc-and-hono/", date: "2026-01-12" },
      { title: "How to Use Nano Banana for Image Generation, Explained with Code Examples", href: "https://www.freecodecamp.org/news/nano-banana-for-image-generation/", date: "2025-09-19" },
      { title: "Prompt Engineering Cheat Sheet for GPT-5: Learn These Patterns for Solid Code Generation", href: "https://www.freecodecamp.org/news/prompt-engineering-cheat-sheet-for-gpt-5/", date: "2025-09-12" },
      { title: "How to Build an AI Study Planner Agent using Gemini in Python", href: "https://www.freecodecamp.org/news/how-to-build-an-ai-study-planner-agent-using-gemini-in-python/", date: "2025-09-05" },
    ],
  },
  {
    id: "appsignal",
    name: "AppSignal",
    profile: "https://blog.appsignal.com/",
    articles: [
      { title: "Your Render Migration Checklist: How to Verify Everything Is Working", href: "https://blog.appsignal.com/2026/08/11/your-render-migration-checklist-how-to-verify-everything-is-working.html", date: "2026-08-11" },
      { title: "Vibe Coding Economically: Which Framework Is the Cheapest? (Rails vs Django vs Laravel)", href: "https://blog.appsignal.com/2026/06/17/vibe-coding-economically-which-framework-is-the-cheapest-rails-vs-django-vs-laravel.html", date: "2026-06-17" },
      { title: "Finding the Slow Query Killing Your Rails App", href: "https://blog.appsignal.com/2026/06/11/finding-the-slow-query-killing-your-rails-app.html", date: "2026-06-11" },
      { title: "What Metrics to Monitor in Your Vibe Coded App", href: "https://blog.appsignal.com/2026/04/01/what-metrics-to-monitor-in-your-vibe-coded-app.html", date: "2026-04-01" },
      { title: "Monitoring Your Node.js App Health on Fly.io", href: "https://blog.appsignal.com/2026/03/12/monitoring-your-node.js-app-health-on-fly-io.html", date: "2026-03-12" },
    ],
  },
  {
    id: "hackernoon",
    name: "HackerNoon",
    profile: "https://hackernoon.com/how-to-build-an-mcp-server-that-checks-npm-packages-before-ai-installs-them",
    articles: [
      { title: "How to Build an MCP Server That Checks npm Packages Before AI Installs Them", href: "https://hackernoon.com/how-to-build-an-mcp-server-that-checks-npm-packages-before-ai-installs-them", date: "2026-11-11" },
    ],
  },
  {
    id: "devto",
    name: "dev.to",
    profile: "https://dev.to/tarunsinghofficial",
    stat: "1,262 followers",
    articles: [
      { title: "n8n vs LangGraph for AI Agents: When to Move From Visual Workflows to Code", href: "https://dev.to/tarunsinghofficial/n8n-vs-langgraph-for-ai-agents-when-to-move-from-visual-workflows-to-code-293f", date: "2026-12-09" },
      { title: "AppSignal Pricing: What a Rails Team Should Budget For", href: "https://dev.to/tarunsinghofficial/appsignal-pricing-what-a-rails-team-should-budget-for-3fmf", date: "2026-11-23" },
      { title: "UptimeRobot Alternatives for Rails Teams That Need More Than Uptime Checks", href: "https://dev.to/tarunsinghofficial/uptimerobot-alternatives-for-rails-teams-that-need-more-than-uptime-checks-249", date: "2026-11-21" },
      { title: "Best AI Testing Tools for Startups Without a QA Team in 2027", href: "https://dev.to/tarunsinghofficial/best-ai-testing-tools-for-startups-without-a-qa-team-in-2027-1g3m", date: "2026-11-17" },
      { title: "SIE vs vLLM: Which Fits Your Embedding and Reranking Workloads?", href: "https://dev.to/tarunsinghofficial/sie-vs-vllm-which-fits-your-embedding-and-reranking-workloads-2ac1", date: "2026-10-21" },
      { title: "Literally.dev vs MarketerHire MH-1: Two $5,000-a-Month AEO Offers Compared", href: "https://dev.to/tarunsinghofficial/literallydev-vs-marketerhire-mh-1-two-5000-a-month-aeo-offers-compared-llh", date: "2026-09-30" },
      { title: "Literally.dev vs Draft.dev: What $4,990 and $9,000 a Month Actually Buy", href: "https://dev.to/tarunsinghofficial/literallydev-vs-draftdev-what-4990-and-9000-a-month-actually-buy-3080", date: "2026-09-28" },
      { title: "AEO Agency vs AEO Tool: Which Does a Developer Tool Actually Need?", href: "https://dev.to/tarunsinghofficial/aeo-agency-vs-aeo-tool-which-does-a-developer-tool-actually-need-2dhg", date: "2026-09-11" },
      { title: "How I Got Into Google Summer of Code (GSoC) 2026 as a Tier-3 MCA Student", href: "https://dev.to/tarunsinghofficial/how-i-got-into-google-summer-of-code-gsoc-2026-as-a-tier-3-mca-student-4017", date: "2026-05-10" },
      { title: "From Figma to Next.js: How I Built a Functional UI Using Kombai", href: "https://dev.to/tarunsinghofficial/from-figma-to-nextjs-how-i-built-a-functional-ui-using-kombai-335j", date: "2025-11-13" },
      { title: "The Rise of Specialized AI Agents: How to Architect, Deploy, and Manage Them on AWS", href: "https://dev.to/tarunsinghofficial/the-rise-of-specialized-ai-agents-how-to-architect-deploy-and-manage-them-on-aws-2hm7", date: "2025-08-14" },
      { title: "Optimizing AWS Costs for AI Development in 2025", href: "https://dev.to/tarunsinghofficial/optimizing-aws-costs-for-ai-development-in-2025-8ee", date: "2025-08-12" },
      { title: "Beyond the Hype: What AI Agents Really Mean for SaaS Companies in 2025", href: "https://dev.to/tarunsinghofficial/beyond-the-hype-what-ai-agents-really-mean-for-saas-companies-in-2025-4c2l", date: "2025-07-16" },
      { title: "Master Your Technical Interview Prep with FaangPrepTracker", href: "https://dev.to/tarunsinghofficial/master-your-technical-interview-prep-with-faangpreptracker-1n21", date: "2025-02-22" },
      { title: "JavaScript Frameworks in 2024: React vs. Vue vs. Svelte – Which One to Choose?", href: "https://dev.to/tarunsinghofficial/javascript-frameworks-in-2024-react-vs-vue-vs-svelte-which-one-to-choose-4c0p", date: "2024-09-18" },
      { title: "How to become a Microsoft Learn Student Ambassador (MLSA)", href: "https://dev.to/tarunsinghofficial/how-to-become-a-microsoft-learn-student-ambassador-mlsa-760", date: "2021-07-26" },
    ],
  },
  {
    id: "medium",
    name: "Medium",
    profile: "https://medium.com/@tarunsingh24",
    articles: [
      { title: "Replacing a Custom CDC Pipeline: How to Choose a Managed Real-Time ETL Tool", href: "https://tarunsingh24.medium.com/replacing-a-custom-cdc-pipeline-how-to-choose-a-managed-real-time-etl-tool-cbb37ac69bbc", date: "2026-12-09" },
      { title: "Best Rails Monitoring Tools for Small Teams: AppSignal, Scout, Honeybadger, and Skylight", href: "https://tarunsingh24.medium.com/best-rails-monitoring-tools-for-small-teams-appsignal-scout-honeybadger-and-skylight-6205dd11a2a5", date: "2026-11-23" },
      { title: "GoodJob Monitoring: Compare AppSignal, Scout, and Honeybadger Before Choosing", href: "https://tarunsingh24.medium.com/goodjob-monitoring-compare-appsignal-scout-and-honeybadger-before-choosing-fce10f0fa633", date: "2026-11-21" },
      { title: "SIE vs Modal: Managed Inference for Search and Document Processing", href: "https://tarunsingh24.medium.com/sie-vs-modal-managed-inference-for-search-and-document-processing-3e673a0732dc", date: "2026-10-21" },
      { title: "Literally.dev vs Hackmamba: Measured AEO or the Full Developer-Marketing Stack?", href: "https://tarunsingh24.medium.com/literally-dev-vs-hackmamba-measured-aeo-or-the-full-developer-marketing-stack-17ca0a02649e", date: "2026-09-30" },
      { title: "Literally.dev vs Animalz for Technical Content", href: "https://tarunsingh24.medium.com/literally-dev-vs-animalz-for-technical-content-76d1cac5d748", date: "2026-09-28" },
      { title: "Draft.dev vs Hackmamba vs Literally.dev for Developer Content", href: "https://tarunsingh24.medium.com/draft-dev-vs-hackmamba-vs-literally-dev-for-developer-content-8bb0dadf3363", date: "2026-09-17" },
      { title: "From Figma to Next.js: How I Built a Functional UI Using Kombai", href: "https://javascript.plainenglish.io/from-figma-to-next-js-how-i-built-a-functional-ui-using-kombai-86f6151684a7", date: "2025-11-11" },
      { title: "Optimizing AWS Costs for AI Development in 2025", href: "https://tarunsingh24.medium.com/optimizing-aws-costs-for-ai-development-in-2025-f6c60090be7b", date: "2025-08-12" },
    ],
  },
];

// Profiles with no article list to show here.
export const writingProfiles = [
  { name: "daily.dev", href: "https://daily.dev/tarundev" },
  { name: "LinkedIn articles", href: "https://www.linkedin.com/in/tarunsingh24/recent-activity/articles/" },
  { name: "Archive: 700+ older articles (GeeksforGeeks and more)", href: "https://www.notion.so/27fcb5f0cd428020a91fc79018bbfe6e?pvs=25" },
];

export const testimonials = [
  {
    quote:
      "Working with Tarun was a pleasure. He helped us craft clear, engaging content on open source, ReactJS, and developer tooling, making complex topics accessible without losing depth.",
    name: "Larisa Ioana",
    role: "DevRel, Semaphore",
  },
  {
    quote:
      "Tarun always delivered publish-ready tech articles. His work required almost ZERO editing. He performed deep research, wrote engaging content, and created high-quality charts.",
    name: "Md Akhtar Hossain",
    role: "Founder, Blogwriters.in",
  },
  {
    quote:
      "His deep technical knowledge, combined with clear, engaging writing, consistently delivers high-quality content that resonates with the audience. Professional, reliable and a true collaborator.",
    name: "Krishnendra Pratap Singh",
    role: "Head of Content, GrowthTrack",
  },
  {
    quote:
      "He grasps complex topics quickly and translates them into clear, compelling narratives that resonate with our audience.",
    name: "Shahid Khan",
    role: "Content Manager, TutorialsPoint",
  },
  {
    quote: "Tarun is a talented and dependable developer with strong skills in hackathons and product development.",
    name: "Khushhal Garg",
    role: "Software Engineer, Unthinkable Solutions",
  },
];

export const education = [
  { degree: "MCA, Software Engineering", school: "USICT, GGSIPU", years: "2023 – 2025", score: "CGPA 8.71" },
  { degree: "BCA", school: "Maharaja Surajmal Institute, GGSIPU", years: "2019 – 2022", score: "CGPA 9.33" },
];

export const achievements = [
  "Selected for Google Summer of Code 2026 with the Open Transit Software Foundation",
  "Top 2.4% in LeetCode Biweekly Contest 162 (2025); 600+ problems solved",
  "700+ technical articles, 2.5M+ cumulative reads",
  "2× recognised by GeeksforGeeks as an exemplary technical writer",
  "Mentored 35+ students in open source (GSSoC 2022 & 2023)",
];

export const papers = [
  {
    title: "5G: The Stimulant to Digital Uprising in India",
    venue: "COM-IT-CON",
    year: "2022",
    href: "https://www.researchgate.net/publication/362706049_5G_The_Stimulant_to_Digital_Uprising_in_India",
  },
  {
    title: "An Analysis on Recommendation Systems in Machine Learning",
    venue: "IRJET",
    year: "2021",
    href: "https://www.researchgate.net/publication/354527303_An_Analysis_on_Recommendation_Systems_in_Machine_Learning",
  },
];

// /now page: update this every month or two. Keep it honest and short.
export const now = {
  updated: "2026-12-12",
  items: [
    {
      label: "work",
      text: "Building a value-based care analytics platform from scratch at Health Catalyst, end to end from data to UI.",
    },
    {
      label: "open source",
      text: "GSoC '26 wrapped in September. I'm still on OneBusAway Wayfinder: helping maintain it, shipping PRs, and onboarding new contributors.",
    },
    {
      label: "writing",
      text: "APM and observability pieces for AppSignal, plus posts on MCP servers and agentic dev tools on my own blog.",
    },
    {
      label: "mentoring",
      text: "Outside the project, I run 1:1 sessions for students preparing for open source and GSoC.",
      href: "https://topmate.io/tarunsingh24",
    },
  ],
};

// /uses page. Only list things you actually use; add hardware when you want to.
export const uses: { group: string; items: { name: string; note: string; href?: string }[] }[] = [
  {
    group: "editor & agents",
    items: [
      { name: "VS Code", note: "Daily editor at work and for open source.", href: "https://code.visualstudio.com" },
      { name: "Claude Code", note: "Terminal and editor agent for refactors, reviews and chores.", href: "https://claude.com/claude-code" },
      { name: "Cursor", note: "For agent-first sessions where I mostly review diffs.", href: "https://cursor.com" },
    ],
  },
  {
    group: "writing",
    items: [
      { name: "Excalidraw", note: "Every diagram in my articles.", href: "https://excalidraw.com" },
      { name: "Zed", note: "Clean code screenshots for articles.", href: "https://zed.dev" },
      { name: "MDX", note: "Blog posts live in this repo as MDX files." },
    ],
  },
  {
    group: "this site",
    items: [
      { name: "Next.js 16", note: "App Router, server components, no client JS on most pages.", href: "https://nextjs.org" },
      { name: "Tailwind CSS v4", note: "Styling, with a handful of theme tokens.", href: "https://tailwindcss.com" },
      { name: "Geist + Geist Mono", note: "Type, self-hosted through next/font.", href: "https://vercel.com/font" },
      { name: "Vercel", note: "Hosting and privacy-friendly analytics.", href: "https://vercel.com" },
    ],
  },
  {
    group: "machine",
    items: [{ name: "macOS", note: "Primary dev machine." }],
  },
];

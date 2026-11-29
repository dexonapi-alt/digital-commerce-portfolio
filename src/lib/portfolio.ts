import dexonPortraitUrl from "@/assets/images/dexon-portrait.webp";
import formeHeroUrl from "@/assets/images/forme-hero.webp";
import formeFullUrl from "@/assets/images/forme-full.webp";
import vantaHeroUrl from "@/assets/images/vanta-hero.webp";
import vantaFullUrl from "@/assets/images/vanta-full.webp";
import everloomHeroUrl from "@/assets/images/everloom-hero.webp";
import everloomFullUrl from "@/assets/images/everloom-full.webp";
import qualifyMyWorkUrl from "@/assets/images/qualifyflow/my-work.webp";
import qualifyDriverProfileUrl from "@/assets/images/qualifyflow/driver-profile.webp";
import qualifyScreeningInboxUrl from "@/assets/images/qualifyflow/screening-inbox.webp";
import qualifyReviewQueueUrl from "@/assets/images/qualifyflow/review-queue.webp";
import qualifyCasesUrl from "@/assets/images/qualifyflow/cases.webp";
import qualifyClientRequestsUrl from "@/assets/images/qualifyflow/client-requests.webp";
import qualifyCompanySettingsUrl from "@/assets/images/qualifyflow/company-settings.webp";
import pocketDashUrl from "@/assets/images/pocketflow-dashboard.webp";
import pocketFullUrl from "@/assets/images/pocketflow-full.webp";

export const portraitImage = {
  src: dexonPortraitUrl,
  width: 900,
  height: 1200,
  alt: "Portrait of Dexon Cabreros",
} as const;

export type CollectionSlug = "commerce" | "wordpress" | "platforms" | "ai";

export interface Collection {
  slug: CollectionSlug;
  index: string;
  name: string;
  short: string;
  line: string;
  /** CSS class that sets the collection accent tokens */
  theme: string;
}

export interface Shot {
  src: string;
  alt: string;
  /** "wide" = landscape screen, "tall" = full-page scroll capture */
  kind: "wide" | "tall";
  width?: number;
  height?: number;
  title?: string;
  caption?: string;
}

export interface WorkflowStep {
  step: string;
  title: string;
  detail: string;
}

export interface StackTool {
  name: string;
  icon: string;
}

export interface Project {
  slug: string;
  name: string;
  collection: CollectionSlug;
  collections?: CollectionSlug[];
  tagline: string;
  summary: string;
  platform: string;
  hosting?: string;
  status?: string;
  stack: StackTool[];
  liveUrl?: string;
  repoUrl?: string;
  cover: Shot;
  workflows?: WorkflowStep[];
  gallery: Shot[];
  notes: string[];
}

export const collections: Collection[] = [
  {
    slug: "commerce",
    index: "01",
    name: "Shopify & E-commerce",
    short: "Commerce",
    line: "Storefront UI, collection filtering, product views, and bag state.",
    theme: "theme-commerce",
  },
  {
    slug: "wordpress",
    index: "02",
    name: "WordPress & WooCommerce",
    short: "WordPress",
    line: "Content-led CMS architecture, editorial journals, and WooCommerce stores.",
    theme: "theme-wordpress",
  },
  {
    slug: "platforms",
    index: "03",
    name: "Business Platforms & SaaS",
    short: "Platforms",
    line: "Role-scoped operations software replacing spreadsheets and manual follow-up.",
    theme: "theme-platforms",
  },
  {
    slug: "ai",
    index: "04",
    name: "AI-Powered Software",
    short: "AI",
    line: "Financial software pairing deterministic cash-flow math with OpenRouter AI.",
    theme: "theme-ai",
  },
];

export const projects: Project[] = [
  {
    slug: "forme-headwear",
    name: "FORME Headwear",
    collection: "commerce",
    collections: ["commerce"],
    tagline: "Good form, worn daily.",
    summary:
      "Shopify storefront for everyday headwear — collection filtering, product views, header search, and a slide-out bag.",
    platform: "Shopify storefront architecture",
    hosting: "Vercel",
    stack: [
      { name: "Shopify", icon: "/assets/tech/shopify.svg" },
      { name: "React", icon: "/assets/tech/react.svg" },
      { name: "TypeScript", icon: "/assets/tech/typescript.svg" },
      { name: "Tailwind CSS", icon: "/assets/tech/tailwindcss.svg" },
    ],
    liveUrl: "https://forme-headwear.vercel.app/",
    repoUrl: "https://github.com/dexonapi-alt/forme-headwear",
    cover: {
      src: formeHeroUrl,
      alt: "FORME Headwear storefront home page",
      kind: "wide",
      width: 1600,
      height: 906,
    },
    gallery: [
      {
        src: formeFullUrl,
        alt: "Full FORME Headwear storefront page",
        kind: "tall",
        width: 1440,
        height: 2649,
      },
    ],
    notes: [
      "Collection lineup & category filtering",
      "Product detail pages with silhouette and variant views",
      "Slide-out shopping bag drawer and header search",
      "Deployed on Vercel",
    ],
  },
  {
    slug: "vanta",
    name: "VANTA",
    collection: "commerce",
    collections: ["commerce"],
    tagline: "Made for the everyday.",
    summary:
      "Shopify everyday apparel storefront — editorial monochrome layout, collection filtering, slide-out bag, and multi-step demo checkout.",
    platform: "Shopify storefront architecture",
    hosting: "Vercel",
    stack: [
      { name: "Shopify", icon: "/assets/tech/shopify.svg" },
      { name: "React", icon: "/assets/tech/react.svg" },
      { name: "TypeScript", icon: "/assets/tech/typescript.svg" },
      { name: "Tailwind CSS", icon: "/assets/tech/tailwindcss.svg" },
    ],
    liveUrl: "https://vanta-storefront-three.vercel.app/",
    repoUrl: "https://github.com/dexonapi-alt/vanta-storefront",
    cover: {
      src: vantaHeroUrl,
      alt: "VANTA everyday apparel storefront hero showing monochrome editorial photography",
      kind: "wide",
      width: 1600,
      height: 906,
    },
    gallery: [
      {
        src: vantaFullUrl,
        alt: "Full VANTA apparel storefront page",
        kind: "tall",
        width: 1440,
        height: 4062,
      },
    ],
    notes: [
      "Monochrome catalog across essentials, outerwear, bottoms, and accessories with specs and sizing",
      "New Arrivals and Worn on Repeat product grids with color swatches and best-seller tags",
      "Slide-out shopping bag drawer with live pricing, size selection, and persisted state",
      "Multi-step demo checkout with order review and shipping estimate",
      "Deployed on Vercel",
    ],
  },
  {
    slug: "everloom",
    name: "Everloom",
    collection: "wordpress",
    collections: ["wordpress"],
    tagline: "Bring nature into your everyday.",
    summary:
      "WordPress & WooCommerce home-goods site — category browsing, product pages, brand story, and an editorial journal.",
    platform: "WordPress / WooCommerce",
    hosting: "Vercel",
    stack: [
      { name: "WordPress", icon: "/assets/tech/wordpress.svg" },
      { name: "WooCommerce", icon: "/assets/tech/woocommerce.svg" },
      { name: "PHP", icon: "/assets/tech/php.svg" },
      { name: "MySQL", icon: "/assets/tech/mysql.svg" },
      { name: "TypeScript", icon: "/assets/tech/typescript.svg" },
    ],
    liveUrl: "https://everloom-wordpress.vercel.app/",
    repoUrl: "https://github.com/dexonapi-alt/everloom-wordpress",
    cover: {
      src: everloomHeroUrl,
      alt: "Everloom home page with bedroom hero image",
      kind: "wide",
      width: 1600,
      height: 769,
    },
    gallery: [
      {
        src: everloomFullUrl,
        alt: "Full Everloom website page",
        kind: "tall",
        width: 1440,
        height: 2925,
      },
    ],
    notes: [
      "Multi-page CMS structure: Shop, Our Story, Journal, and Contact",
      "Category-led product browsing across Bedroom, Bath, and Kitchen",
      "Editorial journal templates paired with commerce pages",
      "Deployed on Vercel",
    ],
  },
  {
    slug: "qualifyflow",
    name: "QualifyFlow",
    collection: "platforms",
    collections: ["platforms"],
    tagline: "Your work, in focus.",
    summary:
      "Role-scoped driver qualification platform — CSV intake, versioned requirements, private scanned evidence, cases, and client requests.",
    platform: "FastAPI + React web platform",
    stack: [
      { name: "React", icon: "/assets/tech/react.svg" },
      { name: "TypeScript", icon: "/assets/tech/typescript.svg" },
      { name: "FastAPI", icon: "/assets/tech/fastapi.svg" },
      { name: "SQLAlchemy", icon: "/assets/tech/sqlalchemy.svg" },
      { name: "PostgreSQL", icon: "/assets/tech/postgresql.svg" },
      { name: "Redis", icon: "/assets/tech/redis.svg" },
    ],
    repoUrl: "https://github.com/dexonapi-alt/qualifyflow",
    cover: {
      src: qualifyMyWorkUrl,
      alt: "QualifyFlow specialist 'My work' workspace showing driver files, next actions, and client work queue",
      kind: "wide",
      width: 1599,
      height: 899,
    },
    workflows: [
      {
        step: "01",
        title: "CSV metadata intake",
        detail:
          "5-header CSV validation, formula-injection guard, and durable intake jobs route receipts without creating unverified drivers.",
      },
      {
        step: "02",
        title: "Requirements & evidence",
        detail:
          "Versioned company requirements bind to employer engagements with private scanned PDF/image uploads and a separate scan worker.",
      },
      {
        step: "03",
        title: "Queue & exception cases",
        detail:
          "Missing or expiring items surface in the review queue; source corrections open guarded exception cases with encrypted event history.",
      },
      {
        step: "04",
        title: "Scoped access & requests",
        detail:
          "Company onboarding, MFA, invitations, and scoped staff assignments isolate tenant data; approved client requests stay in-app.",
      },
    ],
    gallery: [
      {
        src: qualifyDriverProfileUrl,
        alt: "QualifyFlow driver profile and onboarding evidence workflow",
        kind: "wide",
        width: 1599,
        height: 899,
        title: "Driver profile & qualification file",
        caption:
          "Employer engagement details, versioned requirement assignment, and private evidence upload steps.",
      },
      {
        src: qualifyScreeningInboxUrl,
        alt: "QualifyFlow screening intake showing structured CSV metadata receipts",
        kind: "wide",
        width: 1440,
        height: 960,
        title: "Screening intake",
        caption:
          "Structured CSV metadata receipts validated against schema rules and linked to matched driver files.",
      },
      {
        src: qualifyReviewQueueUrl,
        alt: "QualifyFlow requirement review queue showing missing evidence and items needing review",
        kind: "wide",
        width: 1440,
        height: 960,
        title: "Requirement review queue",
        caption:
          "Highlights missing evidence, recorded expiry dates, and pending reviews across active engagements.",
      },
      {
        src: qualifyCasesUrl,
        alt: "QualifyFlow exception cases queue with source correction and evidence review states",
        kind: "wide",
        width: 1440,
        height: 960,
        title: "Exception cases",
        caption:
          "Tracks source correction and evidence review cases with explicit owners and guarded state transitions.",
      },
      {
        src: qualifyClientRequestsUrl,
        alt: "QualifyFlow client correspondence view with in-app request and response history",
        kind: "wide",
        width: 1440,
        height: 1087,
        title: "Client correspondence",
        caption:
          "Approved in-app client requests, recipient response flow, and preserved communication history.",
      },
      {
        src: qualifyCompanySettingsUrl,
        alt: "QualifyFlow company access overview showing organization settings, locations, and account readiness",
        kind: "wide",
        width: 1440,
        height: 980,
        title: "Company access & readiness",
        caption:
          "Organization configuration, active locations, role-scoped people & access, and audit history.",
      },
    ],
    notes: [
      "Company onboarding, MFA, email invitations, and scoped staff assignments",
      "Driver identities, employer engagements, and versioned company requirements",
      "Private encrypted scanned evidence uploads processed by a separate scan worker",
      "Structured 5-column CSV metadata intake with formula-injection validation",
      "Exception cases, recorded administrative decisions, and approved in-app client requests",
      "Accuracy boundary: under active implementation on synthetic development data only — no legal qualification determination or production-readiness claim; provider/API links and external correspondence remain pending",
    ],
  },
  {
    slug: "pocketflow",
    name: "PocketFlow",
    collection: "ai",
    collections: ["ai"],
    tagline: "Your money, understood.",
    summary:
      "Salary-based finance planner — pay-cycle balances, purchase affordability dates, calendar projections, and OpenRouter AI chat.",
    platform: "Next.js 15 + NestJS SaaS",
    stack: [
      { name: "Next.js 15", icon: "/assets/tech/nextjs.svg" },
      { name: "NestJS", icon: "/assets/tech/nestjs.svg" },
      { name: "PostgreSQL", icon: "/assets/tech/postgresql.svg" },
      { name: "Prisma", icon: "/assets/tech/prisma.svg" },
      { name: "TypeScript", icon: "/assets/tech/typescript.svg" },
      { name: "Tailwind CSS", icon: "/assets/tech/tailwindcss.svg" },
    ],
    repoUrl: "https://github.com/dexonapi-alt/pocketflow",
    cover: {
      src: pocketDashUrl,
      alt: "PocketFlow financial planner dashboard showing available balance, cycle health, and weekly spend",
      kind: "wide",
      width: 1462,
      height: 861,
    },
    workflows: [
      {
        step: "01",
        title: "Salary & cycle anchor",
        detail:
          "Onboarding captures salary, biweekly or monthly pay schedule, next payday, and starting balance to track safe-to-spend per cycle.",
      },
      {
        step: "02",
        title: "Purchase affordability",
        detail:
          "GoalsService computes minimum paychecks and earliest safe purchase date from balance and savings rate, syncing tasks through Planned -> Saving -> Bought.",
      },
      {
        step: "03",
        title: "Calendar projections",
        detail:
          "Maps recurring fixed expenses and income onto a forward calendar so projected balances can be inspected on any future date.",
      },
      {
        step: "04",
        title: "Deterministic + AI forecast",
        detail:
          "Computes an exact 1–12 month baseline (income minus fixed and tracked variable costs) paired with OpenRouter chat, weekly pulse, and scenario views.",
      },
    ],
    gallery: [
      {
        src: pocketFullUrl,
        alt: "PocketFlow walkthrough showing dashboard, transaction log, AI savings forecast, calendar projections, tasks, and AI finance chat",
        kind: "tall",
        width: 1440,
        height: 4231,
        title: "Product walkthrough — Dashboard, Calendar projections, Purchase goals & AI chat",
        caption:
          "Includes balance & cycle health, transaction history, 1–12 month savings projections, calendar balance timeline, goal tasks, and OpenRouter AI chat.",
      },
    ],
    notes: [
      "Pay-cycle dashboard: available balance, safe-to-spend, and weekly spending",
      "Purchase affordability planner: minimum paychecks and earliest payday target date",
      "Calendar balance projections factoring recurring bills and salary dates",
      "Deterministic baseline savings forecast merged with OpenRouter optimistic/conservative views",
      "AI chat and weekly pulse grounded in user transaction history (falls back cleanly when OPENROUTER_API_KEY is unset)",
      "JWT authentication, salary setup wizard, and subscription tiers",
    ],
  },
];

export const owner = {
  name: "Dexon Cabreros",
  github: "https://github.com/dexonapi-alt",
  linkedin: "https://www.linkedin.com/in/dexon-cabreros-02b74740b/",
  email: "dexoncabreros.dis@gmail.com",
};

export const getCollection = (slug: string) => collections.find((c) => c.slug === slug);
export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
export const projectsIn = (slug: CollectionSlug) =>
  projects.filter((p) => p.collections?.includes(slug) ?? p.collection === slug);

export interface CapabilityGroup {
  id: string;
  index: string;
  title: string;
  theme: string;
  tools: StackTool[];
}

export const capabilities: CapabilityGroup[] = [
  {
    id: "web",
    index: "01",
    title: "Languages & Web",
    theme: "theme-commerce",
    tools: [
      { name: "Python", icon: "/assets/tech/python.svg" },
      { name: "TypeScript", icon: "/assets/tech/typescript.svg" },
      { name: "JavaScript", icon: "/assets/tech/javascript.svg" },
      { name: "PHP", icon: "/assets/tech/php.svg" },
      { name: "Node.js", icon: "/assets/tech/nodejs.svg" },
      { name: "FastAPI", icon: "/assets/tech/fastapi.svg" },
      { name: "NestJS", icon: "/assets/tech/nestjs.svg" },
      { name: "Express.js", icon: "/assets/tech/express.svg" },
      { name: "WebSockets", icon: "/assets/tech/websockets.svg" },
      { name: "React", icon: "/assets/tech/react.svg" },
      { name: "Next.js", icon: "/assets/tech/nextjs.svg" },
      { name: "Tailwind CSS", icon: "/assets/tech/tailwindcss.svg" },
    ],
  },
  {
    id: "data",
    index: "02",
    title: "Database & Data",
    theme: "theme-platforms",
    tools: [
      { name: "PostgreSQL", icon: "/assets/tech/postgresql.svg" },
      { name: "MySQL", icon: "/assets/tech/mysql.svg" },
      { name: "Redis", icon: "/assets/tech/redis.svg" },
      { name: "Prisma", icon: "/assets/tech/prisma.svg" },
      { name: "SQLAlchemy", icon: "/assets/tech/sqlalchemy.svg" },
      { name: "Alembic", icon: "/assets/tech/alembic.svg" },
      { name: "pandas", icon: "/assets/tech/pandas.svg" },
    ],
  },
  {
    id: "integrations",
    index: "03",
    title: "Integrations & Commerce",
    theme: "theme-wordpress",
    tools: [
      { name: "Shopify", icon: "/assets/tech/shopify.svg" },
      { name: "WordPress", icon: "/assets/tech/wordpress.svg" },
      { name: "WooCommerce", icon: "/assets/tech/woocommerce.svg" },
      { name: "GoHighLevel", icon: "/assets/tech/gohighlevel.svg" },
      { name: "Authorize.Net", icon: "/assets/tech/authorizenet.svg" },
      { name: "REST APIs", icon: "/assets/tech/openapi.svg" },
    ],
  },
  {
    id: "cloud",
    index: "04",
    title: "Cloud & Operations",
    theme: "theme-platforms",
    tools: [
      { name: "GCP", icon: "/assets/tech/googlecloud.svg" },
      { name: "Cloudflare", icon: "/assets/tech/cloudflare.svg" },
      { name: "Linux", icon: "/assets/tech/linux.svg" },
      { name: "Ubuntu", icon: "/assets/tech/ubuntu.svg" },
      { name: "Docker", icon: "/assets/tech/docker.svg" },
      { name: "Nginx", icon: "/assets/tech/nginx.svg" },
      { name: "Gunicorn", icon: "/assets/tech/gunicorn.svg" },
      { name: "PM2", icon: "/assets/tech/pm2.svg" },
      { name: "CI / CD", icon: "/assets/tech/githubactions.svg" },
    ],
  },
  {
    id: "practices",
    index: "05",
    title: "Engineering & AI Workflow",
    theme: "theme-ai",
    tools: [
      { name: "Claude", icon: "/assets/tech/claude.svg" },
      { name: "Anthropic", icon: "/assets/tech/anthropic.svg" },
      { name: "Cursor", icon: "/assets/tech/cursor.svg" },
      { name: "Git", icon: "/assets/tech/git.svg" },
    ],
  },
];

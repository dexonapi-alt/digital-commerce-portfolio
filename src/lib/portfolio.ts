const formeHeroUrl = "/assets/aistudio/forme-headwear-screenshot_170bda55.png";
const formeFullUrl = "/assets/aistudio/forme-headwear-full-website-view_11688973.png";
const everloomHeroUrl = "/assets/aistudio/everloom-wordpress_e887bf76.png";
const everloomFullUrl = "/assets/aistudio/everloom-wordpress-full-website-view_0574b2dc.png";
const qualifyDashUrl = "/assets/aistudio/qualifyflow-saas-dashboard-screenshot_a07d4820.png";
const pocketDashUrl = "/assets/aistudio/pocketflow-ai-dashboard_740120ac.png";
const pocketFullUrl = "/assets/aistudio/pocketflow-full-website-view_f4c72163.png";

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
  width: number;
  height: number;
}

export interface Project {
  slug: string;
  name: string;
  collection: CollectionSlug;
  tagline: string;
  summary: string;
  platform: string;
  hosting?: string;
  liveUrl?: string;
  repoUrl?: string;
  cover: Shot;
  gallery: Shot[];
  notes: string[];
}

export const collections: Collection[] = [
  {
    slug: "commerce",
    index: "01",
    name: "Shopify & E-commerce",
    short: "Commerce",
    line: "Storefronts where the product does the talking.",
    theme: "theme-commerce",
  },
  {
    slug: "wordpress",
    index: "02",
    name: "WordPress & WooCommerce",
    short: "WordPress",
    line: "Content-led sites and stores, built to be managed.",
    theme: "theme-wordpress",
  },
  {
    slug: "platforms",
    index: "03",
    name: "Business Platforms & SaaS",
    short: "Platforms",
    line: "Software that keeps operational work moving.",
    theme: "theme-platforms",
  },
  {
    slug: "ai",
    index: "04",
    name: "AI-Powered Software",
    short: "AI",
    line: "Everyday tools with intelligence built in.",
    theme: "theme-ai",
  },
];

export const projects: Project[] = [
  {
    slug: "forme-headwear",
    name: "FORME Headwear",
    collection: "commerce",
    tagline: "Good form, worn daily.",
    summary:
      "A Shopify storefront for an everyday headwear label — editorial imagery, a focused lineup of silhouettes and a quiet path from discovery to bag.",
    platform: "Shopify",
    hosting: "Vercel",
    liveUrl: "https://forme-headwear.vercel.app/",
    repoUrl: "https://github.com/dexonapi-alt/forme-headwear",
    cover: {
      src: formeHeroUrl,
      alt: "FORME Headwear storefront home page",
      kind: "wide",
      width: 1905,
      height: 1079,
    },
    gallery: [
      {
        src: formeFullUrl,
        alt: "Full FORME Headwear storefront page",
        kind: "tall",
        width: 1912,
        height: 3517,
      },
    ],
    notes: [
      "Shopify storefront",
      "Deployed on Vercel",
      "Collection and product lineup",
      "Bag and search in the header",
    ],
  },
  {
    slug: "everloom",
    name: "Everloom",
    collection: "wordpress",
    tagline: "Bring nature into your everyday.",
    summary:
      "A WordPress site for a home-goods brand built around natural materials — calm photography, a shop, a story and a journal.",
    platform: "WordPress",
    hosting: "Vercel",
    liveUrl: "https://everloom-wordpress.vercel.app/",
    repoUrl: "https://github.com/dexonapi-alt/everloom-wordpress",
    cover: {
      src: everloomHeroUrl,
      alt: "Everloom home page with bedroom hero image",
      kind: "wide",
      width: 1905,
      height: 916,
    },
    gallery: [
      {
        src: everloomFullUrl,
        alt: "Full Everloom website page",
        kind: "tall",
        width: 1912,
        height: 3884,
      },
    ],
    notes: ["WordPress", "Deployed on Vercel", "Shop, Our Story, Journal and Contact pages"],
  },
  {
    slug: "qualifyflow",
    name: "QualifyFlow",
    collection: "platforms",
    tagline: "Your work, in focus.",
    summary:
      "An operations platform for managing driver files — screening, review queues, cases and client requests in one calm workspace.",
    platform: "Web application",
    repoUrl: "https://github.com/dexonapi-alt/qualifyflow",
    cover: {
      src: qualifyDashUrl,
      alt: "QualifyFlow 'My work' dashboard",
      kind: "wide",
      width: 1599,
      height: 899,
    },
    gallery: [],
    notes: [
      "Driver workspace",
      "Screening inbox and review queue",
      "Cases, client requests and decisions",
      "Shown here with synthetic data",
    ],
  },
  {
    slug: "pocketflow",
    name: "PocketFlow",
    collection: "ai",
    tagline: "Your money, understood.",
    summary:
      "An AI-powered financial planner — balance, spending and pay cycles at a glance, with an AI chat to talk through your money.",
    platform: "Web application",
    repoUrl: "https://github.com/dexonapi-alt/pocketflow",
    cover: {
      src: pocketDashUrl,
      alt: "PocketFlow financial planner dashboard",
      kind: "wide",
      width: 1462,
      height: 861,
    },
    gallery: [
      {
        src: pocketFullUrl,
        alt: "Full PocketFlow dashboard page",
        kind: "tall",
        width: 1912,
        height: 5618,
      },
    ],
    notes: [
      "AI chat",
      "Transactions, calendar and tasks",
      "Cycle health and weekly spend",
      "Plans",
    ],
  },
];

export const portraitImage = {
  src: "/assets/aistudio/dexon-portrait_03d9cc44.jpeg",
  alt: "Portrait of Dexon Cabreros",
  width: 3024,
  height: 4032,
};

export const owner = {
  name: "Dexon Cabreros",
  github: "https://github.com/dexonapi-alt",
  linkedin: "https://www.linkedin.com/in/dexon-cabreros-02b74740b/",
  email: "dexoncabreros.dis@gmail.com",
};

export const getCollection = (slug: string) => collections.find((c) => c.slug === slug);
export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
export const projectsIn = (slug: CollectionSlug) => projects.filter((p) => p.collection === slug);

export interface StackTool {
  name: string;
  icon: string;
}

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
      { name: "MongoDB", icon: "/assets/tech/mongodb.svg" },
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
    title: "Integrations & Automation",
    theme: "theme-wordpress",
    tools: [
      { name: "Shopify", icon: "/assets/tech/shopify.svg" },
      { name: "WordPress", icon: "/assets/tech/wordpress.svg" },
      { name: "WooCommerce", icon: "/assets/tech/woocommerce.svg" },
      { name: "GoHighLevel", icon: "/assets/tech/gohighlevel.svg" },
      { name: "Authorize.Net", icon: "/assets/tech/authorizenet.svg" },
      { name: "Zapier", icon: "/assets/tech/zapier.svg" },
      { name: "REST APIs", icon: "/assets/tech/openapi.svg" },
    ],
  },
  {
    id: "cloud",
    index: "04",
    title: "Cloud & DevOps",
    theme: "theme-platforms",
    tools: [
      { name: "GCP", icon: "/assets/tech/googlecloud.svg" },
      { name: "AWS", icon: "/assets/tech/aws.svg" },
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

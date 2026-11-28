import formeHero from "@/assets/forme_hero.webp.asset.json";
import formeFull from "@/assets/forme_full.webp.asset.json";
import everloomHero from "@/assets/everloom_hero.webp.asset.json";
import everloomFull from "@/assets/everloom_full.webp.asset.json";
import qualifyDash from "@/assets/qualifyflow_dashboard.webp.asset.json";
import pocketDash from "@/assets/pocketflow_dashboard.webp.asset.json";
import pocketFull from "@/assets/pocketflow_full.webp.asset.json";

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
    cover: { src: formeHero.url, alt: "FORME Headwear storefront home page", kind: "wide" },
    gallery: [{ src: formeFull.url, alt: "Full FORME Headwear storefront page", kind: "tall" }],
    notes: ["Shopify storefront", "Deployed on Vercel", "Collection and product lineup", "Bag and search in the header"],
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
    cover: { src: everloomHero.url, alt: "Everloom home page with bedroom hero image", kind: "wide" },
    gallery: [{ src: everloomFull.url, alt: "Full Everloom website page", kind: "tall" }],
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
    cover: { src: qualifyDash.url, alt: "QualifyFlow 'My work' dashboard", kind: "wide" },
    gallery: [],
    notes: ["Driver workspace", "Screening inbox and review queue", "Cases, client requests and decisions", "Shown here with synthetic data"],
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
    cover: { src: pocketDash.url, alt: "PocketFlow financial planner dashboard", kind: "wide" },
    gallery: [{ src: pocketFull.url, alt: "Full PocketFlow dashboard page", kind: "tall" }],
    notes: ["AI chat", "Transactions, calendar and tasks", "Cycle health and weekly spend", "Plans"],
  },
];

export const owner = {
  name: "Dexon Cabreros",
  github: "https://github.com/dexonapi-alt",
  email: "dexoncabreros.dis@gmail.com",
};

export const getCollection = (slug: string) => collections.find((c) => c.slug === slug);
export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
export const projectsIn = (slug: CollectionSlug) => projects.filter((p) => p.collection === slug);

import posHubImg from "@/assets/images/case-study-pos-hub.webp";
import dataReconcileImg from "@/assets/images/case-study-data-reconcile.webp";
import workflowSpeedImg from "@/assets/images/case-study-workflow-speed.webp";
import type { StackTool } from "./portfolio";

export interface CaseStudy {
  id: "pos-ecosystem" | "data-reconciliation" | "operational-automation";
  index: string;
  title: string;
  quote: string;
  headlineMetric: string;
  metricLabel: string;
  plainSummary: string;
  theme: string;
  image: {
    src: string;
    alt: string;
    width: number;
    height: number;
  };
  organization: string;
  timeline: string;
  problem: string;
  solution: string;
  results: string[];
  stack: StackTool[];
}

export const caseStudies: CaseStudy[] = [
  {
    id: "pos-ecosystem",
    index: "01",
    title: "POS & Storefront System",
    quote: "One hub replaced four disconnected tools.",
    headlineMetric: "9,000+",
    metricLabel: "customer profiles synced",
    plainSummary:
      "Connected the in-store register, online store, payments, CRM, and suppliers so stock and customer records stayed in sync.",
    theme: "theme-platforms",
    image: {
      src: posHubImg,
      alt: "Central hardware hub connected cleanly to four modular system blocks on warm stone",
      width: 1376,
      height: 768,
    },
    organization: "Doctor Studios · US Healthcare",
    timeline: "May 2024 – Jul 2026",
    problem:
      "The in-store register, WooCommerce store, GoHighLevel CRM, and supplier feeds all ran separately—leaving teams with mismatched stock and duplicate customer records.",
    solution:
      "I built the core POS with React, FastAPI, PostgreSQL, and Redis, added Authorize.Net payment and subscription flows, wrapped supplier APIs in PHP, and secured all 12 Linux VMs with Docker, Nginx, GCP, and Cloudflare.",
    results: [
      "9,000+ customer profiles kept in sync across POS, WooCommerce, and CRM",
      "Retail checkout, online orders, and recurring subscriptions run in one place",
      "Zero manual handoffs between store sales and fulfillment",
    ],
    stack: [
      { name: "React", icon: "/assets/tech/react.svg" },
      { name: "FastAPI", icon: "/assets/tech/fastapi.svg" },
      { name: "PostgreSQL", icon: "/assets/tech/postgresql.svg" },
      { name: "Redis", icon: "/assets/tech/redis.svg" },
      { name: "Authorize.Net", icon: "/assets/tech/authorizenet.svg" },
      { name: "WooCommerce", icon: "/assets/tech/woocommerce.svg" },
      { name: "GoHighLevel", icon: "/assets/tech/gohighlevel.svg" },
      { name: "PHP", icon: "/assets/tech/php.svg" },
      { name: "Docker", icon: "/assets/tech/docker.svg" },
      { name: "Nginx", icon: "/assets/tech/nginx.svg" },
      { name: "GCP", icon: "/assets/tech/googlecloud.svg" },
      { name: "Cloudflare", icon: "/assets/tech/cloudflare.svg" },
    ],
  },
  {
    id: "data-reconciliation",
    index: "02",
    title: "Nightly Catalog & Data Checks",
    quote: "Catch the bad price at midnight, never at checkout.",
    headlineMetric: "1,200+",
    metricLabel: "items checked every night",
    plainSummary:
      "Automated nightly Python checks to match supplier SKUs, catch pricing or stock errors, and safely clean up duplicate records.",
    theme: "theme-wordpress",
    image: {
      src: dataReconcileImg,
      alt: "Scattered dark tiles passing through an alignment bar into neat rows on warm stone",
      width: 1376,
      height: 768,
    },
    organization: "Doctor Studios · US Healthcare",
    timeline: "Jan 2025 – Jul 2026",
    problem:
      "Supplier prices shifted constantly, product SKUs didn't match across systems, and duplicate customer and order records piled up over time.",
    solution:
      "I wrote nightly Python and pandas verification jobs to match supplier SKUs, check prices and stock before updating live stores, and merge duplicate customers safely without breaking past orders.",
    results: [
      "1,200+ products & services verified automatically every night",
      "Duplicate customer and order records cleaned with 100% history preserved",
      "Wrong supplier prices and unlinked SKUs caught before customers order",
    ],
    stack: [
      { name: "Python", icon: "/assets/tech/python.svg" },
      { name: "pandas", icon: "/assets/tech/pandas.svg" },
      { name: "PostgreSQL", icon: "/assets/tech/postgresql.svg" },
      { name: "MySQL", icon: "/assets/tech/mysql.svg" },
      { name: "PHP", icon: "/assets/tech/php.svg" },
      { name: "WooCommerce", icon: "/assets/tech/woocommerce.svg" },
      { name: "Redis", icon: "/assets/tech/redis.svg" },
    ],
  },
  {
    id: "operational-automation",
    index: "03",
    title: "Bulk Upload & Workflow Speed",
    quote: "Four hours of clicking became one spreadsheet drop.",
    headlineMetric: "3–5h → 3–5m",
    metricLabel: "saved on recurring updates",
    plainSummary:
      "Replaced hours of one-by-one manual data entry with a drag-and-drop CSV importer and automatic cross-system updates.",
    theme: "theme-commerce",
    image: {
      src: workflowSpeedImg,
      alt: "Tall stack of paper cards on the left contrasted with a single sleek tray gliding on a steel track on the right",
      width: 1376,
      height: 768,
    },
    organization: "Doctor Studios · US Healthcare",
    timeline: "Jan 2025 – Jul 2026",
    problem:
      "Updating products, services, or subscription plans meant editing items one by one and copying changes across WooCommerce and GoHighLevel—taking 3 to 5 hours every cycle.",
    solution:
      "I built a drag-and-drop CSV bulk importer that checks physical products, services, and subscriptions in one file, updates only changed fields, and syncs connected systems via REST APIs and webhooks.",
    results: [
      "3–5 hours of manual updates reduced to 3–5 minutes",
      "Operations team runs bulk catalog updates without developer help",
      "Double data entry eliminated across POS, store, and CRM",
    ],
    stack: [
      { name: "React", icon: "/assets/tech/react.svg" },
      { name: "FastAPI", icon: "/assets/tech/fastapi.svg" },
      { name: "Python", icon: "/assets/tech/python.svg" },
      { name: "PostgreSQL", icon: "/assets/tech/postgresql.svg" },
      { name: "Redis", icon: "/assets/tech/redis.svg" },
      { name: "WooCommerce", icon: "/assets/tech/woocommerce.svg" },
      { name: "GoHighLevel", icon: "/assets/tech/gohighlevel.svg" },
      { name: "REST APIs", icon: "/assets/tech/openapi.svg" },
    ],
  },
];

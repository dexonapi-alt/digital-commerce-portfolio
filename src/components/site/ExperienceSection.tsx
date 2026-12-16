import { useState } from "react";
import { Gem } from "lucide-react";
import { Reveal } from "./Reveal";

interface Role {
  id: string;
  title: string;
  employmentType: string;
  period: string;
  location?: string;
  summary: string;
  highlightsTitle?: string;
  highlights: string[];
  closing?: string;
  skills?: string;
}

interface ExperienceGroup {
  id: string;
  organization: string;
  subtitle?: string;
  totalDuration?: string;
  location?: string;
  logo: "dexon" | "doctor-studios" | "trides";
  roles: Role[];
  skills?: string;
}

export type ExperienceCompanyName = "Clasofied Inc." | "Doctor Studios";

function getExperienceData(companyName: ExperienceCompanyName): ExperienceGroup[] {
  return [
    {
      id: "present",
      organization: "Independent Practice",
      totalDuration: "Present",
      location: "Remote",
      logo: "dexon",
      roles: [
        {
          id: "present-builder",
          title: "Product, Software & Web Designer / Developer",
          employmentType: "Independent · Present",
          period: "Jul 2026 – Present",
          summary:
            "Prototype storefronts in Figma, design and build distinct brand experiences, and engineer role-scoped operations software (QualifyFlow) and salary-cycle AI finance software (PocketFlow) — owning the full build from UI to backend APIs, data models, and Vercel deployment.",
          highlightsTitle: "Current storefronts, web craft & systems",
          highlights: [
            "VANTA (Shopify, apparel): editorial monochrome layout with serif display type and high-impact neutral photography; New Arrivals and Worn on Repeat product grids with color swatches and best-seller tags; collection filtering, a slide-out bag with live pricing and size selection, and a multi-step demo checkout. Fully mobile-optimized.",
            "FORME Headwear (Shopify): editorial full-bleed hero, muted neutral palette, and a clean four-product lineup that keeps attention on the hats; variant views, slide-out bag, and header search.",
            "Everloom (WordPress / WooCommerce): soft sage-and-cream palette, serif typography, and category-led browsing across Bedroom, Bath, and Kitchen, paired with editorial journal pages so the brand story sits next to the products.",
            "Portfolio: designed and built as a showcase of the same craft, with serif display type and italic accents, warm off-white palette, a tinted backdrop per project, browser-frame mockups, scroll-through previews, and a responsive mobile layout.",
            "QualifyFlow (role-scoped operations platform): FastAPI, SQLAlchemy, Alembic, PostgreSQL, Redis, and React/Vite driver qualification platform featuring company-scoped RBAC, MFA, encrypted private evidence with a separate scan worker, 5-column CSV intake with formula-injection validation, and durable case-routing jobs.",
            "PocketFlow (salary-cycle planner): Next.js 15, NestJS, Prisma, and PostgreSQL planner computing minimum paychecks and earliest safe purchase dates across recurring bills, paired with deterministic 1–12 month savings baselines and OpenRouter AI chat/insights with offline fallback.",
          ],
        },
      ],
      skills:
        "Figma · FastAPI · SQLAlchemy · Next.js 15 · NestJS · PostgreSQL · Prisma · Redis · React · TypeScript · Shopify · WordPress",
    },
    {
      id: "doctor-studios",
      organization: companyName,
      totalDuration: "2 yrs 3 mos",
      location: "United States · Remote",
      logo: "doctor-studios",
      roles: [
        {
          id: "ds-integration",
          title: "Systems Integration Engineer",
          employmentType: "Full-time",
          period: "Jan 2025 – Jul 2026 · 1 yr 7 mos",
          summary: `Expanded from full-stack development into owning integrations, data quality, and automation across the systems ${companyName} used to run daily operations.`,
          highlightsTitle: "Key responsibilities & achievements",
          highlights: [
            "Built bidirectional REST API and webhook integrations linking the POS, WooCommerce, GoHighLevel, and supplier systems, supporting workflows involving 9,000+ customer profiles.",
            "Built and maintained a PHP-based supplier integration connecting multiple APIs, mapping external fields to internal product records.",
            "Developed nightly reconciliation for 1,200+ products and services, validating supplier pricing and inventory and syncing updates across systems.",
            "Built a drag-and-drop CSV bulk-import feature so operations could update existing products and inventory without manual, one-by-one entry, across physical products, services, and subscriptions.",
            "Wrote Python scripts to clean and deduplicate customer and order records while preserving relationships.",
            "Troubleshot sync failures across external APIs, application code, PostgreSQL, Redis, and logs.",
            "Reduced recurring product and order operations from 3–5 hours to roughly 3–5 minutes.",
          ],
          closing:
            "Worked directly with operations to identify repetitive workflows, resolve data mismatches, and keep integrations dependable in production.",
        },
        {
          id: "ds-fullstack",
          title: "Full Stack Developer",
          employmentType: "Contract",
          period: "May 2024 – Jan 2025 · 9 mos",
          summary: `Built and maintained production software for ${companyName}, a US healthcare business. As the primary full-stack engineer, I worked closely with operations to keep its POS and related applications reliable during daily use.`,
          highlightsTitle: "Key responsibilities & achievements",
          highlights: [
            "Developed a POS platform using React, FastAPI, PostgreSQL, and Redis, supporting checkout, subscriptions, customers, products, inventory, and e-commerce.",
            "Built backend APIs, database logic, and Authorize.Net payment workflows across different product and subscription types.",
            "Diagnosed production problems across frontend behavior, API requests, databases, Redis, and server logs.",
            "Managed Linux/Ubuntu deployments using Docker, Nginx, Gunicorn, PM2, and SSH.",
            "Reviewed and merged PRs, improved release processes with CI/CD, and contributed to security hardening across 12 production VMs using GCP and Cloudflare protections.",
          ],
          closing:
            "Worked with the operations team to translate real business needs into production-ready application features.",
        },
      ],
      skills:
        "React.js · FastAPI · Python · PHP · PostgreSQL · Redis · WooCommerce · GoHighLevel · Docker · CI/CD",
    },
    {
      id: "trides",
      organization: "Trides",
      location: "Dubai, United Arab Emirates · Remote",
      logo: "trides",
      roles: [
        {
          id: "trides-swe",
          title: "Software Engineer",
          employmentType: "Trides · Part-time",
          period: "Sep 2023 – Jan 2024 · 5 mos",
          location: "Dubai, United Arab Emirates · Remote",
          summary:
            "Built frontend and backend features for a production aviation planning and operations platform, focusing on transactional data integrity, live state sync, and failure-resilient APIs.",
          highlightsTitle: "Technical highlights",
          highlights: [
            "Shipped full-stack workflows across Next.js, NestJS, TypeScript, PostgreSQL, Prisma, and Redis.",
            "Implemented authentication, request validation, and WebSocket-based live client-server updates.",
            "Used PostgreSQL/Prisma transactions where multi-step operations had to succeed or fail atomically, alongside Redis caching for latency-sensitive endpoints.",
            "Applied idempotency keys, concurrency controls, and retry handling to prevent duplicate mutations under retried or failed requests.",
            "Debugged issues across UI state, API handlers, database queries, and WebSocket communication through PR reviews and live production releases.",
          ],
        },
      ],
      skills: "TypeScript · Next.js · NestJS · PostgreSQL · Prisma · Redis · WebSockets",
    },
  ];
}

const ALL_ROLE_IDS = ["present-builder", "ds-integration", "ds-fullstack", "trides-swe"];

function OrganizationLogo({ logo }: { logo: ExperienceGroup["logo"] }) {
  if (logo === "doctor-studios") {
    return (
      <div
        className="flex size-12 shrink-0 items-center justify-center rounded-xl border border-black/10 bg-[#e6ee23] text-[#14170c]"
        aria-hidden
      >
        <svg viewBox="0 0 32 32" className="size-7" fill="none">
          <path
            d="M4 16h5l2.5-6.5 3.5 13 3.5-10 2.5 3.5h7"
            stroke="currentColor"
            strokeWidth="2.1"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path d="M9 7v18M23 7v18" stroke="currentColor" strokeWidth="1.5" strokeOpacity="0.45" />
        </svg>
      </div>
    );
  }

  if (logo === "trides") {
    return (
      <div
        className="flex size-12 shrink-0 items-center justify-center rounded-xl border border-border bg-white text-[#1570ef]"
        aria-hidden
      >
        <svg viewBox="0 0 36 36" className="size-8" fill="none">
          <path
            d="M6 16.5h15.5l4-3.5M9.5 20.5h11l3-2.5"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <text
            x="18"
            y="21"
            textAnchor="middle"
            fill="currentColor"
            fontSize="8.5"
            fontWeight="700"
            fontFamily="system-ui, sans-serif"
            letterSpacing="-0.03em"
          >
            Trides
          </text>
        </svg>
      </div>
    );
  }

  return (
    <div
      className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-foreground text-background"
      aria-hidden
    >
      <span className="font-display text-xl leading-none">
        D<span className="opacity-60">.</span>
      </span>
    </div>
  );
}

export function ExperienceSection({
  companyName = "Clasofied Inc.",
}: {
  companyName?: ExperienceCompanyName;
}) {
  const experienceData = getExperienceData(companyName);
  const [expanded, setExpanded] = useState<Record<string, boolean>>({
    "present-builder": true,
  });

  const allExpanded = ALL_ROLE_IDS.every((id) => expanded[id]);

  const toggleRole = (id: string) => {
    setExpanded((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const toggleAll = () => {
    const nextValue = !allExpanded;
    const nextState: Record<string, boolean> = {};
    for (const id of ALL_ROLE_IDS) {
      nextState[id] = nextValue;
    }
    setExpanded(nextState);
  };

  return (
    <section id="experience" className="scroll-mt-20 border-t border-border bg-background">
      <div className="mx-auto max-w-7xl px-6 py-28 md:py-40">
        <Reveal>
          <div className="grid grid-cols-[minmax(0,1fr)_auto] items-end gap-6">
            <div className="min-w-0">
              <p className="eyebrow">05 — Experience</p>
              <h2 className="mt-4 font-display text-5xl leading-none tracking-tight text-foreground md:text-7xl">
                Production systems, <em className="text-muted-foreground">before &amp; now.</em>
              </h2>
              <p className="mt-5 max-w-lg text-muted-foreground">
                From aviation planning platforms and US healthcare operations to custom Shopify
                storefronts, WordPress sites, and AI software today.
              </p>
            </div>
            <button
              type="button"
              onClick={toggleAll}
              className="hidden shrink-0 rounded-full border border-border px-4 py-2 text-sm text-foreground transition-colors hover:bg-muted sm:inline-flex"
            >
              {allExpanded ? "Collapse details" : "Expand all details"}
            </button>
          </div>
        </Reveal>

        <Reveal delay={100} className="mt-14">
          <div className="overflow-hidden rounded-2xl border border-border bg-card">
            <div className="flex items-center justify-between border-b border-border px-6 py-5 md:px-10">
              <h3 className="text-lg font-medium tracking-tight text-foreground">Experience</h3>
              <button
                type="button"
                onClick={toggleAll}
                className="text-xs text-muted-foreground underline underline-offset-4 transition-colors hover:text-foreground sm:hidden"
              >
                {allExpanded ? "Collapse all" : "Expand all"}
              </button>
            </div>

            <div className="divide-y divide-border">
              {experienceData.map((group) => {
                const isGroupedRoles = group.roles.length > 1;
                return (
                  <div key={group.id} className="px-6 py-8 md:px-10 md:py-10">
                    {isGroupedRoles ? (
                      <div className="grid grid-cols-[48px_minmax(0,1fr)] gap-4 md:gap-5">
                        <OrganizationLogo logo={group.logo} />

                        <div className="min-w-0">
                          <div>
                            <h4 className="text-base font-semibold text-foreground md:text-lg">
                              {group.organization}
                            </h4>
                            <p className="mt-0.5 text-sm text-muted-foreground tabular-nums">
                              {group.totalDuration}
                            </p>
                            {group.location && (
                              <p className="text-sm text-muted-foreground">{group.location}</p>
                            )}
                          </div>

                          <div className="mt-6 space-y-8">
                            {group.roles.map((role, roleIdx) => {
                              const isOpen = !!expanded[role.id];
                              const isLastRole = roleIdx === group.roles.length - 1;
                              return (
                                <div key={role.id} className="relative pl-6 md:pl-7">
                                  {/* LinkedIn-style timeline node & vertical rail */}
                                  <span
                                    aria-hidden
                                    className="absolute left-0 top-2 size-2.5 rounded-full bg-muted-foreground/45 ring-4 ring-card"
                                  />
                                  {!isLastRole && (
                                    <span
                                      aria-hidden
                                      className="absolute bottom-[-2rem] left-[4.5px] top-5 w-px bg-border"
                                    />
                                  )}

                                  <RoleContent
                                    role={role}
                                    isOpen={isOpen}
                                    onToggle={() => toggleRole(role.id)}
                                  />
                                </div>
                              );
                            })}
                          </div>

                          {group.skills && <SkillsLine skills={group.skills} />}
                        </div>
                      </div>
                    ) : (
                      group.roles.map((role) => {
                        const isOpen = !!expanded[role.id];
                        return (
                          <div
                            key={role.id}
                            className="grid grid-cols-[48px_minmax(0,1fr)] gap-4 md:gap-5"
                          >
                            <OrganizationLogo logo={group.logo} />
                            <div className="min-w-0">
                              <RoleContent
                                role={role}
                                isOpen={isOpen}
                                onToggle={() => toggleRole(role.id)}
                                location={role.location ?? group.location}
                              />
                              {group.skills && <SkillsLine skills={group.skills} />}
                            </div>
                          </div>
                        );
                      })
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function RoleContent({
  role,
  isOpen,
  onToggle,
  location,
}: {
  role: Role;
  isOpen: boolean;
  onToggle: () => void;
  location?: string | undefined;
}) {
  return (
    <div>
      <h4 className="text-base font-semibold text-foreground md:text-lg">{role.title}</h4>
      <p className="mt-0.5 text-sm text-foreground/85">{role.employmentType}</p>
      <p className="mt-0.5 text-sm text-muted-foreground tabular-nums">{role.period}</p>
      {location && <p className="text-sm text-muted-foreground">{location}</p>}

      <p className="mt-3 max-w-3xl text-sm leading-relaxed text-foreground/90">{role.summary}</p>

      {isOpen && (
        <div className="mt-4 max-w-3xl space-y-3">
          {role.highlightsTitle && (
            <p className="text-xs font-medium uppercase tracking-[0.12em] text-muted-foreground">
              {role.highlightsTitle}
            </p>
          )}
          <ul className="space-y-2 text-sm leading-relaxed text-muted-foreground">
            {role.highlights.map((item) => (
              <li key={item} className="flex gap-2.5">
                <span aria-hidden className="mt-2 size-1 shrink-0 rounded-full bg-foreground/40" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
          {role.closing && (
            <p className="pt-1 text-sm leading-relaxed text-foreground/85">{role.closing}</p>
          )}
        </div>
      )}

      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isOpen}
        className="mt-2.5 inline-flex text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
      >
        {isOpen ? "Show less" : "... more"}
      </button>
    </div>
  );
}

function SkillsLine({ skills }: { skills: string }) {
  return (
    <div className="mt-4 flex items-start gap-2 text-sm text-foreground/85">
      <Gem className="mt-0.5 size-4 shrink-0 text-muted-foreground" aria-hidden />
      <p className="leading-relaxed">{skills}</p>
    </div>
  );
}

import { capabilities } from "@/lib/portfolio";
import { Reveal } from "./Reveal";

export function CapabilitiesSection() {
  return (
    <section id="capabilities" className="scroll-mt-20 border-t border-border bg-background">
      <div className="mx-auto max-w-7xl px-6 py-28 md:py-40">
        <Reveal>
          <p className="eyebrow">07 — Underneath the work</p>
          <h2 className="mt-4 max-w-4xl font-display text-5xl leading-[0.98] tracking-tight text-foreground md:text-7xl">
            These tools make it possible,{" "}
            <em className="text-muted-foreground">
              don&apos;t underestimate what&apos;s underneath.
            </em>
          </h2>
          <p className="mt-5 max-w-xl text-base text-muted-foreground md:text-lg">
            Storefronts, integrations, and operational systems — powered end to end.
          </p>
        </Reveal>

        <Reveal delay={100} className="mt-16">
          <div className="divide-y divide-border border-y border-border">
            {capabilities.map((group) => (
              <div
                key={group.id}
                className={`${group.theme} grid gap-6 py-8 md:grid-cols-[260px_1fr] md:items-start md:gap-12 md:py-10`}
              >
                <div>
                  <span
                    className={`text-xs uppercase tracking-[0.14em] tabular-nums ${
                      group.id === "practices" ? "text-muted-foreground" : "text-tint-ink"
                    }`}
                  >
                    {group.index}
                  </span>
                  <h3 className="mt-2 font-display text-3xl leading-tight text-foreground">
                    {group.title}
                  </h3>
                </div>

                <div>
                  <ul className="flex flex-wrap items-center gap-x-7 gap-y-4">
                    {group.tools.map((tool) => (
                      <li key={tool.name} className="inline-flex items-center gap-2.5">
                        <img
                          src={tool.icon}
                          alt={tool.name}
                          loading="lazy"
                          className="size-6 shrink-0 transition-transform duration-200 hover:scale-110"
                        />
                        <span className="text-sm font-medium text-foreground">{tool.name}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

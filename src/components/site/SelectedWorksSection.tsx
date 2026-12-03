import { useState } from "react";
import { caseStudies, type CaseStudy } from "@/lib/case-studies";
import { CaseStudyDossierModal } from "./CaseStudyDossierModal";
import { Reveal } from "./Reveal";

export function SelectedWorksSection() {
  const [openId, setOpenId] = useState<CaseStudy["id"] | null>(null);

  const activeIndex = openId ? caseStudies.findIndex((s) => s.id === openId) : -1;
  const activeStudy = activeIndex >= 0 ? (caseStudies[activeIndex] ?? null) : null;
  const prevStudy =
    activeIndex >= 0
      ? (caseStudies[(activeIndex - 1 + caseStudies.length) % caseStudies.length] ?? null)
      : null;
  const nextStudy =
    activeIndex >= 0 ? (caseStudies[(activeIndex + 1) % caseStudies.length] ?? null) : null;

  return (
    <section id="case-studies" className="scroll-mt-20 border-t border-border bg-card">
      <div className="mx-auto max-w-7xl px-6 py-28 md:py-40">
        <Reveal>
          <div className="max-w-3xl">
            <p className="eyebrow">06 — Selected Works</p>
            <h2 className="mt-4 font-display text-5xl leading-[0.98] tracking-tight text-foreground md:text-7xl">
              Solutions in production,{" "}
              <em className="text-muted-foreground">built for real teams.</em>
            </h2>
            <p className="mt-5 max-w-lg text-muted-foreground">
              End-to-end systems delivered for a US healthcare business — click any card to inspect
              the bottleneck, engineered solution, and verified impact.
            </p>
          </div>
        </Reveal>

        <div className="mt-16 grid gap-10 md:grid-cols-3 md:gap-8">
          {caseStudies.map((study, idx) => (
            <Reveal key={study.id} delay={idx * 90}>
              <button
                type="button"
                onClick={() => setOpenId(study.id)}
                className={`${study.theme} group block w-full cursor-pointer text-left focus-visible:outline-none`}
              >
                <div className="relative overflow-hidden rounded-2xl bg-tint p-4 transition-transform duration-700 ease-out group-hover:-translate-y-1 md:p-5">
                  <div className="overflow-hidden rounded-xl bg-background shadow-[var(--shadow-frame)] ring-1 ring-border">
                    <img
                      src={study.image.src}
                      alt={study.image.alt}
                      width={study.image.width}
                      height={study.image.height}
                      loading="eager"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      className="aspect-video w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.02]"
                    />
                  </div>
                  <div
                    aria-hidden
                    className="pointer-events-none absolute bottom-7 right-7 translate-y-1.5 rounded-full bg-foreground px-3.5 py-1.5 text-xs font-medium text-background opacity-0 shadow-md transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100"
                  >
                    Read case study →
                  </div>
                </div>

                <div className="mt-5">
                  <div className="flex items-baseline justify-between gap-3">
                    <span className="text-xs font-medium text-tint-ink tabular-nums">
                      {study.index}
                    </span>
                    <span className="font-display text-2xl leading-none text-foreground tabular-nums">
                      {study.headlineMetric}
                    </span>
                  </div>

                  <h3 className="mt-2 text-lg font-medium text-foreground">{study.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                    {study.plainSummary}
                  </p>

                  <div className="mt-4 flex items-center justify-between gap-4 border-t border-border pt-3.5">
                    <ul
                      className="flex flex-wrap items-center gap-2"
                      aria-label={`Tools used in ${study.title}`}
                    >
                      {study.stack.slice(0, 5).map((tool) => (
                        <li key={tool.name}>
                          <img
                            src={tool.icon}
                            alt={tool.name}
                            title={tool.name}
                            loading="lazy"
                            className="size-4 shrink-0 opacity-85"
                          />
                        </li>
                      ))}
                    </ul>
                    <span className="shrink-0 text-xs font-medium text-foreground underline underline-offset-4">
                      View story →
                    </span>
                  </div>
                </div>
              </button>
            </Reveal>
          ))}
        </div>
      </div>

      <CaseStudyDossierModal
        study={activeStudy}
        prevStudy={prevStudy}
        nextStudy={nextStudy}
        onClose={() => setOpenId(null)}
        onSelectStudy={(id) => setOpenId(id)}
      />
    </section>
  );
}

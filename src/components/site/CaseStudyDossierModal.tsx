import { useEffect } from "react";
import { X } from "lucide-react";
import type { CaseStudy } from "@/lib/case-studies";

export function CaseStudyDossierModal({
  study,
  prevStudy,
  nextStudy,
  onClose,
  onSelectStudy,
}: {
  study: CaseStudy | null;
  prevStudy: CaseStudy | null;
  nextStudy: CaseStudy | null;
  onClose: () => void;
  onSelectStudy: (id: CaseStudy["id"]) => void;
}) {
  useEffect(() => {
    if (!study) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [study, onClose]);

  if (!study) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-foreground/45 p-4 backdrop-blur-xs md:p-8"
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-study-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        className={`${study.theme} max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-border bg-background shadow-[var(--shadow-frame)]`}
      >
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-border bg-background/95 px-6 py-4 backdrop-blur-sm md:px-10">
          <p className="text-xs text-muted-foreground">
            <span className="font-medium text-tint-ink tabular-nums">{study.index}</span>
            <span className="mx-2" aria-hidden>
              —
            </span>
            <span>{study.organization}</span>
            <span className="mx-2 hidden sm:inline" aria-hidden>
              ·
            </span>
            <span className="hidden tabular-nums sm:inline">{study.timeline}</span>
          </p>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="inline-flex size-8 shrink-0 cursor-pointer items-center justify-center rounded-full border border-border text-foreground transition-colors hover:bg-muted"
          >
            <X className="size-4" />
          </button>
        </div>

        <div className="px-6 py-8 md:px-10 md:py-10">
          {/* 1. Title + Visual */}
          <h3
            id="case-study-modal-title"
            className="font-display text-4xl leading-[0.98] tracking-tight text-foreground md:text-5xl"
          >
            {study.title}
          </h3>

          <div className="mt-6 overflow-hidden rounded-2xl bg-tint p-3 md:p-5">
            <img
              src={study.image.src}
              alt={study.image.alt}
              width={study.image.width}
              height={study.image.height}
              referrerPolicy="no-referrer"
              className="aspect-video w-full rounded-xl object-cover shadow-[var(--shadow-frame)]"
            />
          </div>

          {/* 2. Quote + Result Spread */}
          <div className="mt-10 grid items-start gap-8 border-b border-border pb-10 md:grid-cols-[0.9fr_1.1fr] md:gap-12">
            <div>
              <p className="font-display text-3xl italic leading-tight text-foreground md:text-4xl">
                &ldquo;{study.quote}&rdquo;
              </p>
              <div className="mt-6">
                <p className="font-display text-5xl leading-none tracking-tight text-tint-ink tabular-nums">
                  {study.headlineMetric}
                </p>
                <p className="mt-1.5 text-xs text-muted-foreground">{study.metricLabel}</p>
              </div>
            </div>

            <div>
              <p className="eyebrow">Results</p>
              <ul className="mt-3 divide-y divide-border border-y border-border">
                {study.results.map((res) => (
                  <li key={res} className="py-3 text-sm leading-snug text-foreground">
                    {res}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* 3. Problem + Solution */}
          <div className="grid gap-8 border-b border-border py-8 md:grid-cols-2 md:gap-12">
            <div>
              <p className="eyebrow">The problem</p>
              <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
                {study.problem}
              </p>
            </div>
            <div>
              <p className="eyebrow text-tint-ink">What I built</p>
              <p className="mt-2.5 text-sm leading-relaxed text-foreground">{study.solution}</p>
            </div>
          </div>

          {/* 4. Tools */}
          <div className="pt-8">
            <p className="eyebrow">Tools used</p>
            <ul className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2.5">
              {study.stack.map((tool) => (
                <li
                  key={tool.name}
                  className="inline-flex items-center gap-1.5 text-xs text-foreground"
                >
                  <img src={tool.icon} alt="" loading="lazy" className="size-4 shrink-0" />
                  <span>{tool.name}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Previous / Next */}
          <div className="mt-10 flex items-center justify-between gap-4 border-t border-border pt-6">
            {prevStudy ? (
              <button
                type="button"
                onClick={() => onSelectStudy(prevStudy.id)}
                className="cursor-pointer text-xs text-muted-foreground transition-colors hover:text-foreground"
              >
                ← {prevStudy.title}
              </button>
            ) : (
              <span />
            )}
            {nextStudy && (
              <button
                type="button"
                onClick={() => onSelectStudy(nextStudy.id)}
                className="cursor-pointer text-sm text-foreground underline underline-offset-4 transition-opacity hover:opacity-75"
              >
                Next: {nextStudy.title} →
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { collections, projectsIn, type Project, type Collection } from "@/lib/portfolio";
import { RepoHoverBubble } from "./RepoHoverBubble";
import { Screen } from "./Screen";

type T = { x: number; y: number; r: number; s: number };

// Cluster offsets (percent of stage width/height from center), scaled to span the max-w-7xl stage cleanly.
const CLUSTER: T[] = [
  { x: -25, y: -9, r: -3, s: 0.74 },
  { x: 25, y: -13, r: 3, s: 0.72 },
  { x: -19, y: 17, r: 2, s: 0.68 },
  { x: 22, y: 16, r: -2, s: 0.72 },
];
const FOCUS: T = { x: 20, y: 0, r: 0, s: 0.9 };

export function ScrollShowcase() {
  const items = collections
    .map((c) => ({ c, p: projectsIn(c.slug)[0] }))
    .filter((x): x is { c: Collection; p: Project } => !!x.p);

  const [active, setActive] = useState<number | null>(null);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    const onChange = () => setReduced(mq.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    if (active === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActive(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [active]);

  if (reduced) {
    return (
      <div className="mx-auto grid max-w-7xl gap-10 px-6 md:grid-cols-2">
        {items.map(({ p }) => (
          <Link
            key={p.slug}
            to="/work/$slug"
            params={{ slug: p.slug }}
            className="group/image relative block"
          >
            <Screen shot={p.cover} />
            {p.repoUrl && <RepoHoverBubble />}
          </Link>
        ))}
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-6">
      <div
        className="relative h-[560px] sm:h-[640px] md:h-[740px] lg:h-[820px]"
        onClick={(e) => {
          if (e.target === e.currentTarget && active !== null) {
            setActive(null);
          }
        }}
      >
        {items.map(({ c, p }, i) => {
          const isFocused = active === i;
          const hasSelection = active !== null;
          const t = isFocused ? FOCUS : CLUSTER[i]!;
          const opacity = !hasSelection ? 1 : isFocused ? 1 : 0;

          return (
            <div
              key={p.slug}
              className={`absolute w-[86%] transition-all duration-700 ease-[cubic-bezier(0.2,0.7,0.2,1)] will-change-transform md:w-[66%] ${
                isFocused
                  ? "max-md:!left-1/2 max-md:!top-[40%] max-md:!w-[94%] max-md:![--s:1]"
                  : ""
              }`}
              style={
                {
                  left: `${50 + t.x}%`,
                  top: `${50 + t.y}%`,
                  "--s": t.s,
                  transform: `translate(-50%, -50%) rotate(${t.r}deg) scale(var(--s))`,
                  opacity,
                  zIndex: isFocused ? 20 : i,
                  pointerEvents: !hasSelection || isFocused ? "auto" : "none",
                } as React.CSSProperties
              }
            >
              {isFocused ? (
                <Link
                  to="/work/$slug"
                  params={{ slug: p.slug }}
                  aria-label={`Open ${p.name}`}
                  className={`${c.theme} group/image relative block`}
                >
                  <Screen shot={p.cover} priority={i === 0} />
                  {p.repoUrl && <RepoHoverBubble />}
                </Link>
              ) : (
                <button
                  type="button"
                  onClick={() => setActive(i)}
                  aria-label={`Present ${p.name}`}
                  className={`${c.theme} block w-full cursor-pointer text-left transition-transform duration-300 hover:scale-[1.02] focus-visible:outline-none`}
                >
                  <Screen shot={p.cover} priority={i === 0} />
                </button>
              )}
            </div>
          );
        })}

        <div className="pointer-events-none absolute inset-0">
          {items.map(({ c, p }, i) => (
            <div
              key={c.slug}
              aria-hidden={active !== i}
              className={`${c.theme} absolute bottom-8 left-0 right-0 rounded-2xl bg-background/90 p-5 backdrop-blur-md transition-opacity duration-500 md:bottom-auto md:right-auto md:top-1/2 md:w-[28%] md:max-w-[330px] md:-translate-y-1/2 md:bg-transparent md:p-0 md:backdrop-blur-none ${
                active === i ? "pointer-events-auto opacity-100" : "opacity-0"
              }`}
            >
              <p className="text-xs uppercase tracking-[0.14em] text-tint-ink">
                {c.index} — {c.short}
              </p>
              <p className="mt-3 font-display text-3xl leading-tight text-foreground md:text-5xl">
                {p.name}
              </p>
              <p className="mt-3 hidden text-sm text-muted-foreground md:block">{p.summary}</p>
              <div className="mt-4 flex items-center gap-5">
                <Link
                  to="/collections/$slug"
                  params={{ slug: c.slug }}
                  className="inline-flex text-sm text-foreground underline underline-offset-4"
                >
                  {c.name} →
                </Link>
                <button
                  type="button"
                  onClick={() => setActive(null)}
                  className="text-xs text-muted-foreground transition-colors hover:text-foreground"
                >
                  Back
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="absolute bottom-6 right-0 hidden gap-2 md:flex">
          {items.map(({ p }, i) => (
            <button
              key={p.slug}
              type="button"
              aria-label={`Present ${p.name}`}
              onClick={() => setActive(active === i ? null : i)}
              className={`h-1 cursor-pointer rounded-full transition-all duration-500 ${
                active === i ? "w-8 bg-foreground" : "w-3 bg-foreground/20 hover:bg-foreground/40"
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

import { useEffect, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import { collections, projectsIn, type Project, type Collection } from "@/lib/portfolio";
import { Screen } from "./Screen";

type T = { x: number; y: number; r: number; s: number };
// Cluster positions (percent of stage width/height), one per collection order.
const CLUSTER: T[] = [
  { x: -20, y: -6, r: -3, s: 0.62 },
  { x: 20, y: -12, r: 3, s: 0.58 },
  { x: -14, y: 16, r: 2, s: 0.55 },
  { x: 18, y: 14, r: -2, s: 0.6 },
];
const FOCUS: T = { x: 14, y: 0, r: 0, s: 1 };
const EXIT: T = { x: 14, y: -70, r: -2, s: 0.9 };

const clamp = (v: number) => Math.min(1, Math.max(0, v));
const ease = (t: number) => t * t * (3 - 2 * t);
const mix = (a: T, b: T, t: number): T => ({ x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t, r: a.r + (b.r - a.r) * t, s: a.s + (b.s - a.s) * t });

// Timeline across the pinned scroll distance.
const INTRO = 0.1;
const SEG = (1 - INTRO) / 4;

export function ScrollShowcase() {
  const items = collections
    .map((c) => ({ c, p: projectsIn(c.slug)[0] }))
    .filter((x): x is { c: Collection; p: Project } => !!x.p);
  const wrap = useRef<HTMLDivElement>(null);
  const screens = useRef<(HTMLDivElement | null)[]>([]);
  const [active, setActive] = useState(-1);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    if (mq.matches) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const el = wrap.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const total = el.offsetHeight - window.innerHeight;
      const p = clamp(-rect.top / total);
      const fadePending = clamp((p - INTRO * 0.5) / (INTRO * 0.5));
      let act = -1;
      items.forEach((_, i) => {
        const node = screens.current[i];
        if (!node) return;
        const start = INTRO + i * SEG;
        const enter = ease(clamp((p - start + SEG * 0.35) / (SEG * 0.35)));
        const exit = i === items.length - 1 ? 0 : ease(clamp((p - (start + SEG * 0.75)) / (SEG * 0.35)));
        const t = exit > 0 ? mix(FOCUS, EXIT, exit) : mix(CLUSTER[i]!, FOCUS, enter);
        const opacity = exit > 0 ? 1 - exit : Math.max(1 - fadePending, enter);
        if (enter > 0.5 && exit < 0.5) act = i;
        node.style.transform = `translate(-50%, -50%) translate(${t.x}vw, ${t.y}vh) rotate(${t.r}deg) scale(${t.s})`;
        node.style.opacity = String(opacity);
        node.style.zIndex = String(enter > 0 ? 10 + i : i);
      });
      setActive(act);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [items.length]);

  if (reduced) {
    return (
      <div className="mx-auto grid max-w-6xl gap-10 px-6 md:grid-cols-2">
        {items.map(({ p }) => (
          <Link key={p.slug} to="/work/$slug" params={{ slug: p.slug }}>
            <Screen shot={p.cover} />
          </Link>
        ))}
      </div>
    );
  }

  return (
    <div ref={wrap} className="relative" style={{ height: `${items.length * 90 + 80}vh` }}>
      <div className="sticky top-0 h-screen overflow-hidden">
        {items.map(({ c, p }, i) => (
          <div
            key={p.slug}
            ref={(n) => {
              screens.current[i] = n;
            }}
            className="absolute left-1/2 top-1/2 w-[86vw] will-change-transform md:w-[56vw]"
            style={{ transform: `translate(-50%, -50%) scale(${CLUSTER[i]!.s})` }}
          >
            <Link to="/work/$slug" params={{ slug: p.slug }} aria-label={`Open ${p.name}`} tabIndex={active === i ? 0 : -1} className={`${c.theme} block`}>
              <Screen shot={p.cover} priority={i === 0} />
            </Link>
          </div>
        ))}

        <div className="pointer-events-none absolute inset-0 mx-auto max-w-7xl">
          {items.map(({ c, p }, i) => (
            <div
              key={c.slug}
              aria-hidden={active !== i}
              className={`${c.theme} absolute bottom-8 left-6 right-6 rounded-2xl bg-background/90 p-5 backdrop-blur-md transition-opacity duration-500 md:bottom-auto md:right-auto md:top-1/2 md:w-[24vw] md:-translate-y-1/2 md:bg-transparent md:p-0 md:backdrop-blur-none ${
                active === i ? "pointer-events-auto opacity-100" : "opacity-0"
              }`}
            >
              <p className="text-xs uppercase tracking-[0.14em] text-tint-ink">
                {c.index} — {c.short}
              </p>
              <p className="mt-3 font-display text-3xl leading-tight text-foreground md:text-5xl">{p.name}</p>
              <p className="mt-3 hidden text-sm text-muted-foreground md:block">{p.summary}</p>
              <Link to="/collections/$slug" params={{ slug: c.slug }} className="mt-4 inline-flex text-sm text-foreground underline underline-offset-4">
                {c.name} →
              </Link>
            </div>
          ))}
        </div>

        <div className="absolute bottom-6 right-6 hidden gap-2 md:flex" aria-hidden>
          {items.map((_, i) => (
            <span key={i} className={`h-1 rounded-full transition-all duration-500 ${active === i ? "w-8 bg-foreground" : "w-3 bg-foreground/20"}`} />
          ))}
        </div>
      </div>
    </div>
  );
}

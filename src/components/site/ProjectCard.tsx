import { Link } from "@tanstack/react-router";
import { getCollection, type Project } from "@/lib/portfolio";
import { Screen } from "./Screen";

export function ProjectHoverBubble({ hasRepo }: { hasRepo: boolean }) {
  if (!hasRepo) return null;

  return (
    <div
      aria-hidden
      className="pointer-events-none absolute bottom-6 right-6 z-10 inline-flex translate-y-1.5 items-center gap-2 rounded-full border border-border/80 bg-background/95 px-3.5 py-2 text-xs font-medium text-foreground opacity-0 shadow-lg backdrop-blur-md transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100 md:bottom-8 md:right-8"
    >
      <img src="/assets/social/github.svg" alt="" className="size-3.5 shrink-0" />
      <span>GitHub link inside →</span>
    </div>
  );
}

export function ProjectCard({ project, priority }: { project: Project; priority?: boolean }) {
  const col = getCollection(project.collection);
  return (
    <Link
      to="/work/$slug"
      params={{ slug: project.slug }}
      className={`group block ${col?.theme ?? ""}`}
    >
      <div className="relative rounded-2xl bg-tint p-4 transition-transform duration-700 ease-out group-hover:-translate-y-1 md:p-8">
        <Screen
          shot={project.cover}
          priority={priority ?? false}
          className="transition-transform duration-700 ease-out group-hover:scale-[1.01]"
        />
        <ProjectHoverBubble hasRepo={Boolean(project.repoUrl)} />
      </div>
      <div className="mt-5 grid grid-cols-[minmax(0,1fr)_auto] items-start gap-4">
        <div className="min-w-0">
          <h3 className="text-lg font-medium text-foreground">{project.name}</h3>
          <p className="mt-1 text-sm text-muted-foreground">{project.summary}</p>
        </div>
        <span className="mt-1 shrink-0 text-sm text-muted-foreground transition-transform group-hover:translate-x-1">
          →
        </span>
      </div>
    </Link>
  );
}

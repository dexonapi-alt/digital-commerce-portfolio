import { Link } from "@tanstack/react-router";
import { getCollection, type Project } from "@/lib/portfolio";
import { RepoHoverBubble } from "./RepoHoverBubble";
import { Screen } from "./Screen";

export function ProjectCard({ project, priority }: { project: Project; priority?: boolean }) {
  const col = getCollection(project.collection);
  return (
    <Link
      to="/work/$slug"
      params={{ slug: project.slug }}
      className={`group block ${col?.theme ?? ""}`}
    >
      <div className="group/image relative rounded-2xl bg-tint p-4 transition-transform duration-700 ease-out group-hover:-translate-y-1 md:p-8">
        <Screen
          shot={project.cover}
          priority={priority ?? false}
          className="transition-transform duration-700 ease-out group-hover:scale-[1.01]"
        />
        {project.repoUrl && <RepoHoverBubble />}
      </div>
      <div className="mt-5 grid grid-cols-[minmax(0,1fr)_auto] items-start gap-4">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h3 className="text-lg font-medium text-foreground">{project.name}</h3>
            <ul className="flex flex-wrap items-center gap-2.5" aria-label="Technologies used">
              {project.stack.map((tool) => (
                <li key={tool.name}>
                  <img
                    src={tool.icon}
                    alt={tool.name}
                    title={tool.name}
                    loading="lazy"
                    className="size-4.5 shrink-0 opacity-85 transition-opacity hover:opacity-100"
                  />
                </li>
              ))}
            </ul>
          </div>
          <p className="mt-1.5 text-sm text-muted-foreground">{project.summary}</p>
          {project.status && <p className="mt-1.5 text-xs text-tint-ink">{project.status}</p>}
        </div>
        <span className="mt-1 shrink-0 text-sm text-muted-foreground transition-transform group-hover:translate-x-1">
          →
        </span>
      </div>
    </Link>
  );
}

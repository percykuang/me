import { projects, type Project } from "../data/profile";
import { usePointerVars } from "../hooks/use-pointer-vars";
import { ArrowUpRight } from "./icons";
import { Reveal } from "./reveal";
import { Section } from "./section";

export function Projects() {
  return (
    <Section
      id="projects"
      index="02 / Projects"
      title="项目"
      description="一些我做过的产品和开源工具。"
    >
      <div className="grid gap-4 sm:grid-cols-2">
        {projects.map((project, i) => (
          <Reveal
            key={project.name}
            delay={(i % 2) * 80}
            className={project.featured ? "sm:col-span-2" : ""}
          >
            <ProjectCard project={project} />
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

function ProjectCard({ project }: { project: Project }) {
  const onPointerMove = usePointerVars<HTMLElement>();

  return (
    <article
      onPointerMove={onPointerMove}
      className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-zinc-200 bg-white/60 p-6 transition-colors duration-300 hover:border-zinc-300 sm:p-7 dark:border-zinc-800 dark:bg-zinc-900/40 dark:hover:border-zinc-700"
    >
      <div
        aria-hidden
        className="card-glow pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
      />

      <div className="relative flex flex-1 flex-col">
        <div className="flex items-center gap-3">
          <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-50">{project.name}</h3>
          {project.featured ? (
            <span className="rounded-full bg-sky-50 px-2 py-0.5 font-mono text-[11px] text-sky-700 ring-1 ring-sky-200 ring-inset dark:bg-sky-500/10 dark:text-sky-300 dark:ring-sky-500/20">
              正在做
            </span>
          ) : null}
        </div>

        <p
          className={`mt-3 flex-1 text-sm leading-relaxed ${project.featured ? "sm:max-w-2xl sm:text-base" : ""}`}
        >
          {project.description}
        </p>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
          <ul className="flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <li
                key={tag}
                className="rounded-md bg-zinc-100 px-2 py-1 font-mono text-[11px] text-zinc-600 dark:bg-zinc-800/80 dark:text-zinc-400"
              >
                {tag}
              </li>
            ))}
          </ul>
          <div className="flex items-center gap-4">
            {project.links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                target="_blank"
                rel="noreferrer"
                className="group/link inline-flex items-center gap-1 text-sm font-medium text-zinc-700 transition-colors hover:text-sky-600 dark:text-zinc-300 dark:hover:text-sky-400"
              >
                {link.label}
                <ArrowUpRight className="transition-transform group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </article>
  );
}

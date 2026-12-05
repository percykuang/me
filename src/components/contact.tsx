import { profile } from "../data/profile";
import { usePointerVars } from "../hooks/use-pointer-vars";
import { ArrowUpRight, GitHub } from "./icons";
import { Reveal } from "./reveal";

export function Contact() {
  const onPointerMove = usePointerVars<HTMLDivElement>();

  return (
    <section id="contact" className="mx-auto max-w-5xl px-6 py-20 sm:py-24">
      <Reveal>
        <div
          onPointerMove={onPointerMove}
          className="group relative overflow-hidden rounded-3xl border border-zinc-200 bg-white/60 px-6 py-14 text-center sm:px-12 sm:py-20 dark:border-zinc-800 dark:bg-zinc-900/40"
        >
          <div aria-hidden className="hero-grid pointer-events-none absolute inset-0" />
          <div
            aria-hidden
            className="card-glow pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
          />
          <div className="relative">
            <p className="font-mono text-xs tracking-widest text-sky-600 uppercase dark:text-sky-400">
              04 / Contact
            </p>
            <h2 className="mt-4 text-2xl font-semibold tracking-tight text-zinc-900 sm:text-4xl dark:text-zinc-50">
              一起做点好用的东西
            </h2>
            <p className="mx-auto mt-4 max-w-md leading-relaxed">
              对项目、合作或者前端技术有想法，欢迎在 GitHub 上找到我。
            </p>
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              className="group/btn mt-8 inline-flex items-center gap-2 rounded-lg bg-zinc-900 px-5 py-3 text-sm font-medium text-zinc-50 transition-colors hover:bg-zinc-700 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-white"
            >
              <GitHub />
              github.com/percykuang
              <ArrowUpRight className="transition-transform group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
            </a>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

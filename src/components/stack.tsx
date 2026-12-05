import { stack } from "../data/profile";
import { Reveal } from "./reveal";
import { Section } from "./section";

export function Stack() {
  return (
    <Section
      id="stack"
      index="03 / Stack"
      title="技术栈"
      description="日常在用、也愿意深入的工具。"
    >
      <div className="grid overflow-hidden rounded-2xl border border-zinc-200 sm:grid-cols-2 dark:border-zinc-800">
        {stack.map((group, i) => (
          <Reveal
            key={group.label}
            delay={(i % 2) * 80}
            className="border-zinc-200 bg-white/50 p-6 not-last:border-b sm:p-7 sm:odd:border-r sm:[&:nth-last-child(2)]:border-b-0 dark:border-zinc-800 dark:bg-zinc-900/40"
          >
            <h3 className="font-mono text-xs tracking-wider text-zinc-400 uppercase dark:text-zinc-500">
              {group.label}
            </h3>
            <ul className="mt-4 flex flex-wrap gap-2">
              {group.items.map((item) => (
                <li
                  key={item}
                  className="rounded-lg border border-zinc-200 bg-white px-3 py-1.5 text-sm text-zinc-700 transition-colors hover:border-sky-300 hover:text-sky-700 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:border-sky-500/40 dark:hover:text-sky-300"
                >
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

import { about, focus } from "../data/profile";
import { Reveal } from "./reveal";
import { Section } from "./section";

export function About() {
  return (
    <Section id="about" index="01 / About" title="关于我">
      <div className="grid gap-12 lg:grid-cols-[1.2fr_1fr]">
        <div className="space-y-5 text-base leading-relaxed sm:text-lg sm:leading-relaxed">
          {about.map((paragraph, i) => (
            <Reveal key={paragraph} as="p" delay={i * 80}>
              {paragraph}
            </Reveal>
          ))}
        </div>

        <ul className="space-y-3">
          {focus.map((item, i) => (
            <Reveal
              key={item.title}
              as="li"
              delay={i * 80}
              className="rounded-xl border border-zinc-200 bg-white/50 p-5 dark:border-zinc-800 dark:bg-zinc-900/40"
            >
              <div className="flex items-baseline gap-3">
                <span className="font-mono text-xs text-zinc-400 dark:text-zinc-500">0{i + 1}</span>
                <h3 className="font-medium text-zinc-900 dark:text-zinc-100">{item.title}</h3>
              </div>
              <p className="mt-2 pl-7 text-sm leading-relaxed">{item.description}</p>
            </Reveal>
          ))}
        </ul>
      </div>
    </Section>
  );
}

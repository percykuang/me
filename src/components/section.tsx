import type { ReactNode } from "react";
import { Reveal } from "./reveal";

type SectionProps = {
  id: string;
  index: string;
  title: string;
  description?: string;
  children: ReactNode;
};

export function Section({ id, index, title, description, children }: SectionProps) {
  return (
    <section id={id} className="mx-auto max-w-5xl px-6 py-20 sm:py-24">
      <Reveal className="mb-12 max-w-2xl">
        <p className="font-mono text-xs tracking-widest text-sky-600 uppercase dark:text-sky-400">
          {index}
        </p>
        <h2 className="mt-3 text-2xl font-semibold tracking-tight text-zinc-900 sm:text-3xl dark:text-zinc-50">
          {title}
        </h2>
        {description ? <p className="mt-3 leading-relaxed">{description}</p> : null}
      </Reveal>
      {children}
    </section>
  );
}

import type { ReactNode } from 'react'
import { profile, stack } from '../data/profile'
import { usePointerVars } from '../hooks/use-pointer-vars'
import { ArrowDown, GitHub } from './icons'

export function Hero() {
  const onPointerMove = usePointerVars<HTMLElement>()

  return (
    <section
      id="top"
      onPointerMove={onPointerMove}
      className="relative overflow-hidden pt-32 pb-20 sm:pt-40 sm:pb-28"
    >
      <div aria-hidden className="hero-grid pointer-events-none absolute inset-0" />
      <div aria-hidden className="spotlight pointer-events-none absolute inset-0" />

      <div className="relative mx-auto grid max-w-5xl items-center gap-14 px-6 lg:grid-cols-[1.15fr_1fr]">
        <div>
          <p className="hero-in inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-white/60 px-3 py-1 font-mono text-xs text-zinc-500 backdrop-blur dark:border-zinc-800 dark:bg-zinc-900/60 dark:text-zinc-400">
            <span className="relative flex size-1.5">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-sky-400 opacity-60 motion-reduce:hidden" />
              <span className="relative inline-flex size-1.5 rounded-full bg-sky-500" />
            </span>
            {profile.role} · {profile.roleEn}
          </p>

          <h1
            className="hero-in mt-6 text-4xl font-semibold tracking-tight text-zinc-900 sm:text-5xl sm:leading-[1.15] dark:text-zinc-50"
            style={{ animationDelay: '80ms' }}
          >
            你好，我是 {profile.shortName}。
            <span className="mt-3 block text-2xl leading-snug text-pretty text-zinc-500 sm:text-[2rem] dark:text-zinc-400">
              {profile.headline.before}
              <span className="bg-gradient-to-r from-sky-500 to-indigo-500 bg-clip-text whitespace-nowrap text-transparent dark:from-sky-400 dark:to-indigo-400">
                {profile.headline.highlight}
              </span>
              {profile.headline.after}
            </span>
          </h1>

          <p
            className="hero-in mt-6 max-w-xl text-base leading-relaxed sm:text-lg"
            style={{ animationDelay: '160ms' }}
          >
            {profile.intro}
          </p>

          <div
            className="hero-in mt-9 flex flex-wrap items-center gap-3"
            style={{ animationDelay: '240ms' }}
          >
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-lg bg-zinc-900 px-4 py-2.5 text-sm font-medium text-zinc-50 transition-all hover:bg-zinc-700 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-white"
            >
              查看项目
              <ArrowDown className="transition-transform group-hover:translate-y-0.5" />
            </a>
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-zinc-200 bg-white/60 px-4 py-2.5 text-sm font-medium text-zinc-700 backdrop-blur transition-colors hover:border-zinc-300 hover:text-zinc-900 dark:border-zinc-800 dark:bg-zinc-900/60 dark:text-zinc-300 dark:hover:border-zinc-700 dark:hover:text-zinc-100"
            >
              <GitHub />
              GitHub
            </a>
          </div>
        </div>

        <CodeCard />
      </div>
    </section>
  )
}

/** 首屏右侧的代码卡片：用一段 TypeScript 介绍自己。 */
function CodeCard() {
  const skills = stack[0]?.items.slice(0, 3) ?? []

  return (
    <div
      className="hero-in relative hidden lg:block"
      style={{ animationDelay: '320ms' }}
      aria-hidden
    >
      <div className="absolute -inset-px rounded-2xl bg-gradient-to-b from-zinc-200 to-transparent dark:from-zinc-700/70" />
      <div className="relative overflow-hidden rounded-2xl bg-white/90 shadow-xl shadow-zinc-900/5 backdrop-blur dark:bg-zinc-900/90 dark:shadow-black/30">
        <div className="flex items-center gap-2 border-b border-zinc-100 px-4 py-3 dark:border-zinc-800">
          {/* macOS 窗口的红黄绿三色按钮 */}
          <span className="size-3 rounded-full bg-[#ff5f57] ring-1 ring-black/10 ring-inset" />
          <span className="size-3 rounded-full bg-[#febc2e] ring-1 ring-black/10 ring-inset" />
          <span className="size-3 rounded-full bg-[#28c840] ring-1 ring-black/10 ring-inset" />
          <span className="ml-3 font-mono text-xs text-zinc-400 dark:text-zinc-500">percy.ts</span>
        </div>
        <pre className="overflow-x-auto px-5 py-5 font-mono text-[13px] leading-7">
          <code>
            <Line n={1}>
              <K>const</K> <V>percy</V> = {'{'}
            </Line>
            <Line n={2}>
              {'  '}
              <P>role</P>: <S>'{profile.roleEn}'</S>,
            </Line>
            <Line n={3}>
              {'  '}
              <P>stack</P>: [
              {skills.map((s, i) => (
                <span key={s}>
                  <S>'{s}'</S>
                  {i < skills.length - 1 ? ', ' : ''}
                </span>
              ))}
              ],
            </Line>
            <Line n={4}>
              {'  '}
              <P>cares</P>: [<S>'细节'</S>, <S>'性能'</S>, <S>'可维护'</S>],
            </Line>
            <Line n={5}>
              {'  '}
              <P>curious</P>: <K>true</K>,
            </Line>
            <Line n={6}>{'}'}</Line>
            <Line n={7}> </Line>
            <Line n={8}>
              <V>percy</V>.<F>build</F>(<S>'something useful'</S>)
              <span className="ml-0.5 inline-block h-4 w-[7px] translate-y-0.5 animate-pulse bg-sky-500/80 motion-reduce:animate-none" />
            </Line>
          </code>
        </pre>
      </div>
    </div>
  )
}

function Line({ n, children }: { n: number; children: ReactNode }) {
  return (
    <span className="block">
      <span className="mr-5 inline-block w-4 text-right text-zinc-300 select-none dark:text-zinc-600">
        {n}
      </span>
      <span className="text-zinc-700 dark:text-zinc-300">{children}</span>
    </span>
  )
}

const K = ({ children }: { children: ReactNode }) => (
  <span className="text-violet-600 dark:text-violet-400">{children}</span>
)
const V = ({ children }: { children: ReactNode }) => (
  <span className="text-zinc-900 dark:text-zinc-100">{children}</span>
)
const P = ({ children }: { children: ReactNode }) => (
  <span className="text-sky-700 dark:text-sky-300">{children}</span>
)
const S = ({ children }: { children: ReactNode }) => (
  <span className="text-emerald-700 dark:text-emerald-400">{children}</span>
)
const F = ({ children }: { children: ReactNode }) => (
  <span className="text-amber-700 dark:text-amber-300">{children}</span>
)

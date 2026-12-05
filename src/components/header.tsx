import { useEffect, useState } from "react";
import { useTheme } from "../hooks/use-theme";
import { Moon, Sun } from "./icons";
import { Logo } from "./logo";

const nav = [
  { label: "关于", href: "#about" },
  { label: "项目", href: "#projects" },
  { label: "技术栈", href: "#stack" },
  { label: "联系", href: "#contact" },
];

export function Header() {
  const { theme, toggle } = useTheme();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled
          ? "border-b border-zinc-200/70 bg-zinc-50/75 backdrop-blur-md dark:border-zinc-800/70 dark:bg-zinc-950/70"
          : "border-b border-transparent"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-6">
        <a
          href="#top"
          aria-label="回到顶部"
          className="flex items-center text-zinc-900 transition-opacity hover:opacity-70 dark:text-zinc-100"
        >
          <Logo className="h-8 w-auto" />
        </a>

        <nav className="flex items-center gap-1">
          <ul className="hidden items-center gap-1 sm:flex">
            {nav.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="rounded-md px-3 py-2 text-sm text-zinc-500 transition-colors hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <button
            type="button"
            onClick={toggle}
            aria-label={theme === "dark" ? "切换到浅色模式" : "切换到深色模式"}
            className="ml-2 grid size-9 place-items-center rounded-md border border-zinc-200 text-zinc-500 transition-colors hover:border-zinc-300 hover:text-zinc-900 dark:border-zinc-800 dark:text-zinc-400 dark:hover:border-zinc-700 dark:hover:text-zinc-100"
          >
            {theme === "dark" ? <Sun /> : <Moon />}
          </button>
        </nav>
      </div>
    </header>
  );
}

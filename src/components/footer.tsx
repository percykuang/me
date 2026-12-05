import { profile } from "../data/profile";

const year = new Date().getFullYear();

export function Footer() {
  return (
    <footer className="border-t border-zinc-200 dark:border-zinc-800/80">
      <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-2 px-6 py-8 text-xs text-zinc-400 sm:flex-row dark:text-zinc-500">
        <p>
          © {year} {profile.name}
        </p>
        <p className="font-mono">Built with React · TypeScript · Tailwind CSS</p>
      </div>
    </footer>
  );
}

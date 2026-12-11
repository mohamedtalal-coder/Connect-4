import { Github } from "lucide-react";
import { GITHUB_REPO_URL } from "../lib/config";

export function Navbar() {
  return (
    <header className="sticky top-0 z-40 border-b border-outline-variant bg-surface/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-[1240px] items-center justify-between gap-4 px-6">
        <a href="#top" className="group flex items-center gap-3.5">
          {/* 2x2 Connect Four disc mark */}
          <div
            className="grid grid-cols-2 gap-1 rounded-[6px] border border-outline-variant bg-surface-container-low p-1.5"
            aria-hidden="true"
          >
            <span className="block h-2.5 w-2.5 rounded-full bg-player-x" />
            <span className="block h-2.5 w-2.5 rounded-full bg-player-o" />
            <span className="block h-2.5 w-2.5 rounded-full bg-player-o" />
            <span className="block h-2.5 w-2.5 rounded-full bg-player-x" />
          </div>
          <span className="font-mono text-[13px] font-semibold tracking-tight text-on-surface">
            CONNECT FOUR // MINIMAX AI
          </span>
        </a>

        <nav
          className="hidden items-center gap-8 md:flex"
          aria-label="Primary sections"
        >
          <a
            href="#play-arena"
            className="text-sm font-semibold text-on-surface-variant transition-colors duration-100 hover:text-on-surface"
          >
            Play Arena
          </a>
          <a
            href="#algorithm"
            className="text-sm font-semibold text-on-surface-variant transition-colors duration-100 hover:text-on-surface"
          >
            Algorithm
          </a>
        </nav>

        <div className="flex items-center gap-2.5">
          <a
            href={GITHUB_REPO_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-[6px] border border-outline bg-surface px-3 py-1.5 text-xs font-semibold text-on-surface transition-colors duration-100 hover:bg-surface-container-low"
          >
            <Github className="h-3.5 w-3.5 text-gold-bronze" />
            <span>GitHub</span>
          </a>
          <span className="hidden items-center gap-1.5 rounded-full border border-outline bg-surface-container-low px-3 py-1.5 font-mono text-[11px] font-medium text-gold-bronze sm:inline-flex">
            <span className="h-1.5 w-1.5 rounded-full bg-primary" />
            Client-Side Engine
          </span>
        </div>
      </div>
    </header>
  );
}

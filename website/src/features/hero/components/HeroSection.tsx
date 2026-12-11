import { ArrowDown, Github } from "lucide-react";
import { GITHUB_REPO_URL } from "@/shared/lib/config";

const METRICS = [
  {
    value: "6×7 Grid",
    label: "42-Cell State Space",
    highlight: false,
  },
  {
    value: "Depth 2/4/5",
    label: "Configurable Ply",
    highlight: true,
  },
];

export function HeroSection() {
  return (
    <section
      id="top"
      className="hero-arch-grid relative border-b border-outline-variant"
    >
      <div className="mx-auto grid max-w-[1240px] grid-cols-1 items-center gap-8 px-6 py-12 lg:grid-cols-12 lg:py-16">
        <div className="flex flex-col items-start gap-4 lg:col-span-7">
          <h1 className="font-display text-[32px] leading-[38px] font-bold tracking-[-0.6px] text-on-surface md:text-[44px] md:leading-[50px] md:tracking-[-0.75px]">
            Adversarial Search,{" "}
            <span className="relative inline-block border-b-2 border-primary pb-1">
              Made Playable
            </span>
          </h1>

          <p className="max-w-prose text-base leading-6 text-on-surface-variant">
            Explore zero-sum game tree search in real time. Play against a
            deterministic Minimax agent accelerated by Alpha-Beta pruning and a
            69-window positional heuristic.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <a
              href="#play-arena"
              className="inline-flex items-center justify-center gap-2 rounded-[6px] border border-player-x bg-player-x px-5 py-2.5 text-sm font-semibold text-white transition-colors duration-100 hover:border-primary hover:bg-primary hover:text-on-primary"
            >
              <span>Play Now</span>
              <ArrowDown className="h-4 w-4" />
            </a>

            <a
              href="#algorithm"
              className="inline-flex items-center justify-center gap-2 rounded-[6px] border border-outline bg-surface px-5 py-2.5 text-sm font-semibold text-on-surface transition-colors duration-100 hover:bg-surface-container-low"
            >
              <span>Inspect Algorithm</span>
            </a>

            <a
              href={GITHUB_REPO_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-[6px] border border-outline-variant bg-surface-container-low px-4 py-2.5 text-sm font-semibold text-gold-bronze transition-colors duration-100 hover:border-outline hover:bg-surface-container"
            >
              <Github className="h-4 w-4" />
              <span>View Repository</span>
            </a>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 lg:col-span-5">
          {METRICS.map((metric) => (
            <div
              key={metric.value}
              className="flex flex-col gap-1 rounded-[10px] border border-outline-variant border-t-2 border-t-primary bg-surface-container-low p-4"
            >
              <span
                className={`font-mono text-[20px] leading-[26px] font-semibold tracking-[-0.2px] tabular-nums ${
                  metric.highlight ? "text-gold-bronze" : "text-on-surface"
                }`}
              >
                {metric.value}
              </span>
              <span className="text-xs font-medium text-on-surface-variant">
                {metric.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

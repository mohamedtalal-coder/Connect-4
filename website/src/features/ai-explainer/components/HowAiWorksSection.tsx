import { GitBranch, Grid2x2, Scissors } from "lucide-react";

const HEURISTIC_WEIGHTS = [
  {
    pattern: "Terminal Win (AI)",
    condition: "4 AI discs aligned; depth bonus favors faster wins",
    weight: "+1,000,000 + depth",
    positive: true,
  },
  {
    pattern: "Terminal Loss (Opponent)",
    condition: "4 opponent discs aligned; delays defeat if forced",
    weight: "-1,000,000 - depth",
    positive: false,
  },
  {
    pattern: "4-in-a-Row Window",
    condition: "4 AI discs inside a single evaluated window",
    weight: "+100",
    positive: true,
  },
  {
    pattern: "Open 3-in-a-Row",
    condition: "3 AI discs + 1 empty cell in a 4-cell window",
    weight: "+5",
    positive: true,
  },
  {
    pattern: "Center Column Control",
    condition: "Each AI disc occupying column 4 (index 3)",
    weight: "+3",
    positive: true,
  },
  {
    pattern: "Open 2-in-a-Row",
    condition: "2 AI discs + 2 empty cells in a 4-cell window",
    weight: "+2",
    positive: true,
  },
  {
    pattern: "Opponent Threat",
    condition: "3 opponent discs + 1 empty cell (urgent block)",
    weight: "-4",
    positive: false,
  },
];

export function HowAiWorksSection() {
  return (
    <section
      id="algorithm"
      className="scroll-mt-16 border-t border-outline-variant bg-surface-container-low"
    >
      <div className="mx-auto flex max-w-[1240px] flex-col gap-8 px-6 py-16">
        <div className="flex max-w-2xl flex-col gap-1.5">
          <span className="font-mono text-[11px] font-medium uppercase tracking-wider text-gold-bronze">
            Algorithm Architecture
          </span>
          <h2 className="font-display text-[28px] leading-[34px] font-semibold tracking-[-0.4px] text-on-surface">
            How the AI Evaluates the Board
          </h2>
          <p className="text-sm leading-relaxed text-on-surface-variant">
            Every move triggers a depth-limited adversarial search that balances
            immediate tactical threats against long-term center control.
          </p>
        </div>

        {/* 3 White Cards with Gold Top Border */}
        <div className="grid grid-cols-1 items-stretch gap-6 md:grid-cols-3">
          <article className="flex h-full flex-col gap-2.5 rounded-[10px] border border-outline-variant border-t-2 border-t-primary bg-surface p-6">
            <div className="flex items-center justify-between">
              <h3 className="font-display text-base font-semibold text-on-surface">
                1. Minimax Tree Search
              </h3>
              <GitBranch className="h-5 w-5 text-gold-bronze" />
            </div>
            <p className="text-sm leading-relaxed text-on-surface-variant">
              Models the game as a zero-sum decision tree. The AI (maximizing
              player) assumes the human opponent (minimizing player) always
              responds with the strongest counter-move up to ply depth{" "}
              <code className="font-mono text-xs text-on-surface">d</code>.
            </p>
          </article>

          <article className="flex h-full flex-col gap-2.5 rounded-[10px] border border-outline-variant border-t-2 border-t-primary bg-surface p-6">
            <div className="flex items-center justify-between">
              <h3 className="font-display text-base font-semibold text-on-surface">
                2. Alpha-Beta Pruning
              </h3>
              <Scissors className="h-5 w-5 text-gold-bronze" />
            </div>
            <p className="text-sm leading-relaxed text-on-surface-variant">
              Tracks lower bound{" "}
              <code className="font-mono text-xs text-on-surface">alpha</code>{" "}
              and upper bound{" "}
              <code className="font-mono text-xs text-on-surface">beta</code>.
              Whenever{" "}
              <code className="font-mono text-xs text-on-surface">
                alpha &gt;= beta
              </code>
              , the remaining subtree is pruned without affecting the optimal
              choice.
            </p>
          </article>

          <article className="flex h-full flex-col gap-2.5 rounded-[10px] border border-outline-variant border-t-2 border-t-primary bg-surface p-6">
            <div className="flex items-center justify-between">
              <h3 className="font-display text-base font-semibold text-on-surface">
                3. 4-Cell Window Heuristic
              </h3>
              <Grid2x2 className="h-5 w-5 text-gold-bronze" />
            </div>
            <p className="text-sm leading-relaxed text-on-surface-variant">
              At leaf nodes, the engine scans all 69 horizontal, vertical, and
              diagonal 4-cell windows, scoring open streaks, center-column
              dominance, and opponent 3-in-a-row threats.
            </p>
          </article>
        </div>

        {/* Heuristic Weights Table */}
        <div className="flex flex-col gap-2.5">
          <h3 className="font-display text-base font-semibold text-on-surface">
            Static Evaluation Heuristic Weights
          </h3>
          <div className="w-full overflow-x-auto rounded-[10px] border border-outline-variant bg-surface">
            <table className="w-full border-collapse text-left">
              <thead>
                <tr className="border-b border-outline-variant bg-surface-container-low">
                  <th
                    scope="col"
                    className="px-6 py-4 text-xs font-medium uppercase tracking-wider text-on-surface-variant"
                  >
                    Board Pattern
                  </th>
                  <th
                    scope="col"
                    className="px-6 py-4 text-xs font-medium uppercase tracking-wider text-on-surface-variant"
                  >
                    Evaluation Condition
                  </th>
                  <th
                    scope="col"
                    className="px-6 py-4 text-right text-xs font-medium uppercase tracking-wider text-on-surface-variant"
                  >
                    Weight
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-outline-variant">
                {HEURISTIC_WEIGHTS.map((row) => (
                  <tr
                    key={row.pattern}
                    className="transition-colors duration-100 hover:bg-surface-container-low"
                  >
                    <td className="px-6 py-3 text-sm font-medium text-on-surface">
                      {row.pattern}
                    </td>
                    <td className="px-6 py-3 text-sm text-on-surface-variant">
                      {row.condition}
                    </td>
                    <td className="px-6 py-3 text-right">
                      <span
                        className={`inline-block rounded-full px-2.5 py-0.5 font-mono text-[11px] font-medium tabular-nums ${
                          row.positive
                            ? "bg-primary-container text-on-primary-container"
                            : "border border-outline-variant bg-surface-container text-on-surface"
                        }`}
                      >
                        {row.weight}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}

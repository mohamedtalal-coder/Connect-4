"use client";

import type { AiTelemetry, GameMode, MoveRecord, Piece, Scoreboard } from "../types";

interface AiTelemetryPanelProps {
  mode: GameMode;
  humanPiece: Piece;
  scoreboard: Scoreboard;
  lastAiTelemetry: AiTelemetry | null;
  moves: MoveRecord[];
}

function formatScore(score: number): string {
  if (score >= 900000) return "WIN";
  if (score <= -900000) return "LOSS";
  return score > 0 ? `+${score}` : `${score}`;
}

export function AiTelemetryPanel({
  mode,
  humanPiece,
  scoreboard,
  lastAiTelemetry,
  moves,
}: AiTelemetryPanelProps) {
  const pruningRate =
    lastAiTelemetry &&
    lastAiTelemetry.nodesExplored + lastAiTelemetry.prunedBranches > 0
      ? (
          (lastAiTelemetry.prunedBranches /
            (lastAiTelemetry.nodesExplored + lastAiTelemetry.prunedBranches)) *
          100
        ).toFixed(1)
      : "0.0";

  return (
    <aside className="flex flex-col gap-4">
      {/* Session Scoreboard */}
      <article className="flex flex-col gap-4 rounded-[10px] border border-outline-variant bg-surface p-6">
        <header className="flex items-center justify-between">
          <h2 className="font-display text-base font-semibold text-on-surface">
            Session Scoreboard
          </h2>
          <span className="font-mono text-[11px] font-medium text-on-surface-variant">
            SERIES
          </span>
        </header>
        <div className="grid grid-cols-3 divide-x divide-outline">
          <div className="pr-2 text-center">
            <span className="block font-mono text-[20px] leading-[26px] font-semibold tabular-nums text-on-surface">
              {scoreboard.humanOrP1}
            </span>
            <span className="block text-xs font-medium text-on-surface-variant">
              {mode === "ai" ? `You (${humanPiece})` : "Player X"}
            </span>
          </div>
          <div className="px-2 text-center">
            <span className="block font-mono text-[20px] leading-[26px] font-semibold tabular-nums text-on-surface-variant">
              {scoreboard.draws}
            </span>
            <span className="block text-xs font-medium text-on-surface-variant">
              Draws
            </span>
          </div>
          <div className="pl-2 text-center">
            <span className="block font-mono text-[20px] leading-[26px] font-semibold tabular-nums text-gold-bronze">
              {scoreboard.aiOrP2}
            </span>
            <span className="block text-xs font-medium text-on-surface-variant">
              {mode === "ai" ? "Minimax AI" : "Player O"}
            </span>
          </div>
        </div>
      </article>

      {/* Live Minimax Telemetry */}
      {mode === "ai" && (
        <article className="flex flex-col gap-4 rounded-[10px] border border-outline-variant bg-surface p-6">
          <header className="flex items-center justify-between gap-2">
            <h2 className="font-display text-base font-semibold text-on-surface">
              Live Minimax Telemetry
            </h2>
            <span className="rounded-full bg-primary-container px-2.5 py-0.5 font-mono text-[11px] font-medium tabular-nums text-on-primary-container">
              {lastAiTelemetry ? `${pruningRate}% PRUNED` : "READY"}
            </span>
          </header>

          <div className="grid grid-cols-2 gap-2">
            <div className="rounded-[6px] border border-outline-variant bg-surface-container-low p-3.5">
              <span className="mb-1 block text-xs font-medium text-on-surface-variant">
                Nodes Evaluated
              </span>
              <span className="block font-mono text-[20px] leading-[26px] font-semibold tabular-nums text-on-surface">
                {lastAiTelemetry
                  ? lastAiTelemetry.nodesExplored.toLocaleString()
                  : "—"}
              </span>
            </div>

            <div className="rounded-[6px] border border-outline-variant bg-surface-container-low p-3.5">
              <span className="mb-1 block text-xs font-medium text-on-surface-variant">
                Branches Pruned
              </span>
              <span className="block font-mono text-[20px] leading-[26px] font-semibold tabular-nums text-gold-bronze">
                {lastAiTelemetry
                  ? lastAiTelemetry.prunedBranches.toLocaleString()
                  : "—"}
              </span>
            </div>

            <div className="rounded-[6px] border border-outline-variant bg-surface-container-low p-3.5">
              <span className="mb-1 block text-xs font-medium text-on-surface-variant">
                Think Time
              </span>
              <span className="block font-mono text-[20px] leading-[26px] font-semibold tabular-nums text-on-surface">
                {lastAiTelemetry ? `${lastAiTelemetry.thinkTimeMs} ms` : "—"}
              </span>
            </div>

            <div className="rounded-[6px] border border-outline-variant bg-surface-container-low p-3.5">
              <span className="mb-1 block text-xs font-medium text-on-surface-variant">
                Best Move Score
              </span>
              <span className="block font-mono text-[20px] leading-[26px] font-semibold tabular-nums text-gold-bronze">
                {lastAiTelemetry ? formatScore(lastAiTelemetry.score) : "—"}
              </span>
            </div>
          </div>
        </article>
      )}

      {/* Move History */}
      <article className="flex flex-col gap-2 rounded-[10px] border border-outline-variant bg-surface p-6">
        <header className="flex items-center justify-between border-b border-outline-variant pb-2">
          <h2 className="font-display text-base font-semibold text-on-surface">
            Move History
          </h2>
          <span className="font-mono text-[11px] font-medium tabular-nums text-on-surface-variant">
            {moves.length} {moves.length === 1 ? "move" : "moves"}
          </span>
        </header>

        {moves.length === 0 ? (
          <p className="py-5 text-center font-mono text-xs text-on-surface-variant">
            No moves played yet.
          </p>
        ) : (
          <ol className="max-h-52 divide-y divide-outline-variant overflow-y-auto pr-1">
            {[...moves].reverse().map((m) => {
              const who =
                mode === "ai"
                  ? m.isAi
                    ? "AI"
                    : "You"
                  : m.player === "X"
                    ? "Player X"
                    : "Player O";
              return (
                <li
                  key={m.moveNumber}
                  className="flex items-center justify-between gap-2 py-2 font-mono text-[11px] font-medium"
                >
                  <span className="flex items-center gap-2 text-on-surface">
                    <span className="w-6 tabular-nums text-on-surface-variant">
                      #{m.moveNumber}
                    </span>
                    <span
                      className={`h-2.5 w-2.5 rounded-full ${
                        m.player === "X" ? "bg-player-x" : "bg-player-o"
                      }`}
                    />
                    <span>{who}</span>
                  </span>
                  <span className="tabular-nums text-on-surface-variant">
                    → Col {m.col + 1}
                  </span>
                </li>
              );
            })}
          </ol>
        )}
      </article>
    </aside>
  );
}

"use client";

import { BarChart3, RefreshCw, Undo2, Volume2, VolumeX } from "lucide-react";
import type { Difficulty, GameMode, Piece } from "../types";

interface GameControlsProps {
  mode: GameMode;
  difficulty: Difficulty;
  humanPiece: Piece;
  canUndo: boolean;
  showAiScores: boolean;
  soundEnabled: boolean;
  onModeChange: (mode: GameMode) => void;
  onDifficultyChange: (difficulty: Difficulty) => void;
  onTurnOrderChange: (piece: Piece) => void;
  onToggleAiScores: () => void;
  onToggleSound: () => void;
  onUndo: () => void;
  onReset: () => void;
}

const DIFFICULTIES: { value: Difficulty; label: string }[] = [
  { value: 2, label: "Easy (d=2)" },
  { value: 4, label: "Medium (d=4)" },
  { value: 5, label: "Hard (d=5)" },
];

export function GameControls({
  mode,
  difficulty,
  humanPiece,
  canUndo,
  showAiScores,
  soundEnabled,
  onModeChange,
  onDifficultyChange,
  onTurnOrderChange,
  onToggleAiScores,
  onToggleSound,
  onUndo,
  onReset,
}: GameControlsProps) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-4 rounded-[10px] border border-outline-variant bg-surface p-4 shadow-sm">
      <div className="flex flex-wrap items-center gap-3">
        {/* Mode segmented switch */}
        <div
          className="inline-flex items-center rounded-[6px] border border-outline-variant bg-surface-container-low p-1"
          role="group"
          aria-label="Game mode"
        >
          <button
            type="button"
            onClick={() => onModeChange("ai")}
            className={`rounded-[4px] px-3 py-1.5 text-xs font-medium transition-colors duration-100 ${
              mode === "ai"
                ? "bg-player-x text-primary"
                : "text-on-surface-variant hover:text-on-surface"
            }`}
          >
            Human vs AI
          </button>
          <button
            type="button"
            onClick={() => onModeChange("pvp")}
            className={`rounded-[4px] px-3 py-1.5 text-xs font-medium transition-colors duration-100 ${
              mode === "pvp"
                ? "bg-player-x text-primary"
                : "text-on-surface-variant hover:text-on-surface"
            }`}
          >
            Human vs Human
          </button>
        </div>

        {/* Difficulty segmented switch */}
        {mode === "ai" && (
          <div
            className="inline-flex items-center rounded-[6px] border border-outline-variant bg-surface-container-low p-1"
            role="group"
            aria-label="AI search depth"
          >
            {DIFFICULTIES.map((d) => (
              <button
                key={d.value}
                type="button"
                onClick={() => onDifficultyChange(d.value)}
                className={`rounded-[4px] px-3 py-1.5 font-mono text-[11px] font-medium transition-colors duration-100 ${
                  difficulty === d.value
                    ? "border border-outline bg-surface text-on-surface shadow-sm"
                    : "text-on-surface-variant hover:text-on-surface"
                }`}
              >
                {d.label}
              </button>
            ))}
          </div>
        )}

        {/* Turn order toggle */}
        {mode === "ai" && (
          <div
            className="inline-flex items-center rounded-[6px] border border-outline-variant bg-surface-container-low p-1"
            role="group"
            aria-label="Turn order"
          >
            <button
              type="button"
              onClick={() => onTurnOrderChange("X")}
              className={`rounded-[4px] px-3 py-1.5 text-xs font-medium transition-colors duration-100 ${
                humanPiece === "X"
                  ? "border border-outline bg-surface text-on-surface shadow-sm"
                  : "text-on-surface-variant hover:text-on-surface"
              }`}
            >
              Play 1st (X)
            </button>
            <button
              type="button"
              onClick={() => onTurnOrderChange("O")}
              className={`rounded-[4px] px-3 py-1.5 text-xs font-medium transition-colors duration-100 ${
                humanPiece === "O"
                  ? "border border-outline bg-surface text-on-surface shadow-sm"
                  : "text-on-surface-variant hover:text-on-surface"
              }`}
            >
              Play 2nd (O)
            </button>
          </div>
        )}
      </div>

      {/* Right-side action buttons */}
      <div className="flex items-center gap-2">
        {mode === "ai" && (
          <button
            type="button"
            onClick={onToggleAiScores}
            aria-pressed={showAiScores}
            className={`inline-flex items-center gap-1.5 rounded-[6px] border px-3 py-1.5 text-xs font-medium transition-colors duration-100 ${
              showAiScores
                ? "border-outline bg-surface-container-low text-gold-bronze hover:bg-surface-container"
                : "border-outline-variant bg-surface text-on-surface-variant hover:bg-surface-container-low hover:text-on-surface"
            }`}
          >
            <BarChart3 className="h-3.5 w-3.5" />
            <span>AI Scores</span>
          </button>
        )}

        <button
          type="button"
          onClick={onToggleSound}
          aria-label={soundEnabled ? "Mute sound" : "Enable sound"}
          aria-pressed={!soundEnabled}
          className="inline-flex h-8 w-8 items-center justify-center rounded-[6px] border border-outline-variant bg-surface text-on-surface-variant transition-colors duration-100 hover:bg-surface-container-low hover:text-on-surface"
        >
          {soundEnabled ? (
            <Volume2 className="h-4 w-4" />
          ) : (
            <VolumeX className="h-4 w-4" />
          )}
        </button>

        <button
          type="button"
          onClick={onUndo}
          disabled={!canUndo}
          className="inline-flex items-center gap-1.5 rounded-[6px] border border-outline-variant bg-surface px-3 py-1.5 text-xs font-medium text-on-surface transition-colors duration-100 hover:bg-surface-container-low disabled:cursor-not-allowed disabled:opacity-40"
        >
          <Undo2 className="h-3.5 w-3.5" />
          <span>Undo</span>
        </button>

        <button
          type="button"
          onClick={onReset}
          className="inline-flex items-center gap-1.5 rounded-[6px] bg-player-x px-3 py-1.5 text-xs font-medium text-white transition-colors duration-100 hover:bg-primary hover:text-on-primary"
        >
          <RefreshCw className="h-3.5 w-3.5" />
          <span>New Game</span>
        </button>
      </div>
    </div>
  );
}

"use client";

import { useState } from "react";
import type { AiTelemetry, Board, Piece } from "../types";
import { COLS, ROWS, isValidMove } from "../engine/board";

interface ConnectFourBoardProps {
  board: Board;
  currentPlayer: Piece;
  isDisabled: boolean;
  winningCells: [number, number][] | null;
  lastMove: { row: number; col: number } | null;
  showAiScores: boolean;
  lastAiTelemetry: AiTelemetry | null;
  onColumnClick: (col: number) => void;
}

function formatScore(score: number): string {
  if (score >= 900000) return "WIN";
  if (score <= -900000) return "LOSS";
  return score > 0 ? `+${score}` : `${score}`;
}

export function ConnectFourBoard({
  board,
  currentPlayer,
  isDisabled,
  winningCells,
  lastMove,
  showAiScores,
  lastAiTelemetry,
  onColumnClick,
}: ConnectFourBoardProps) {
  const [hoveredCol, setHoveredCol] = useState<number | null>(null);

  const isWinningCell = (r: number, c: number) =>
    winningCells?.some(([wr, wc]) => wr === r && wc === c) ?? false;

  return (
    <div
      className="flex flex-col items-center gap-2 rounded-[14px] border border-outline-variant bg-surface p-4 shadow-sm sm:p-6"
      onMouseLeave={() => setHoveredCol(null)}
    >
      {/* Minimax Column Score Pills */}
      {showAiScores && lastAiTelemetry && (
        <div className="grid w-full max-w-[560px] grid-cols-7 gap-2 px-3 sm:gap-2.5">
          {Array.from({ length: COLS }).map((_, col) => {
            const score = lastAiTelemetry.columnScores[col];
            const isBest = col === lastAiTelemetry.col && !winningCells;

            return (
              <div
                key={col}
                className={`rounded-full border px-1 py-0.5 text-center font-mono text-[11px] tabular-nums transition-colors duration-100 ${
                  score === undefined
                    ? "border-outline-variant bg-surface-container-low text-on-surface-variant opacity-40"
                    : isBest
                      ? "border-primary bg-primary-container font-semibold text-on-primary-container"
                      : "border-outline-variant bg-surface-container-low font-medium text-on-surface-variant"
                }`}
              >
                {score !== undefined ? formatScore(score) : "—"}
              </div>
            );
          })}
        </div>
      )}

      {/* Hover Ghost Disc Preview Row */}
      <div
        className="grid h-10 w-full max-w-[560px] grid-cols-7 items-center gap-2 px-3 sm:gap-2.5"
        aria-hidden="true"
      >
        {Array.from({ length: COLS }).map((_, col) => {
          const showGhost =
            !isDisabled && hoveredCol === col && isValidMove(board, col);
          return (
            <div key={col} className="flex items-center justify-center">
              {showGhost && (
                <div
                  className={`h-8 w-8 rounded-full opacity-55 transition-opacity duration-100 ${
                    currentPlayer === "X" ? "disc-x-tactile" : "disc-o-tactile"
                  }`}
                />
              )}
            </div>
          );
        })}
      </div>

      {/* Tactile Matte Alabaster 6x7 Board */}
      <div className="w-full max-w-[560px] rounded-[14px] border-2 border-outline bg-surface-container-low p-2.5 shadow-sm sm:p-3">
        <div
          className="grid grid-cols-7 gap-2 sm:gap-2.5"
          role="grid"
          aria-label="Connect Four 6 by 7 board"
        >
          {Array.from({ length: ROWS }).map((_, r) =>
            Array.from({ length: COLS }).map((__, c) => {
              const cell = board[r][c];
              const valid = isValidMove(board, c);
              const isWin = isWinningCell(r, c);
              const isLatest = lastMove?.row === r && lastMove?.col === c;

              return (
                <button
                  key={`${r}-${c}`}
                  type="button"
                  disabled={isDisabled || !valid}
                  onMouseEnter={() => setHoveredCol(c)}
                  onFocus={() => setHoveredCol(c)}
                  onClick={() => onColumnClick(c)}
                  aria-label={`Column ${c + 1}, Row ${r + 1}, ${
                    cell === "." ? "empty" : `Player ${cell}`
                  }`}
                  className={`board-slot-well flex aspect-square w-full items-center justify-center rounded-full bg-surface p-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                    valid && !isDisabled ? "cursor-pointer" : "cursor-default"
                  }`}
                >
                  {cell !== "." && (
                    <div
                      className={`h-full w-full rounded-full ${
                        isLatest ? "animate-disc-drop" : ""
                      } ${
                        cell === "X" ? "disc-x-tactile" : "disc-o-tactile"
                      } ${
                        isWin
                          ? "disc-win-halo"
                          : isLatest
                            ? "disc-latest-ring"
                            : ""
                      }`}
                    />
                  )}
                </button>
              );
            })
          )}
        </div>
      </div>

      {/* Column Numbers 1-7 */}
      <div className="grid w-full max-w-[560px] grid-cols-7 gap-2 px-3 pt-1 sm:gap-2.5">
        {Array.from({ length: COLS }).map((_, col) => (
          <span
            key={col}
            className="text-center font-mono text-[11px] font-medium text-on-surface-variant"
          >
            {col + 1}
          </span>
        ))}
      </div>
    </div>
  );
}

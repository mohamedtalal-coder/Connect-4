"use client";

import { useConnectFour } from "../hooks/useConnectFour";
import { AiTelemetryPanel } from "./AiTelemetryPanel";
import { ConnectFourBoard } from "./ConnectFourBoard";
import { GameControls } from "./GameControls";

export function GameArena() {
  const game = useConnectFour();

  const renderBanner = () => {
    let dotClass =
      game.currentPlayer === "X" ? "disc-x-tactile" : "disc-o-tactile";
    let title = "";
    let subtitle = "";

    if (game.winner) {
      dotClass = game.winner === "X" ? "disc-x-tactile" : "disc-o-tactile";
      if (game.mode === "ai") {
        title =
          game.winner === game.humanPiece
            ? "You Win (4-in-a-Row)"
            : "Minimax AI Wins (4-in-a-Row)";
      } else {
        title =
          game.winner === "X"
            ? "Player X Wins (4-in-a-Row)"
            : "Player O Wins (4-in-a-Row)";
      }
      subtitle =
        "Winning discs highlighted in gold. Press R or click New Game to play again.";
    } else if (game.isDraw) {
      dotClass = "bg-outline";
      title = "Draw — Board Full";
      subtitle = "All 42 slots occupied with no 4-in-a-row.";
    } else if (game.isAiThinking) {
      dotClass = game.aiPiece === "X" ? "disc-x-tactile" : "disc-o-tactile";
      title = `Minimax AI Thinking (d=${game.difficulty})...`;
      subtitle = "Evaluating Alpha-Beta game tree.";
    } else if (game.mode === "ai") {
      title = `Your Turn (Player ${game.humanPiece})`;
      subtitle =
        game.humanPiece === "X"
          ? "Click any column or press keys 1–7 to drop an obsidian disc."
          : "Click any column or press keys 1–7 to drop a gold disc.";
    } else {
      title =
        game.currentPlayer === "X"
          ? "Player X Turn (Obsidian)"
          : "Player O Turn (Gold)";
      subtitle = "Local 2-player mode. Click any column or press keys 1–7.";
    }

    return (
      <div className="flex items-center justify-between gap-4 rounded-[10px] border border-outline-variant bg-surface-container-low px-5 py-4">
        <div className="flex items-center gap-3.5">
          <span className={`h-4 w-4 shrink-0 rounded-full ${dotClass}`} />
          <div>
            <p className="font-display text-base font-semibold text-on-surface">
              {title}
            </p>
            <p className="text-sm text-on-surface-variant">{subtitle}</p>
          </div>
        </div>
        <span className="shrink-0 rounded-full border border-outline-variant bg-surface px-2.5 py-1 font-mono text-[11px] font-medium tabular-nums text-on-surface-variant">
          Move #{game.moves.length + 1}
        </span>
      </div>
    );
  };

  return (
    <section
      id="play-arena"
      className="mx-auto flex max-w-[1240px] scroll-mt-16 flex-col gap-6 px-6 py-12"
    >
      <GameControls
        mode={game.mode}
        difficulty={game.difficulty}
        humanPiece={game.humanPiece}
        canUndo={game.canUndo}
        showAiScores={game.showAiScores}
        soundEnabled={game.soundEnabled}
        onModeChange={(newMode) => game.resetGame({ newMode })}
        onDifficultyChange={(newDifficulty) =>
          game.resetGame({ newDifficulty })
        }
        onTurnOrderChange={(newHumanPiece) =>
          game.resetGame({ newHumanPiece })
        }
        onToggleAiScores={() => game.setShowAiScores((prev) => !prev)}
        onToggleSound={() => game.setSoundEnabled((prev) => !prev)}
        onUndo={game.handleUndo}
        onReset={() => game.resetGame()}
      />

      <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[1fr_360px]">
        <div className="flex flex-col gap-4">
          {renderBanner()}
          <ConnectFourBoard
            board={game.board}
            currentPlayer={game.currentPlayer}
            isDisabled={game.isGameOver || game.isAiTurn || game.isAiThinking}
            winningCells={game.winningCells}
            lastMove={game.lastMove}
            showAiScores={game.mode === "ai" && game.showAiScores}
            lastAiTelemetry={game.lastAiTelemetry}
            onColumnClick={game.handleColumnClick}
          />
        </div>

        <AiTelemetryPanel
          mode={game.mode}
          humanPiece={game.humanPiece}
          scoreboard={game.scoreboard}
          lastAiTelemetry={game.lastAiTelemetry}
          moves={game.moves}
        />
      </div>
    </section>
  );
}

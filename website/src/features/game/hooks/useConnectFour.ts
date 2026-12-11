"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type {
  AiTelemetry,
  Board,
  Difficulty,
  GameMode,
  HistorySnapshot,
  MoveRecord,
  Piece,
  Scoreboard,
} from "../types";
import {
  COLS,
  copyBoard,
  createBoard,
  getWinningCells,
  isBoardFull,
  isValidMove,
  makeMove,
} from "../engine/board";
import { getBestMoveWithTelemetry } from "../engine/minimax";
import { playDropSound, playWinSound } from "../engine/sound";

export function useConnectFour() {
  const [mode, setMode] = useState<GameMode>("ai");
  const [difficulty, setDifficulty] = useState<Difficulty>(4);
  const [humanPiece, setHumanPiece] = useState<Piece>("X");
  const aiPiece: Piece = humanPiece === "X" ? "O" : "X";

  const [board, setBoard] = useState<Board>(() => createBoard());
  const [currentPlayer, setCurrentPlayer] = useState<Piece>("X");
  const [winner, setWinner] = useState<Piece | null>(null);
  const [winningCells, setWinningCells] = useState<[number, number][] | null>(
    null
  );
  const [isDraw, setIsDraw] = useState(false);
  const [isAiThinking, setIsAiThinking] = useState(false);
  const [lastMove, setLastMove] = useState<{ row: number; col: number } | null>(
    null
  );
  const [moves, setMoves] = useState<MoveRecord[]>([]);
  const [history, setHistory] = useState<HistorySnapshot[]>([]);
  const [lastAiTelemetry, setLastAiTelemetry] = useState<AiTelemetry | null>(
    null
  );
  const [showAiScores, setShowAiScores] = useState(true);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [scoreboard, setScoreboard] = useState<Scoreboard>({
    humanOrP1: 0,
    aiOrP2: 0,
    draws: 0,
    totalNodes: 0,
    totalPruned: 0,
  });

  const aiTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const isGameOver = winner !== null || isDraw;
  const isAiTurn = mode === "ai" && !isGameOver && currentPlayer === aiPiece;

  const resetGame = useCallback(
    (overrides?: {
      newMode?: GameMode;
      newDifficulty?: Difficulty;
      newHumanPiece?: Piece;
    }) => {
      if (aiTimeoutRef.current) {
        clearTimeout(aiTimeoutRef.current);
        aiTimeoutRef.current = null;
      }
      if (overrides?.newMode !== undefined) setMode(overrides.newMode);
      if (overrides?.newDifficulty !== undefined)
        setDifficulty(overrides.newDifficulty);
      if (overrides?.newHumanPiece !== undefined)
        setHumanPiece(overrides.newHumanPiece);

      setBoard(createBoard());
      setCurrentPlayer("X");
      setWinner(null);
      setWinningCells(null);
      setIsDraw(false);
      setIsAiThinking(false);
      setLastMove(null);
      setMoves([]);
      setHistory([]);
      setLastAiTelemetry(null);
    },
    []
  );

  const commitMove = useCallback(
    (col: number, piece: Piece, isAi: boolean, telemetry?: AiTelemetry) => {
      setBoard((prevBoard) => {
        if (!isValidMove(prevBoard, col)) return prevBoard;

        // Save snapshot before human moves (so Undo reverts to the human's turn)
        if (!isAi) {
          setHistory((prev) => [
            ...prev,
            {
              board: copyBoard(prevBoard),
              currentPlayer: piece,
              moves,
              lastAiTelemetry,
            },
          ]);
        }

        const nextBoard = copyBoard(prevBoard);
        const row = makeMove(nextBoard, col, piece);
        if (row === -1) return prevBoard;

        setLastMove({ row, col });
        if (soundEnabled) playDropSound(isAi);

        const nextMoveRecord: MoveRecord = {
          moveNumber: moves.length + 1,
          player: piece,
          isAi,
          col,
          row,
          telemetry,
        };
        setMoves((prev) => [...prev, nextMoveRecord]);

        if (telemetry) {
          setLastAiTelemetry(telemetry);
          setScoreboard((prev) => ({
            ...prev,
            totalNodes: prev.totalNodes + telemetry.nodesExplored,
            totalPruned: prev.totalPruned + telemetry.prunedBranches,
          }));
        }

        const winCoords = getWinningCells(nextBoard, piece);
        if (winCoords) {
          setWinner(piece);
          setWinningCells(winCoords);
          if (soundEnabled) playWinSound();
          setScoreboard((prev) => {
            if (mode === "ai") {
              return piece === humanPiece
                ? { ...prev, humanOrP1: prev.humanOrP1 + 1 }
                : { ...prev, aiOrP2: prev.aiOrP2 + 1 };
            }
            return piece === "X"
              ? { ...prev, humanOrP1: prev.humanOrP1 + 1 }
              : { ...prev, aiOrP2: prev.aiOrP2 + 1 };
          });
        } else if (isBoardFull(nextBoard)) {
          setIsDraw(true);
          setScoreboard((prev) => ({ ...prev, draws: prev.draws + 1 }));
        } else {
          setCurrentPlayer(piece === "X" ? "O" : "X");
        }

        return nextBoard;
      });
    },
    [humanPiece, lastAiTelemetry, mode, moves, soundEnabled]
  );

  const handleColumnClick = useCallback(
    (col: number) => {
      if (isGameOver || isAiTurn || isAiThinking) return;
      if (!isValidMove(board, col)) return;
      commitMove(col, currentPlayer, false);
    },
    [board, commitMove, currentPlayer, isAiThinking, isAiTurn, isGameOver]
  );

  const handleUndo = useCallback(() => {
    if (history.length === 0 || isAiThinking) return;
    if (aiTimeoutRef.current) {
      clearTimeout(aiTimeoutRef.current);
      aiTimeoutRef.current = null;
    }
    const previous = history[history.length - 1];
    setHistory((prev) => prev.slice(0, -1));
    setBoard(previous.board);
    setCurrentPlayer(previous.currentPlayer);
    setMoves(previous.moves);
    setLastAiTelemetry(previous.lastAiTelemetry);
    setWinner(null);
    setWinningCells(null);
    setIsDraw(false);
    setLastMove(null);
  }, [history, isAiThinking]);

  // Trigger AI move automatically when it's AI's turn
  useEffect(() => {
    if (!isAiTurn) return;

    setIsAiThinking(true);
    // Small delay so the human piece animation & "AI thinking" indicator render smoothly
    aiTimeoutRef.current = setTimeout(() => {
      const telemetry = getBestMoveWithTelemetry(
        board,
        difficulty,
        aiPiece,
        humanPiece
      );
      setIsAiThinking(false);
      if (telemetry) {
        commitMove(telemetry.col, aiPiece, true, telemetry);
      }
    }, 280);

    return () => {
      if (aiTimeoutRef.current) {
        clearTimeout(aiTimeoutRef.current);
        aiTimeoutRef.current = null;
      }
    };
  }, [aiPiece, board, commitMove, difficulty, humanPiece, isAiTurn]);

  // Keyboard shortcuts: 1-7 to drop a piece, R to restart, Z to undo
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (
        e.target instanceof HTMLInputElement ||
        e.target instanceof HTMLTextAreaElement
      ) {
        return;
      }
      const num = Number(e.key);
      if (num >= 1 && num <= COLS) {
        handleColumnClick(num - 1);
      } else if (e.key.toLowerCase() === "r") {
        resetGame();
      } else if (e.key.toLowerCase() === "z" && (e.ctrlKey || e.metaKey)) {
        e.preventDefault();
        handleUndo();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [handleColumnClick, handleUndo, resetGame]);

  return {
    mode,
    difficulty,
    humanPiece,
    aiPiece,
    board,
    currentPlayer,
    winner,
    winningCells,
    isDraw,
    isGameOver,
    isAiTurn,
    isAiThinking,
    lastMove,
    moves,
    canUndo: history.length > 0 && !isAiThinking,
    lastAiTelemetry,
    showAiScores,
    setShowAiScores,
    soundEnabled,
    setSoundEnabled,
    scoreboard,
    handleColumnClick,
    handleUndo,
    resetGame,
  };
}

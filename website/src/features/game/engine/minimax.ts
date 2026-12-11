import type { AiTelemetry, Board, Cell, Piece } from "../types";
import {
  COLS,
  EMPTY,
  ROWS,
  checkWin,
  copyBoard,
  isBoardFull,
  isValidMove,
  makeMove,
} from "./board";

interface SearchStats {
  nodesExplored: number;
  prunedBranches: number;
}

/**
 * Return all columns that are not full.
 * Mirrors minimax_ai.py -> get_valid_columns().
 */
export function getValidColumns(board: Board): number[] {
  const validCols: number[] = [];
  for (let c = 0; c < COLS; c++) {
    if (isValidMove(board, c)) {
      validCols.push(c);
    }
  }
  return validCols;
}

/**
 * Score a 4-cell window for the AI.
 * Exact heuristic weights from minimax_ai.py -> score_window().
 */
export function scoreWindow(
  window: Cell[],
  aiPiece: Piece,
  humanPiece: Piece
): number {
  let score = 0;
  let aiCount = 0;
  let humanCount = 0;
  let emptyCount = 0;

  for (let i = 0; i < 4; i++) {
    if (window[i] === aiPiece) aiCount++;
    else if (window[i] === humanPiece) humanCount++;
    else if (window[i] === EMPTY) emptyCount++;
  }

  if (aiCount === 4) {
    score += 100;
  } else if (aiCount === 3 && emptyCount === 1) {
    score += 5;
  } else if (aiCount === 2 && emptyCount === 2) {
    score += 2;
  }

  // Penalize if the human is 1 move away from winning
  if (humanCount === 3 && emptyCount === 1) {
    score -= 4;
  }

  return score;
}

/**
 * Evaluate the entire board state for the AI.
 * Exact heuristic from minimax_ai.py -> score_board().
 */
export function scoreBoard(
  board: Board,
  aiPiece: Piece,
  humanPiece: Piece
): number {
  let score = 0;

  // Center column control bonus (+3 per AI piece)
  const centerCol = Math.floor(COLS / 2);
  let centerCount = 0;
  for (let r = 0; r < ROWS; r++) {
    if (board[r][centerCol] === aiPiece) {
      centerCount++;
    }
  }
  score += centerCount * 3;

  // 1. Horizontal (-) windows
  for (let r = 0; r < ROWS; r++) {
    for (let c = 0; c < COLS - 3; c++) {
      score += scoreWindow(
        [board[r][c], board[r][c + 1], board[r][c + 2], board[r][c + 3]],
        aiPiece,
        humanPiece
      );
    }
  }

  // 2. Vertical (|) windows
  for (let r = 0; r < ROWS - 3; r++) {
    for (let c = 0; c < COLS; c++) {
      score += scoreWindow(
        [board[r][c], board[r + 1][c], board[r + 2][c], board[r + 3][c]],
        aiPiece,
        humanPiece
      );
    }
  }

  // 3. Diagonal down-right (\) windows
  for (let r = 0; r < ROWS - 3; r++) {
    for (let c = 0; c < COLS - 3; c++) {
      score += scoreWindow(
        [
          board[r][c],
          board[r + 1][c + 1],
          board[r + 2][c + 2],
          board[r + 3][c + 3],
        ],
        aiPiece,
        humanPiece
      );
    }
  }

  // 4. Diagonal up-right (/) windows
  for (let r = 3; r < ROWS; r++) {
    for (let c = 0; c < COLS - 3; c++) {
      score += scoreWindow(
        [
          board[r][c],
          board[r - 1][c + 1],
          board[r - 2][c + 2],
          board[r - 3][c + 3],
        ],
        aiPiece,
        humanPiece
      );
    }
  }

  return score;
}

/**
 * Minimax search with Alpha-Beta Pruning.
 * Mirrors minimax_ai.py -> minimax().
 */
function minimax(
  board: Board,
  depth: number,
  alpha: number,
  beta: number,
  maximizingPlayer: boolean,
  aiPiece: Piece,
  humanPiece: Piece,
  stats: SearchStats
): { col: number | null; score: number } {
  stats.nodesExplored++;
  const validCols = getValidColumns(board);

  // Terminal & depth base cases
  if (checkWin(board, aiPiece)) {
    return { col: null, score: 1000000 + depth };
  }
  if (checkWin(board, humanPiece)) {
    return { col: null, score: -1000000 - depth };
  }
  if (isBoardFull(board)) {
    return { col: null, score: 0 };
  }
  if (depth === 0) {
    return { col: null, score: scoreBoard(board, aiPiece, humanPiece) };
  }

  if (maximizingPlayer) {
    let bestScore = -Infinity;
    let bestCol = validCols[0];

    for (let i = 0; i < validCols.length; i++) {
      const col = validCols[i];
      const tempBoard = copyBoard(board);
      makeMove(tempBoard, col, aiPiece);
      const { score: newScore } = minimax(
        tempBoard,
        depth - 1,
        alpha,
        beta,
        false,
        aiPiece,
        humanPiece,
        stats
      );

      if (newScore > bestScore) {
        bestScore = newScore;
        bestCol = col;
      }

      alpha = Math.max(alpha, bestScore);
      if (alpha >= beta) {
        stats.prunedBranches += validCols.length - 1 - i;
        break;
      }
    }

    return { col: bestCol, score: bestScore };
  } else {
    let bestScore = Infinity;
    let bestCol = validCols[0];

    for (let i = 0; i < validCols.length; i++) {
      const col = validCols[i];
      const tempBoard = copyBoard(board);
      makeMove(tempBoard, col, humanPiece);
      const { score: newScore } = minimax(
        tempBoard,
        depth - 1,
        alpha,
        beta,
        true,
        aiPiece,
        humanPiece,
        stats
      );

      if (newScore < bestScore) {
        bestScore = newScore;
        bestCol = col;
      }

      beta = Math.min(beta, bestScore);
      if (alpha >= beta) {
        stats.prunedBranches += validCols.length - 1 - i;
        break;
      }
    }

    return { col: bestCol, score: bestScore };
  }
}

/**
 * Compute the best move for the AI entirely on the client, returning full telemetry.
 */
export function getBestMoveWithTelemetry(
  board: Board,
  depth: number = 4,
  aiPiece: Piece = "O",
  humanPiece: Piece = "X"
): AiTelemetry | null {
  const start = performance.now();
  const validCols = getValidColumns(board);
  if (validCols.length === 0) return null;

  const stats: SearchStats = {
    nodesExplored: 1,
    prunedBranches: 0,
  };

  let bestScore = -Infinity;
  let bestCol = validCols[0];
  let alpha = -Infinity;
  const beta = Infinity;
  const columnScores: Record<number, number> = {};

  for (const col of validCols) {
    const tempBoard = copyBoard(board);
    makeMove(tempBoard, col, aiPiece);
    const { score } = minimax(
      tempBoard,
      depth - 1,
      alpha,
      beta,
      false,
      aiPiece,
      humanPiece,
      stats
    );

    columnScores[col] = score;

    if (score > bestScore) {
      bestScore = score;
      bestCol = col;
    }

    alpha = Math.max(alpha, bestScore);
  }

  const thinkTimeMs = Math.round((performance.now() - start) * 100) / 100;

  return {
    col: bestCol,
    score: bestScore,
    columnScores,
    nodesExplored: stats.nodesExplored,
    prunedBranches: stats.prunedBranches,
    thinkTimeMs,
    depth,
  };
}

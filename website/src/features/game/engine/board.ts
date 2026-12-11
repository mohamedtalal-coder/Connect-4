import type { Board, Cell, Piece } from "../types";

export const ROWS = 6;
export const COLS = 7;
export const EMPTY: Cell = ".";

/**
 * Create and return an empty 6x7 Connect Four grid.
 * Mirrors board.py -> create_board().
 */
export function createBoard(): Board {
  return Array.from({ length: ROWS }, () => Array<Cell>(COLS).fill(EMPTY));
}

/**
 * Make a deep copy of the board.
 */
export function copyBoard(board: Board): Board {
  return board.map((row) => [...row]);
}

/**
 * Check if the chosen column is in range and still has a free spot.
 * Mirrors board.py -> is_valid_move().
 */
export function isValidMove(board: Board, col: number): boolean {
  if (col < 0 || col >= COLS) return false;
  return board[0][col] === EMPTY;
}

/**
 * Find the lowest empty row index in a column, or -1 if full.
 */
export function getDropRow(board: Board, col: number): number {
  if (!isValidMove(board, col)) return -1;
  for (let r = ROWS - 1; r >= 0; r--) {
    if (board[r][col] === EMPTY) {
      return r;
    }
  }
  return -1;
}

/**
 * Drop the piece into the lowest empty row of the chosen column.
 * Returns the landing row index, or -1 if full.
 * Mirrors board.py -> make_move().
 */
export function makeMove(board: Board, col: number, piece: Piece): number {
  const row = getDropRow(board, col);
  if (row === -1) return -1;
  board[row][col] = piece;
  return row;
}

/**
 * Return the 4 winning [row, col] coordinates if the given piece has 4 in a row,
 * or null if not. Mirrors board.py -> check_win().
 */
export function getWinningCells(
  board: Board,
  piece: Piece
): [number, number][] | null {
  // 1. Horizontal (-)
  for (let r = 0; r < ROWS; r++) {
    for (let c = 0; c < COLS - 3; c++) {
      if (
        board[r][c] === piece &&
        board[r][c + 1] === piece &&
        board[r][c + 2] === piece &&
        board[r][c + 3] === piece
      ) {
        return [
          [r, c],
          [r, c + 1],
          [r, c + 2],
          [r, c + 3],
        ];
      }
    }
  }

  // 2. Vertical (|)
  for (let r = 0; r < ROWS - 3; r++) {
    for (let c = 0; c < COLS; c++) {
      if (
        board[r][c] === piece &&
        board[r + 1][c] === piece &&
        board[r + 2][c] === piece &&
        board[r + 3][c] === piece
      ) {
        return [
          [r, c],
          [r + 1, c],
          [r + 2, c],
          [r + 3, c],
        ];
      }
    }
  }

  // 3. Diagonal down-right (\)
  for (let r = 0; r < ROWS - 3; r++) {
    for (let c = 0; c < COLS - 3; c++) {
      if (
        board[r][c] === piece &&
        board[r + 1][c + 1] === piece &&
        board[r + 2][c + 2] === piece &&
        board[r + 3][c + 3] === piece
      ) {
        return [
          [r, c],
          [r + 1, c + 1],
          [r + 2, c + 2],
          [r + 3, c + 3],
        ];
      }
    }
  }

  // 4. Diagonal up-right (/)
  for (let r = 3; r < ROWS; r++) {
    for (let c = 0; c < COLS - 3; c++) {
      if (
        board[r][c] === piece &&
        board[r - 1][c + 1] === piece &&
        board[r - 2][c + 2] === piece &&
        board[r - 3][c + 3] === piece
      ) {
        return [
          [r, c],
          [r - 1, c + 1],
          [r - 2, c + 2],
          [r - 3, c + 3],
        ];
      }
    }
  }

  return null;
}

export function checkWin(board: Board, piece: Piece): boolean {
  return getWinningCells(board, piece) !== null;
}

/**
 * Return true if no empty spots remain on the board (draw).
 * Mirrors board.py -> is_board_full().
 */
export function isBoardFull(board: Board): boolean {
  for (let c = 0; c < COLS; c++) {
    if (board[0][c] === EMPTY) return false;
  }
  return true;
}

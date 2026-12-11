export type Piece = "X" | "O";
export type Cell = Piece | ".";
export type Board = Cell[][];

export type GameMode = "ai" | "pvp";
export type Difficulty = 2 | 4 | 5;

export interface AiTelemetry {
  col: number;
  score: number;
  columnScores: Record<number, number>;
  nodesExplored: number;
  prunedBranches: number;
  thinkTimeMs: number;
  depth: number;
}

export interface MoveRecord {
  moveNumber: number;
  player: Piece;
  isAi: boolean;
  col: number;
  row: number;
  telemetry?: AiTelemetry;
}

export interface Scoreboard {
  humanOrP1: number;
  aiOrP2: number;
  draws: number;
  totalNodes: number;
  totalPruned: number;
}

export interface HistorySnapshot {
  board: Board;
  currentPlayer: Piece;
  moves: MoveRecord[];
  lastAiTelemetry: AiTelemetry | null;
}

import math

from src.board import (
    COLS,
    EMPTY,
    ROWS,
    check_win,
    is_board_full,
    is_valid_move,
    make_move,
)


def get_valid_columns(board):
    """Return a list of all columns that are not full."""
    valid_cols = []
    for c in range(COLS):
        if is_valid_move(board, c):
            valid_cols.append(c)
    return valid_cols


def copy_board(board):
    """Make a separate copy of the board so the AI can test moves safely."""
    new_board = []
    for row in board:
        new_board.append(row.copy())
    return new_board


def score_window(window, ai_piece, human_piece):
    """Score a group of 4 cells for the AI."""
    score = 0
    ai_count = window.count(ai_piece)
    human_count = window.count(human_piece)
    empty_count = window.count(EMPTY)

    if ai_count == 4:
        score += 100
    elif ai_count == 3 and empty_count == 1:
        score += 5
    elif ai_count == 2 and empty_count == 2:
        score += 2

    # Penalize if the human is 1 move away from winning
    if human_count == 3 and empty_count == 1:
        score -= 4

    return score


def score_board(board, ai_piece, human_piece):
    """Give the whole board a score showing how good it is for the AI."""
    score = 0

    # Bonus for pieces in the center column (most ways to make 4 in a row)
    center_col = COLS // 2
    center_count = 0
    for r in range(ROWS):
        if board[r][center_col] == ai_piece:
            center_count += 1
    score += center_count * 3

    # 1. Score horizontal (-) windows
    for r in range(ROWS):
        for c in range(COLS - 3):
            window = [board[r][c], board[r][c + 1], board[r][c + 2], board[r][c + 3]]
            score += score_window(window, ai_piece, human_piece)

    # 2. Score vertical (|) windows
    for r in range(ROWS - 3):
        for c in range(COLS):
            window = [board[r][c], board[r + 1][c], board[r + 2][c], board[r + 3][c]]
            score += score_window(window, ai_piece, human_piece)

    # 3. Score diagonal down-right (\) windows
    for r in range(ROWS - 3):
        for c in range(COLS - 3):
            window = [
                board[r][c],
                board[r + 1][c + 1],
                board[r + 2][c + 2],
                board[r + 3][c + 3],
            ]
            score += score_window(window, ai_piece, human_piece)

    # 4. Score diagonal up-right (/) windows
    for r in range(3, ROWS):
        for c in range(COLS - 3):
            window = [
                board[r][c],
                board[r - 1][c + 1],
                board[r - 2][c + 2],
                board[r - 3][c + 3],
            ]
            score += score_window(window, ai_piece, human_piece)

    return score


def minimax(board, depth, alpha, beta, maximizing_player, ai_piece, human_piece):
    """
    Search future moves and return (best_column, best_score).
    - alpha: best score the AI (maximizer) is already guaranteed.
    - beta:  best score the Human (minimizer) is already guaranteed.
    """
    valid_cols = get_valid_columns(board)

    # Base cases: stop searching if someone won, the board is full, or depth reached 0
    if check_win(board, ai_piece):
        return (None, 1000000 + depth)  # Prefer winning sooner
    if check_win(board, human_piece):
        return (None, -1000000 - depth)  # Prefer delaying a loss
    if is_board_full(board):
        return (None, 0)
    if depth == 0:
        return (None, score_board(board, ai_piece, human_piece))

    if maximizing_player:
        # AI's turn: try to get the HIGHEST score
        best_score = -math.inf
        best_col = valid_cols[0]

        for col in valid_cols:
            temp_board = copy_board(board)
            make_move(temp_board, col, ai_piece)
            _, new_score = minimax(
                temp_board, depth - 1, alpha, beta, False, ai_piece, human_piece
            )
            if new_score > best_score:
                best_score = new_score
                best_col = col

            # Alpha-Beta pruning: skip remaining moves if this branch is already worse for Human
            alpha = max(alpha, best_score)
            if alpha >= beta:
                break

        return (best_col, best_score)

    else:
        # Human's turn: assume Human tries to get the LOWEST score for the AI
        best_score = math.inf
        best_col = valid_cols[0]

        for col in valid_cols:
            temp_board = copy_board(board)
            make_move(temp_board, col, human_piece)
            _, new_score = minimax(
                temp_board, depth - 1, alpha, beta, True, ai_piece, human_piece
            )
            if new_score < best_score:
                best_score = new_score
                best_col = col

            # Alpha-Beta pruning: skip remaining moves if this branch is already worse for AI
            beta = min(beta, best_score)
            if alpha >= beta:
                break

        return (best_col, best_score)


def get_best_move(board, depth=4, ai_piece="O", human_piece="X"):
    """Pick the best column for the AI to play."""
    best_col, _ = minimax(
        board, depth, -math.inf, math.inf, True, ai_piece, human_piece
    )
    return best_col

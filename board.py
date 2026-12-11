ROWS = 6
COLS = 7
EMPTY = "."


def create_board():
    """Create and return an empty 6x7 Connect Four grid."""
    board = []
    for r in range(ROWS):
        row = []
        for c in range(COLS):
            row.append(EMPTY)
        board.append(row)
    return board


def print_board(board):
    """Display the board with column numbers 1 to 7."""
    print("\n  1 2 3 4 5 6 7")
    print("  -------------")
    for row in board:
        print("  " + " ".join(row))
    print()


def is_valid_move(board, col):
    """Check if the chosen column is in range and still has a free spot."""
    if col < 0 or col >= COLS:
        return False
    if board[0][col] != EMPTY:
        return False
    return True


def make_move(board, col, piece):
    """Drop the piece into the lowest empty row of the chosen column."""
    for r in range(ROWS - 1, -1, -1):
        if board[r][col] == EMPTY:
            board[r][col] = piece
            return True
    return False


def check_win(board, piece):
    """Return True if the given piece has 4 in a row anywhere on the board."""
    # 1. Check horizontal (-)
    for r in range(ROWS):
        for c in range(COLS - 3):
            if (
                board[r][c] == piece
                and board[r][c + 1] == piece
                and board[r][c + 2] == piece
                and board[r][c + 3] == piece
            ):
                return True

    # 2. Check vertical (|)
    for r in range(ROWS - 3):
        for c in range(COLS):
            if (
                board[r][c] == piece
                and board[r + 1][c] == piece
                and board[r + 2][c] == piece
                and board[r + 3][c] == piece
            ):
                return True

    # 3. Check diagonal down-right (\)
    for r in range(ROWS - 3):
        for c in range(COLS - 3):
            if (
                board[r][c] == piece
                and board[r + 1][c + 1] == piece
                and board[r + 2][c + 2] == piece
                and board[r + 3][c + 3] == piece
            ):
                return True

    # 4. Check diagonal up-right (/)
    for r in range(3, ROWS):
        for c in range(COLS - 3):
            if (
                board[r][c] == piece
                and board[r - 1][c + 1] == piece
                and board[r - 2][c + 2] == piece
                and board[r - 3][c + 3] == piece
            ):
                return True

    return False


def is_board_full(board):
    """Return True if no empty spots remain on the board (draw)."""
    for c in range(COLS):
        if board[0][c] == EMPTY:
            return False
    return True

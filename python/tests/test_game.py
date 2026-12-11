import os
import sys

# Ensure the parent `python/` directory is on sys.path when run directly
sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

from src.board import (
    COLS,
    EMPTY,
    ROWS,
    check_win,
    create_board,
    is_board_full,
    is_valid_move,
    make_move,
)
from src.minimax_ai import get_best_move


def test_create_board():
    board = create_board()
    assert len(board) == ROWS
    for row in board:
        assert len(row) == COLS
        for cell in row:
            assert cell == EMPTY


def test_valid_and_invalid_moves():
    board = create_board()
    for c in range(COLS):
        assert is_valid_move(board, c) is True

    assert is_valid_move(board, -1) is False
    assert is_valid_move(board, COLS) is False

    for _ in range(ROWS):
        assert make_move(board, 0, "X") is True

    assert is_valid_move(board, 0) is False
    assert make_move(board, 0, "O") is False


def test_gravity_and_stacking():
    board = create_board()
    make_move(board, 3, "X")
    make_move(board, 3, "O")
    assert board[ROWS - 1][3] == "X"
    assert board[ROWS - 2][3] == "O"
    assert board[ROWS - 3][3] == EMPTY


def test_horizontal_win():
    board = create_board()
    for c in range(4):
        make_move(board, c, "X")
    assert check_win(board, "X") is True
    assert check_win(board, "O") is False


def test_vertical_win():
    board = create_board()
    for _ in range(4):
        make_move(board, 2, "O")
    assert check_win(board, "O") is True
    assert check_win(board, "X") is False


def test_diagonal_down_right_win():
    board = create_board()
    for _ in range(3):
        make_move(board, 0, "O")
    make_move(board, 0, "X")

    for _ in range(2):
        make_move(board, 1, "O")
    make_move(board, 1, "X")

    make_move(board, 2, "O")
    make_move(board, 2, "X")

    make_move(board, 3, "X")

    assert check_win(board, "X") is True


def test_diagonal_up_right_win():
    board = create_board()
    make_move(board, 0, "X")

    make_move(board, 1, "O")
    make_move(board, 1, "X")

    make_move(board, 2, "O")
    make_move(board, 2, "O")
    make_move(board, 2, "X")

    make_move(board, 3, "O")
    make_move(board, 3, "O")
    make_move(board, 3, "O")
    make_move(board, 3, "X")

    assert check_win(board, "X") is True


def test_board_full_draw():
    board = create_board()
    assert is_board_full(board) is False

    for c in range(COLS):
        for r in range(ROWS):
            piece = "X" if (r + c) % 2 == 0 else "O"
            make_move(board, c, piece)

    assert is_board_full(board) is True


def test_ai_takes_winning_move():
    board = create_board()
    make_move(board, 0, "O")
    make_move(board, 1, "O")
    make_move(board, 2, "O")

    col = get_best_move(board, depth=4, ai_piece="O", human_piece="X")
    assert col == 3


def test_ai_blocks_human_win():
    board = create_board()
    make_move(board, 4, "X")
    make_move(board, 4, "X")
    make_move(board, 4, "X")

    col = get_best_move(board, depth=4, ai_piece="O", human_piece="X")
    assert col == 4


def test_ai_prefers_center_on_empty_board():
    board = create_board()
    col = get_best_move(board, depth=4, ai_piece="O", human_piece="X")
    assert col == COLS // 2


if __name__ == "__main__":
    test_create_board()
    test_valid_and_invalid_moves()
    test_gravity_and_stacking()
    test_horizontal_win()
    test_vertical_win()
    test_diagonal_down_right_win()
    test_diagonal_up_right_win()
    test_board_full_draw()
    test_ai_takes_winning_move()
    test_ai_blocks_human_win()
    test_ai_prefers_center_on_empty_board()
    print("All tests passed!")

from src.board import (
    COLS,
    check_win,
    create_board,
    is_board_full,
    is_valid_move,
    make_move,
    print_board,
)
from src.minimax_ai import get_best_move


def choose_game_mode():
    """Ask the user to pick Human vs Human or Human vs AI."""
    print("Welcome to Connect Four!")
    print("1. Human vs Human")
    print("2. Human vs AI")

    while True:
        choice = input("Choose mode (1 or 2): ").strip()
        if choice == "1":
            return False
        if choice == "2":
            return True
        print("Invalid choice. Please enter 1 or 2.")


def choose_difficulty():
    """Ask the user to pick AI difficulty (search depth)."""
    print("\nChoose AI difficulty:")
    print("1. Easy   (depth 2)")
    print("2. Medium (depth 4)")
    print("3. Hard   (depth 5)")

    while True:
        choice = input("Choose difficulty (1, 2, or 3): ").strip()
        if choice == "1":
            return 2
        if choice == "2":
            return 4
        if choice == "3":
            return 5
        print("Invalid choice. Please enter 1, 2, or 3.")


def choose_turn_order():
    """Ask the user if they want to go first (X) or second (O) against the AI."""
    print("\nDo you want to go first or second?")
    print("1. First  (X)")
    print("2. Second (O)")

    while True:
        choice = input("Choose turn order (1 or 2): ").strip()
        if choice == "1":
            return "X", "O"
        if choice == "2":
            return "O", "X"
        print("Invalid choice. Please enter 1 or 2.")


def ask_play_again():
    """Ask the user if they want to play another game."""
    while True:
        choice = input("\nPlay again? (y/n): ").strip().lower()
        if choice in ("y", "yes"):
            print()
            return True
        if choice in ("n", "no"):
            print("Thanks for playing!")
            return False
        print("Invalid choice. Please enter y or n.")


def get_human_move(board, player):
    """Prompt a human player until they enter a valid column (0 to 6)."""
    while True:
        user_input = input(f"Player {player}, choose a column (1-{COLS}): ")

        try:
            choice = int(user_input)
        except ValueError:
            print("Invalid input. Please enter a number between 1 and 7.")
            continue

        col = choice - 1  # Convert 1-7 to 0-6 index

        if not is_valid_move(board, col):
            if col < 0 or col >= COLS:
                print(f"Column out of range. Please pick a number from 1 to {COLS}.")
            else:
                print("That column is full! Please choose another column.")
            continue

        return col


def play_single_game():
    """Run one match of Connect Four (Human vs Human or Human vs AI)."""
    vs_ai = choose_game_mode()
    ai_depth = choose_difficulty() if vs_ai else 0
    human_piece, ai_piece = choose_turn_order() if vs_ai else ("X", "O")

    board = create_board()
    current_player = "X"

    while True:
        print_board(board)

        if vs_ai and current_player == ai_piece:
            print("AI is thinking...")
            col = get_best_move(
                board, depth=ai_depth, ai_piece=ai_piece, human_piece=human_piece
            )
            print(f"AI chooses column {col + 1}.")
        else:
            col = get_human_move(board, current_player)

        # Record the move onto the board
        make_move(board, col, current_player)

        # Check if the current player won
        if check_win(board, current_player):
            print_board(board)
            if vs_ai and current_player == ai_piece:
                print(f"AI ({ai_piece}) wins!")
            else:
                print(f"Player {current_player} wins!")
            break

        # Check if the board is full (draw)
        if is_board_full(board):
            print_board(board)
            print("It's a draw! The board is full.")
            break

        # Switch to the other player
        if current_player == "X":
            current_player = "O"
        else:
            current_player = "X"


def play_game():
    """Run Connect Four in the terminal with a play-again loop."""
    while True:
        play_single_game()
        if not ask_play_again():
            break


if __name__ == "__main__":
    play_game()

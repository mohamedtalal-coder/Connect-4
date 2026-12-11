# Connect Four — Minimax & Alpha-Beta Pruning

A **Connect Four** implementation featuring **Human vs Human** and **Human vs AI** modes powered by the **Minimax algorithm with Alpha-Beta Pruning**, organized as two standalone projects: a **Python CLI** (`python/`) and a **Next.js web application** (`website/`).

## Features

- Standard 6×7 Connect Four board with gravity drop
- **Human vs Human** and **Human vs AI** game modes
- **3 AI difficulty levels:**
  - Easy (depth 2)
  - Medium (depth 4)
  - Hard (depth 5)
- Play **first (`X`)** or **second (`O`)** against the AI
- Live Minimax column evaluation scores and Alpha-Beta pruning telemetry in the web UI
- Keyboard shortcuts (`1`–`7` to drop a disc, `R` to restart, `Ctrl+Z` to undo)
- Automated Python unit tests for board rules and AI decision-making

## Project Structure

```text
.
├── python/                  # Python CLI project
│   ├── main.py              # Terminal interface and game loop
│   ├── src/
│   │   ├── __init__.py
│   │   ├── board.py         # 6×7 board state, gravity drop, win & draw detection
│   │   └── minimax_ai.py    # Minimax search with Alpha-Beta pruning & heuristic
│   └── tests/
│       ├── __init__.py
│       └── test_game.py     # Unit tests for board logic and AI decisions
└── website/                 # Next.js (App Router) frontend application
    └── src/
        ├── app/             # Layout, global styles, and main page
        ├── shared/          # Navbar, Footer, and shared config
        └── features/        # Feature-based modules (hero, game, ai-explainer)
```

## Prerequisites

- **Python 3.8+** (for the terminal game — standard library only, no extra packages needed)
- **Node.js 18+** and **npm** (for the Next.js web application)

## How to Run

### 1. Clone the Repository

```bash
git clone https://github.com/mohamedtalal-coder/Connect-4.git
cd Connect-4
```

### 2. Run the Python Terminal Game

Navigate to the `python` directory and run `main.py`:

```bash
cd python
python main.py
```

Follow the prompts to choose:
1. Game mode (`1` for Human vs Human, `2` for Human vs AI)
2. AI difficulty (`1` Easy, `2` Medium, `3` Hard)
3. Turn order (`1` First as `X`, `2` Second as `O`)

### 3. Run the Python Unit Tests

From the `python` directory:

```bash
cd python
python tests/test_game.py
```

Expected output:

```text
All tests passed!
```

### 4. Run the Next.js Website

Navigate to the `website` directory, install dependencies, and start the development server:

```bash
cd website
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

To create and run an optimized production build instead:

```bash
cd website
npm run build
npm start
```

## How the AI Works

1. **Minimax Search:** Recursively evaluates future moves up to the selected depth (`2`, `4`, or `5`), maximizing the AI's score and minimizing on the opponent's turn.
2. **Alpha-Beta Pruning:** Cuts off branches where `alpha >= beta`, reducing evaluated nodes without changing the optimal move.
3. **Heuristic Evaluation:** Scores all 69 four-cell windows (horizontal, vertical, and both diagonals) plus center-column control (`+3`), open 2-in-a-row (`+2`), open 3-in-a-row (`+5`), 4-in-a-row (`+100`), and opponent 3-in-a-row threats (`-4`). Terminal wins and losses are depth-weighted (`±1,000,000 ± depth`) to prefer faster wins and delay losses.

const boardElement = document.querySelector("#tic-tac-toe-board");
const statusElement = document.querySelector("#tic-tac-toe-status");
const resetElement = document.querySelector("#tic-tac-toe-reset");
const cells = boardElement ? [...boardElement.querySelectorAll(".tic-tac-toe-cell")] : [];

const winningLines = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
];

let board = Array(9).fill("");
let gameOver = false;
let computerThinking = false;
let gameId = 0;

function getResult(state) {
    for (const line of winningLines) {
        const [a, b, c] = line;
        if (state[a] && state[a] === state[b] && state[a] === state[c]) {
            return { winner: state[a], line };
        }
    }
    return state.includes("") ? null : { winner: "draw", line: [] };
}

function render() {
    cells.forEach((cell, index) => {
        cell.textContent = board[index];
        cell.disabled = Boolean(board[index]) || gameOver || computerThinking;
        cell.classList.remove("is-winner");
        cell.classList.toggle("mark-x", board[index] === "X");
        cell.classList.toggle("mark-o", board[index] === "O");
        cell.setAttribute("aria-label", board[index] ? `Square ${index + 1}: ${board[index]}` : `Square ${index + 1}: empty`);
    });
}

function finishGame(result) {
    gameOver = true;
    result.line.forEach((index) => cells[index].classList.add("is-winner"));

    if (result.winner === "draw") {
        statusElement.textContent = "It's a draw!";
    } else if (result.winner === "X") {
        statusElement.textContent = "You win!";
    } else {
        statusElement.textContent = "The computer wins.";
    }
    render();
}

function minimax(state, isMaximizing) {
    const result = getResult(state);
    if (result) {
        if (result.winner === "O") return 10;
        if (result.winner === "X") return -10;
        return 0;
    }

    if (isMaximizing) {
        let bestScore = -Infinity;
        state.forEach((value, index) => {
            if (!value) {
                state[index] = "O";
                bestScore = Math.max(bestScore, minimax(state, false));
                state[index] = "";
            }
        });
        return bestScore;
    }

    let bestScore = Infinity;
    state.forEach((value, index) => {
        if (!value) {
            state[index] = "X";
            bestScore = Math.min(bestScore, minimax(state, true));
            state[index] = "";
        }
    });
    return bestScore;
}

function findComputerMove() {
    let bestScore = -Infinity;
    let move = null;

    board.forEach((value, index) => {
        if (!value) {
            board[index] = "O";
            const score = minimax(board, false);
            board[index] = "";
            if (score > bestScore) {
                bestScore = score;
                move = index;
            }
        }
    });
    return move;
}

function resetGame() {
    gameId += 1;
    board = Array(9).fill("");
    gameOver = false;
    computerThinking = false;
    statusElement.textContent = "Your turn.";
    render();
    cells[0].focus();
}

cells.forEach((cell) => {
    cell.addEventListener("click", () => {
        if (gameOver || computerThinking) return;

        const index = Number(cell.dataset.index);
        if (board[index]) return;

        board[index] = "X";
        let result = getResult(board);
        if (result) {
            finishGame(result);
            return;
        }

        statusElement.textContent = "Computer is thinking...";
        computerThinking = true;
        const currentGameId = gameId;
        render();

        window.setTimeout(() => {
            if (gameOver || currentGameId !== gameId) return;
            computerThinking = false;
            const computerMove = findComputerMove();
            if (computerMove !== null) board[computerMove] = "O";

            result = getResult(board);
            if (result) {
                finishGame(result);
            } else {
                statusElement.textContent = "Your turn.";
                render();
            }
        }, 350);
    });
});

if (resetElement) {
    resetElement.addEventListener("click", resetGame);
}

if (boardElement) {
    render();
}

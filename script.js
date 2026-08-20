const cells = document.querySelectorAll(".cell");
const statusText = document.getElementById("status");
const restartButton = document.getElementById("restart");

let currentPlayer = "X";
let gameActive = true;

let board = ["", "", "", "", "", "", "", ""];

const winningPatterns = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
];

cells.forEach(cell => {
    cell.addEventListener("click", handleCellClick);
});

restartButton.addEventListener("click", restartGame);

function handleCellClick(event) {
    const cell = event.target;
    const index = cell.dataset.index;

    // Don't allow clicking an occupied cell
    if (board[index] !== "" || !gameActive) {
        return;
    }

    // Add player's move
    board[index] = currentPlayer;
    cell.textContent = currentPlayer;

    // Add color class
    cell.classList.add(currentPlayer.toLowerCase());

    checkWinner();
}

function checkWinner() {
    let winner = null;

    for (const pattern of winningPatterns) {
        const [a, b, c] = pattern;

        if (
            board[a] !== "" &&
            board[a] === board[b] &&
            board[a] === board[c]
        ) {
            winner = board[a];
            break;
        }
    }

    if (winner) {
        statusText.textContent = `Player ${winner} wins! 🎉`;
        gameActive = false;
        return;
    }

    // Check for draw
    if (!board.includes("")) {
        statusText.textContent = "It's a draw! 🤝";
        gameActive = false;
        return;
    }

    // Change player
    currentPlayer = currentPlayer === "X" ? "O" : "X";
    statusText.textContent = `Player ${currentPlayer}'s turn`;
}

function restartGame() {
    board = ["", "", "", "", "", "", "", ""];
    currentPlayer = "X";
    gameActive = true;

    statusText.textContent = "Player X's turn";

    cells.forEach(cell => {
        cell.textContent = "";
        cell.classList.remove("x", "o");
    });
}

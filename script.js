const board = document.getElementById("board");
const statusText = document.getElementById("status");
const timerText = document.getElementById("timer");
const bestTimeText = document.getElementById("bestTime");

let tiles = [1, 2, 3, 4, 5, 6, 7, 8, ""];
let seconds = 0;
let timerInterval = null;

// Load best time from LocalStorage
let bestTime = localStorage.getItem("bestTime");
if (bestTime) {
  bestTimeText.textContent = formatTime(bestTime);
}

function startTimer() {
  clearInterval(timerInterval);
  seconds = 0;
  timerText.textContent = "00:00";

  timerInterval = setInterval(() => {
    seconds++;
    timerText.textContent = formatTime(seconds);
  }, 1000);
}

function stopTimer() {
  clearInterval(timerInterval);
}

function formatTime(time) {
  const mins = Math.floor(time / 60);
  const secs = time % 60;
  return `${mins.toString().padStart(2, "0")}:${secs
    .toString()
    .padStart(2, "0")}`;
}

function renderBoard() {
  board.innerHTML = "";

  tiles.forEach((value, index) => {
    const tile = document.createElement("div");
    tile.classList.add("tile");

    if (value === "") {
      tile.classList.add("empty");
    } else {
      tile.textContent = value;
      tile.addEventListener("click", () => moveTile(index));
    }

    board.appendChild(tile);
  });

  checkWin();
}

function moveTile(index) {
  const emptyIndex = tiles.indexOf("");
  const validMoves = [index - 1, index + 1, index - 3, index + 3];

  if (validMoves.includes(emptyIndex)) {
    [tiles[index], tiles[emptyIndex]] = [tiles[emptyIndex], tiles[index]];
    renderBoard();
  }
}

function shuffleTiles() {
  tiles.sort(() => Math.random() - 0.5);
  statusText.textContent = "";
  startTimer();
  renderBoard();
}

function checkWin() {
  const winCondition = [1,2,3,4,5,6,7,8,""];
  if (JSON.stringify(tiles) === JSON.stringify(winCondition)) {
    stopTimer();
    statusText.textContent = "🎉 Congratulations! You Win!";

    if (!bestTime || seconds < bestTime) {
      localStorage.setItem("bestTime", seconds);
      bestTimeText.textContent = formatTime(seconds);
    }
  }
}

shuffleTiles();

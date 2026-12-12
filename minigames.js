const modeButtons = [...document.querySelectorAll(".mode-button")];
const dailyIntro = document.querySelector("#daily-intro");
const dailyBoardSection = document.querySelector("#daily-board-section");
const minigamesView = document.querySelector("#minigames-view");
const minigameLibrary = document.querySelector("#minigame-library");
const memoryGame = document.querySelector("#memory-game");
const memoryBoard = document.querySelector("#memory-board");
const memoryMoves = document.querySelector("#memory-moves");
const memoryPairs = document.querySelector("#memory-pairs");
const memoryStatus = document.querySelector("#memory-status");
const memoryHeading = document.querySelector("#minigames-heading");

const memoryPairSet = [
  { symbol: "🦊", name: "fox" },
  { symbol: "🌈", name: "rainbow" },
  { symbol: "🚀", name: "rocket" },
  { symbol: "🍋", name: "lemon" },
  { symbol: "🐙", name: "octopus" },
  { symbol: "⚽", name: "soccer ball" },
  { symbol: "🌻", name: "sunflower" },
  { symbol: "🎸", name: "guitar" },
  { symbol: "🐳", name: "whale" },
  { symbol: "🍓", name: "strawberry" },
  { symbol: "🌙", name: "moon" },
  { symbol: "📚", name: "books" }
];

let cards = [];
let firstCard = null;
let moves = 0;
let matchedPairs = 0;
let boardLocked = false;
let revealTimer = null;

for (const button of modeButtons) {
  button.addEventListener("click", () => showView(button.dataset.view));
}

document.querySelector("#memory-start-button").addEventListener("click", startMemoryGame);
document.querySelector("#memory-restart-button").addEventListener("click", startMemoryGame);
document.querySelector("#memory-exit-button").addEventListener("click", returnToLibrary);

function showView(view) {
  const showDaily = view === "daily";
  dailyIntro.hidden = !showDaily;
  dailyBoardSection.hidden = !showDaily;
  minigamesView.hidden = showDaily;
  for (const button of modeButtons) {
    button.setAttribute("aria-pressed", String(button.dataset.view === view));
  }
  if (showDaily) {
    returnToLibrary(false);
  } else {
    memoryHeading.focus();
  }
}

function startMemoryGame() {
  clearRevealTimer();
  cards = shuffle(memoryPairSet.flatMap((pair, pairId) => [
    { ...pair, pairId, revealed: false, matched: false },
    { ...pair, pairId, revealed: false, matched: false }
  ]));
  firstCard = null;
  moves = 0;
  matchedPairs = 0;
  boardLocked = false;
  memoryStatus.textContent = `Find all ${memoryPairSet.length} pairs.`;
  minigameLibrary.hidden = true;
  memoryGame.hidden = false;
  updateMemoryStats();
  renderMemoryBoard(0);
}

function returnToLibrary(restoreFocus = true) {
  clearRevealTimer();
  cards = [];
  firstCard = null;
  moves = 0;
  matchedPairs = 0;
  boardLocked = false;
  memoryGame.hidden = true;
  minigameLibrary.hidden = false;
  if (restoreFocus) document.querySelector("#memory-start-button").focus();
}

function clearRevealTimer() {
  if (revealTimer !== null) {
    window.clearTimeout(revealTimer);
    revealTimer = null;
  }
}

function handleCardClick(card) {
  if (boardLocked || card.matched || card.revealed) return;

  const cardIndex = cards.indexOf(card);
  card.revealed = true;
  if (firstCard === null) {
    firstCard = card;
    renderMemoryBoard(cardIndex);
    return;
  }

  moves += 1;
  const previousCard = firstCard;
  firstCard = null;
  if (previousCard.pairId === card.pairId) {
    previousCard.matched = true;
    card.matched = true;
    matchedPairs += 1;
    memoryStatus.textContent = matchedPairs === memoryPairSet.length
      ? `You found every pair in ${moves} ${moves === 1 ? "turn" : "turns"}. Great job!`
      : "A match! Find another pair.";
    updateMemoryStats();
    renderMemoryBoard(cardIndex);
    return;
  }

  boardLocked = true;
  memoryStatus.textContent = "Not a match. Take another look!";
  updateMemoryStats();
  renderMemoryBoard(cardIndex);
  revealTimer = window.setTimeout(() => {
    previousCard.revealed = false;
    card.revealed = false;
    boardLocked = false;
    revealTimer = null;
    memoryStatus.textContent = "Find the matching pairs.";
    renderMemoryBoard(cardIndex);
  }, 750);
}

function renderMemoryBoard(focusIndex = null) {
  const fragment = document.createDocumentFragment();
  cards.forEach((card, index) => {
    const button = document.createElement("button");
    const faceUp = card.revealed || card.matched;
    button.className = `memory-card${card.matched ? " matched" : faceUp ? " revealed" : ""}`;
    button.type = "button";
    button.textContent = faceUp ? card.symbol : "?";
    button.setAttribute(
      "aria-label",
      `${card.matched ? "Matched" : faceUp ? "Revealed" : "Hidden"} card ${index + 1}${faceUp ? `: ${card.name}` : ""}`
    );
    button.disabled = boardLocked || card.matched;
    button.addEventListener("click", () => handleCardClick(card));
    fragment.append(button);
  });
  memoryBoard.replaceChildren(fragment);
  if (focusIndex !== null) {
    const focusTarget = memoryBoard.children[focusIndex];
    if (!focusTarget.disabled) {
      focusTarget.focus();
    } else {
      const nextCard = [...memoryBoard.children].find((button) => !button.disabled);
      (nextCard || document.querySelector("#memory-restart-button")).focus();
    }
  }
}

function updateMemoryStats() {
  memoryMoves.textContent = `${moves} ${moves === 1 ? "turn" : "turns"}`;
  memoryPairs.textContent = `${matchedPairs} / ${memoryPairSet.length} pairs`;
}

function shuffle(items) {
  const shuffled = [...items];
  for (let index = shuffled.length - 1; index > 0; index--) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [shuffled[index], shuffled[swapIndex]] = [shuffled[swapIndex], shuffled[index]];
  }
  return shuffled;
}

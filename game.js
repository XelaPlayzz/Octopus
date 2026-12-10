const categories = [
  { name: "Number Lab", make: makeNumberClue },
  { name: "Science Lab", make: makeScienceClue },
  { name: "Next in Line", make: makeSequenceClue },
  { name: "Code Breaker", make: makeCodeClue },
  { name: "Logic Lock", make: makeLogicClue }
];

const wordBank = [
  "OCTOPUS", "PLANET", "GALAXY", "PUZZLE", "COMPASS", "HORIZON", "JUNGLE",
  "VOLCANO", "MYSTERY", "THUNDER", "CRYSTAL", "ORBIT", "ROCKET", "ISLAND",
  "PYRAMID", "SHADOW", "ANCIENT", "CURIOUS", "WHISPER", "ADVENTURE"
];
const pointValues = [100, 200, 300, 400, 500];
const today = localDateString(new Date());
const seed = hashString(today);
const random = makeRandom(seed);
const stateKey = `octopus.daily.v1.${today}`;
const boardElement = document.querySelector("#board");
const dialog = document.querySelector("#clue-dialog");
const answerForm = document.querySelector("#answer-form");
const answerInput = document.querySelector("#answer-input");
const feedback = document.querySelector("#feedback");
const nextButton = document.querySelector("#next-button");
const storageNotice = document.querySelector("#storage-notice");
const savedState = loadState();
const completed = new Set(savedState.completed);
let score = savedState.score;
let activeClue = null;
let board = [];

document.querySelector("#today").textContent = formatDate(today);
document.querySelector("#score").textContent = score.toLocaleString();
createBoard();
renderBoard();
updateProgress();
scheduleNextDailyBoard();

function createBoard() {
  board = categories.map((category, column) => ({
    ...category,
    clues: pointValues.map((points, row) => {
      const clue = category.make(row, random);
      return { ...clue, points, id: `${column}-${row}`, category: category.name };
    })
  }));
}

function renderBoard() {
  const fragment = document.createDocumentFragment();
  for (const category of board) {
    const heading = document.createElement("div");
    heading.className = "category";
    heading.textContent = category.name;
    fragment.append(heading);
  }
  for (let row = 0; row < pointValues.length; row++) {
    for (const category of board) {
      const clue = category.clues[row];
      const button = document.createElement("button");
      button.className = "clue-button";
      button.type = "button";
      button.textContent = `${clue.points}`;
      button.setAttribute("aria-label", `${category.name}, ${clue.points} points${completed.has(clue.id) ? ", played" : ""}`);
      button.disabled = completed.has(clue.id);
      button.addEventListener("click", () => openClue(clue));
      fragment.append(button);
    }
  }
  boardElement.replaceChildren(fragment);
}

function openClue(clue) {
  activeClue = clue;
  document.querySelector("#clue-points").textContent = `${clue.points} POINTS`;
  document.querySelector("#clue-category").textContent = clue.category;
  document.querySelector("#clue-text").textContent = clue.question;
  feedback.textContent = "";
  feedback.className = "feedback";
  answerInput.value = "";
  answerInput.disabled = false;
  answerForm.hidden = false;
  nextButton.hidden = true;
  dialog.showModal();
  answerInput.focus();
}

answerForm.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!activeClue) return;
  const correct = normalize(answerInput.value) === normalize(String(activeClue.answer));
  completed.add(activeClue.id);
  if (correct) {
    score += activeClue.points;
    feedback.textContent = `That's right! +${activeClue.points} points.`;
    feedback.classList.add("correct");
  } else {
    score -= activeClue.points;
    feedback.textContent = `Not quite — the answer is ${activeClue.answer}. ${activeClue.points} points deducted.`;
    feedback.classList.add("incorrect");
  }
  answerInput.disabled = true;
  answerForm.hidden = true;
  nextButton.hidden = false;
  persistState();
  document.querySelector("#score").textContent = score.toLocaleString();
  renderBoard();
  updateProgress();
});

nextButton.addEventListener("click", () => {
  dialog.close();
  activeClue = null;
});

function updateProgress() {
  const count = completed.size;
  document.querySelector("#progress-text").textContent = `${count} / 25 PLAYED`;
  document.querySelector("#progress-fill").style.width = `${count * 4}%`;
  document.querySelector(".progress-track").setAttribute("aria-valuenow", String(count));
}

function scheduleNextDailyBoard() {
  const midnight = new Date();
  midnight.setHours(24, 0, 0, 0);
  window.setTimeout(() => window.location.reload(), midnight.getTime() - Date.now());
}

function makeNumberClue(level, rng) {
  const scale = level + 2;
  const a = randomInt(rng, 8, 14 * scale);
  const b = randomInt(rng, 4, 12 * scale);
  const c = randomInt(rng, 3, 10 * scale);
  if (level < 2) return { question: `What is ${a} + ${b}?`, answer: a + b };
  if (level === 2) return { question: `What is ${a} × ${b}?`, answer: a * b };
  if (level === 3) return { question: `What is (${a} × ${b}) + ${c}?`, answer: a * b + c };
  return { question: `What is (${a} × ${b}) − ${c}?`, answer: a * b - c };
}

function makeScienceClue(level, rng) {
  const time = randomInt(rng, 2, 5 + level * 2);
  const speed = randomInt(rng, 3 + level, 8 + level * 4);
  const distance = time * speed;
  return {
    question: `A rover travels ${distance} kilometers in ${time} hours. What is its average speed in kilometers per hour?`,
    answer: speed
  };
}

function makeSequenceClue(level, rng) {
  const start = randomInt(rng, 2, 15 + level * 8);
  const step = randomInt(rng, 2 + level, 6 + level * 5);
  const sequence = Array.from({ length: 4 }, (_, index) => start + step * index);
  return {
    question: `What number comes next? ${sequence.join(", ")}, …`,
    answer: start + step * 4
  };
}

function makeCodeClue(level, rng) {
  const word = wordBank[randomInt(rng, 0, wordBank.length - 1)];
  const shift = randomInt(rng, 1, 25);
  return {
    question: `Each letter was shifted ${shift} place${shift === 1 ? "" : "s"} forward in the alphabet. Decode “${shiftLetters(word, shift)}”.`,
    answer: word
  };
}

function makeLogicClue(level, rng) {
  const multiplier = randomInt(rng, 2, 4 + level * 3);
  const answer = randomInt(rng, 2, 8 + level * 5);
  const offset = randomInt(rng, 1, 9 + level * 6);
  const total = multiplier * answer + offset;
  return {
    question: `Solve for x: ${multiplier}x + ${offset} = ${total}.`,
    answer
  };
}

function shiftLetters(word, shift) {
  return [...word].map((letter) => String.fromCharCode((letter.charCodeAt(0) - 65 + shift) % 26 + 65)).join("");
}

function randomInt(rng, min, max) {
  return min + Math.floor(rng() * (max - min + 1));
}

function makeRandom(initialSeed) {
  let value = initialSeed || 1;
  return () => {
    value += 0x6D2B79F5;
    let result = value;
    result = Math.imul(result ^ result >>> 15, result | 1);
    result ^= result + Math.imul(result ^ result >>> 7, result | 61);
    return ((result ^ result >>> 14) >>> 0) / 4294967296;
  };
}

function hashString(value) {
  let hash = 2166136261;
  for (const character of value) {
    hash ^= character.charCodeAt(0);
    hash = Math.imul(hash, 16777619);
  }
  return hash >>> 0;
}

function localDateString(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function formatDate(dateString) {
  return new Intl.DateTimeFormat(undefined, { weekday: "short", month: "short", day: "numeric" })
    .format(new Date(`${dateString}T12:00:00`)).toUpperCase();
}

function normalize(value) {
  return value.toLocaleLowerCase().replace(/[^a-z0-9-]/g, "");
}

function loadState() {
  try {
    const stored = JSON.parse(localStorage.getItem(stateKey) || "{}");
    return {
      score: Number.isFinite(stored.score) ? stored.score : 0,
      completed: Array.isArray(stored.completed) ? stored.completed.filter((id) => /^\d-\d$/.test(id)) : []
    };
  } catch (error) {
    console.error("Could not load today's saved game.", error);
    showStorageNotice();
    return { score: 0, completed: [] };
  }
}

function persistState() {
  try {
    localStorage.setItem(stateKey, JSON.stringify({ score, completed: [...completed] }));
  } catch (error) {
    console.error("Could not save today's game.", error);
    showStorageNotice();
  }
}

function showStorageNotice() {
  storageNotice.textContent = "Your browser couldn't save progress. Your game will reset if you close this page.";
  storageNotice.hidden = false;
}

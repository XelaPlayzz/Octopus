const marvelQuestions = [
  [
    { question: "What is Tony Stark's armored superhero identity?", answer: "Iron Man" },
    { question: "What is the name of Thor's hammer?", answer: "Mjolnir" },
    { question: "Which hero is known for carrying a star-spangled shield?", answer: "Captain America" }
  ],
  [
    { question: "What fictional country is ruled by T'Challa?", answer: "Wakanda" },
    { question: "What metal is closely associated with Black Panther's suit?", answer: "Vibranium" },
    { question: "What is the name of the intelligence agency led by Nick Fury?", answer: "S.H.I.E.L.D." }
  ],
  [
    { question: "What is Peter Quill's superhero name?", answer: "Star-Lord" },
    { question: "What is the name of the android Avenger created with the Mind Stone?", answer: "Vision" },
    { question: "Which Asgardian is Thor's adopted sister?", answer: "Hela" }
  ],
  [
    { question: "What is the name of Tony Stark's AI assistant before it becomes Vision?", answer: "J.A.R.V.I.S." },
    { question: "What artificial intelligence is created by Tony Stark and Bruce Banner?", answer: "Ultron" },
    { question: "What is the real name of the hero known as Ant-Man in the first film?", answer: "Scott Lang" }
  ],
  [
    { question: "Which villain gathers the Infinity Stones in Avengers: Infinity War?", answer: "Thanos" },
    { question: "What is the name of the school for mutants founded by Charles Xavier?", answer: "Xavier's School for Gifted Youngsters" },
    { question: "What is the name of the cosmic force associated with Jean Grey?", answer: "Phoenix Force" }
  ]
];

const dcQuestions = [
  [
    { question: "What is the name of Batman's city?", answer: "Gotham City" },
    { question: "What is Superman's secret identity?", answer: "Clark Kent" },
    { question: "What is the name of Wonder Woman's home island?", answer: "Themyscira" }
  ],
  [
    { question: "What is Superman's home planet?", answer: "Krypton" },
    { question: "What is the name of Batman's butler?", answer: "Alfred" },
    { question: "Which DC hero is also known as the Scarlet Speedster?", answer: "The Flash" }
  ],
  [
    { question: "What is the name of Superman's city?", answer: "Metropolis" },
    { question: "What is Wonder Woman's civilian name?", answer: "Diana Prince" },
    { question: "What is the name of the company owned by Bruce Wayne?", answer: "Wayne Enterprises" }
  ],
  [
    { question: "What is the name of Aquaman's underwater kingdom?", answer: "Atlantis" },
    { question: "What is the name of the superhero team that includes Batman and Superman?", answer: "Justice League" },
    { question: "What is Harley Quinn's original name?", answer: "Harleen Quinzel" }
  ],
  [
    { question: "What is the name of the energy field that gives DC speedsters their powers?", answer: "Speed Force" },
    { question: "What is the name of the corps whose members wield power rings, including Hal Jordan?", answer: "Green Lantern Corps" },
    { question: "Which villain is widely known as Superman's archenemy?", answer: "Lex Luthor" }
  ]
];

const harryPotterQuestions = [
  [
    { question: "What is the name of the school Harry Potter attends?", answer: "Hogwarts" },
    { question: "What magical sport is played on flying broomsticks?", answer: "Quidditch" },
    { question: "Which Hogwarts house is represented by a lion?", answer: "Gryffindor" }
  ],
  [
    { question: "What is the name of Harry's owl?", answer: "Hedwig" },
    { question: "What platform at King's Cross leads to the Hogwarts Express?", answer: "Platform 9¾" },
    { question: "What is the name of Hermione's pet cat?", answer: "Crookshanks" }
  ],
  [
    { question: "What spell is used to disarm an opponent?", answer: "Expelliarmus" },
    { question: "What potion is also known as Liquid Luck?", answer: "Felix Felicis" },
    { question: "What magical map shows people moving around Hogwarts?", answer: "The Marauder's Map" }
  ],
  [
    { question: "What is the name of the house-elf Harry helps to free?", answer: "Dobby" },
    { question: "What is the name of the wizarding prison guarded by Dementors?", answer: "Azkaban" },
    { question: "What family name belongs to the famous makers of wands?", answer: "Ollivander" }
  ],
  [
    { question: "Which Hogwarts founder's locket became one of Voldemort's Horcruxes?", answer: "Salazar Slytherin" },
    { question: "What enchanted mirror shows a viewer's deepest desire?", answer: "The Mirror of Erised" },
    { question: "What is the name of the village near Hogwarts where students can visit shops?", answer: "Hogsmeade" }
  ]
];

const pokemonQuestions = [
  [
    { question: "Which Electric-type Pokémon is the best-known companion of Ash Ketchum?", answer: "Pikachu" },
    { question: "What is the name of the device used to catch and store Pokémon?", answer: "Poké Ball" },
    { question: "Which Fire-type Pokémon is one of the original Kanto starter choices?", answer: "Charmander" }
  ],
  [
    { question: "What is the name of the professor who gives trainers their first Pokémon in Kanto?", answer: "Professor Oak" },
    { question: "Which Pokémon evolves into Raichu?", answer: "Pikachu" },
    { question: "Which type is super effective against Water-type Pokémon?", answer: "Electric" }
  ],
  [
    { question: "What is the final evolution of Bulbasaur?", answer: "Venusaur" },
    { question: "Which Pokémon is known as the Genetic Pokémon?", answer: "Mewtwo" },
    { question: "What type is Squirtle?", answer: "Water" }
  ],
  [
    { question: "What is the name of the region where the original Pokémon games begin?", answer: "Kanto" },
    { question: "Which three legendary birds are associated with ice, electricity, and fire?", answer: "Articuno, Zapdos, and Moltres" },
    { question: "What item is commonly used to restore a Pokémon's health during a journey?", answer: "Potion" }
  ],
  [
    { question: "Which mythical Pokémon is said to contain the DNA of all Pokémon?", answer: "Mew" },
    { question: "What is the name of Eevee's Psychic-type evolution?", answer: "Espeon" },
    { question: "Which Pokémon type is immune to Normal-type attacks?", answer: "Ghost" }
  ]
];

const legoQuestions = [
  [
    { question: "What small, jointed figure is included in many LEGO sets?", answer: "Minifigure" },
    { question: "What is the name of LEGO's brick-building toy system?", answer: "LEGO" },
    { question: "Which LEGO theme features Kai, Jay, and their ninja friends?", answer: "Ninjago" }
  ],
  [
    { question: "In which country was the LEGO Group founded?", answer: "Denmark" },
    { question: "What is the name of LEGO's building blocks for younger children?", answer: "LEGO Duplo" },
    { question: "Which LEGO theme lets builders create vehicles and buildings from a city?", answer: "LEGO City" }
  ],
  [
    { question: "What does the LEGO name come from: the Danish phrase meaning 'play well'?", answer: "Leg godt" },
    { question: "Which LEGO theme features sets based on a galaxy far, far away?", answer: "Star Wars" },
    { question: "What is the name of the LEGO line with programmable robotics kits?", answer: "LEGO Mindstorms" }
  ],
  [
    { question: "What is the name of the LEGO theme built around the wizarding world of Harry Potter?", answer: "LEGO Harry Potter" },
    { question: "Which LEGO theme is centered on cars, trucks, and construction machines?", answer: "LEGO Technic" },
    { question: "What is the name for the small round bumps that connect LEGO bricks?", answer: "Studs" }
  ],
  [
    { question: "In what year did the modern LEGO minifigure first appear?", answer: "1978" },
    { question: "What is the name of the LEGO line designed for detailed display models aimed at adults?", answer: "LEGO Icons" },
    { question: "Which LEGO theme features a school for young witches and wizards?", answer: "LEGO Harry Potter" }
  ]
];

const drinksQuestions = [
  [
    { question: "What drink is made by steeping leaves in hot water?", answer: "Tea" },
    { question: "What fruit is traditionally used to make lemonade?", answer: "Lemon" },
    { question: "What hot drink is commonly brewed from roasted beans?", answer: "Coffee" }
  ],
  [
    { question: "What is the main ingredient in orange juice?", answer: "Oranges" },
    { question: "What is the name of sparkling wine from northeastern Italy?", answer: "Prosecco" },
    { question: "Which spice gives golden milk its yellow color?", answer: "Turmeric" }
  ],
  [
    { question: "What is the main ingredient in traditional matcha?", answer: "Green tea" },
    { question: "Which fermented tea drink is made using a SCOBY?", answer: "Kombucha" },
    { question: "What is espresso diluted with hot water commonly called?", answer: "Americano" }
  ],
  [
    { question: "What grain is traditionally used to make sake?", answer: "Rice" },
    { question: "What herb gives a classic mojito much of its flavor?", answer: "Mint" },
    { question: "What is the name of the coffee drink made with espresso and steamed milk, topped with foam?", answer: "Cappuccino" }
  ],
  [
    { question: "What is the Japanese powdered green tea used in a matcha latte?", answer: "Matcha" },
    { question: "What fermented drink is traditionally made from honey, water, and yeast?", answer: "Mead" },
    { question: "Which bitter Italian aperitif is a key ingredient in a Negroni?", answer: "Campari" }
  ]
];

const foodsQuestions = [
  [
    { question: "What grain is the main ingredient in most traditional breads?", answer: "Wheat" },
    { question: "What is the main ingredient in guacamole?", answer: "Avocado" },
    { question: "What round Italian dish is commonly topped with cheese and tomato sauce?", answer: "Pizza" }
  ],
  [
    { question: "What legume is the main ingredient in hummus?", answer: "Chickpeas" },
    { question: "What is the name of the Japanese dish made with vinegared rice and often seafood?", answer: "Sushi" },
    { question: "Which nut is used to make marzipan?", answer: "Almond" }
  ],
  [
    { question: "What type of pastry is used to make a traditional French croissant?", answer: "Laminated dough" },
    { question: "What spice is made from the dried stigmas of a crocus flower?", answer: "Saffron" },
    { question: "What cheese is traditionally used in a Greek salad?", answer: "Feta" }
  ],
  [
    { question: "What is the Japanese name for savory pancakes often filled with cabbage?", answer: "Okonomiyaki" },
    { question: "Which Italian rice dish is slowly cooked with broth until creamy?", answer: "Risotto" },
    { question: "What is the French cooking term for ingredients cut into very small cubes?", answer: "Brunoise" }
  ],
  [
    { question: "What is the name of the Japanese fermented soybean paste used in miso soup?", answer: "Miso" },
    { question: "Which spice blend is a defining ingredient in many North African tagines?", answer: "Ras el hanout" },
    { question: "What type of pastry dough is used to make baklava?", answer: "Phyllo" }
  ]
];

const countriesQuestions = [
  [
    { question: "What is the capital of France?", answer: "Paris" },
    { question: "Which country is shaped like a boot and has Rome as its capital?", answer: "Italy" },
    { question: "What is the largest country in South America by area?", answer: "Brazil" }
  ],
  [
    { question: "What is the capital of Japan?", answer: "Tokyo" },
    { question: "Which country is home to the city of Barcelona?", answer: "Spain" },
    { question: "What is the capital of Canada?", answer: "Ottawa" }
  ],
  [
    { question: "Which country has the cities of Marrakech and Casablanca?", answer: "Morocco" },
    { question: "What is the capital of New Zealand?", answer: "Wellington" },
    { question: "Which country is home to the ancient city of Petra?", answer: "Jordan" }
  ],
  [
    { question: "What is the world's smallest independent country by area?", answer: "Vatican City" },
    { question: "Which landlocked country is completely surrounded by South Africa?", answer: "Lesotho" },
    { question: "What is the capital of Iceland?", answer: "Reykjavík" }
  ],
  [
    { question: "Which country has the most natural lakes?", answer: "Canada" },
    { question: "What is the only country that borders both the Caspian Sea and the Persian Gulf?", answer: "Iran" },
    { question: "Which country contains the autonomous region of Transylvania?", answer: "Romania" }
  ]
];

const colorsQuestions = [
  [
    { question: "What color do you get by mixing blue and yellow paint?", answer: "Green" },
    { question: "What color is a ripe banana usually?", answer: "Yellow" },
    { question: "What color do you get by mixing red and white?", answer: "Pink" }
  ],
  [
    { question: "What color is made by mixing red and blue paint?", answer: "Purple" },
    { question: "Which color is commonly associated with clear daytime skies?", answer: "Blue" },
    { question: "What color is a classic stop sign?", answer: "Red" }
  ],
  [
    { question: "What color is the complementary color of blue in traditional art?", answer: "Orange" },
    { question: "What color do red and green light make when combined?", answer: "Yellow" },
    { question: "What is the name for a very pale shade of a color?", answer: "Tint" }
  ],
  [
    { question: "In the RGB color model, what color is made by combining red, green, and blue light at full intensity?", answer: "White" },
    { question: "What color is the pigment chlorophyll, which helps plants absorb light?", answer: "Green" },
    { question: "What is a color called when black is added to it?", answer: "Shade" }
  ],
  [
    { question: "What is the name of the color model used for printing with cyan, magenta, yellow, and black?", answer: "CMYK" },
    { question: "What color is halfway between red and blue on a traditional color wheel?", answer: "Violet" },
    { question: "What term describes colors opposite each other on a color wheel?", answer: "Complementary" }
  ]
];

const hungerGamesQuestions = [
  [
    { question: "Who is the protagonist of The Hunger Games?", answer: "Katniss Everdeen" },
    { question: "Which district is Katniss from?", answer: "District 12" },
    { question: "What is the name of Katniss's younger sister?", answer: "Prim" }
  ],
  [
    { question: "What is the name of the baker's son who becomes Katniss's ally?", answer: "Peeta Mellark" },
    { question: "What is the name of the country where the story takes place?", answer: "Panem" },
    { question: "What weapon is Katniss especially skilled with?", answer: "Bow and arrow" }
  ],
  [
    { question: "What bird-inspired symbol becomes associated with the rebellion?", answer: "Mockingjay" },
    { question: "What nickname does Katniss earn after her first appearance in the arena?", answer: "The Girl on Fire" },
    { question: "Who designs Katniss's outfits for the Games?", answer: "Cinna" }
  ],
  [
    { question: "Who mentors Katniss and Peeta during the 74th Hunger Games?", answer: "Haymitch Abernathy" },
    { question: "What is the name of the annual event that gives the series its title?", answer: "The Hunger Games" },
    { question: "Which victor from District 4 joins Katniss in the rebellion?", answer: "Finnick Odair" }
  ],
  [
    { question: "Who leads District 13 during the rebellion?", answer: "Alma Coin" },
    { question: "What is the first name of the future President Snow in The Ballad of Songbirds and Snakes?", answer: "Coriolanus" },
    { question: "What is the title of the song Katniss sings to Rue?", answer: "Deep in the Meadow" }
  ]
];

const categories = [
  { name: "Number Lab", make: makeNumberClue },
  { name: "Code Breaker", make: makeCodeClue },
  { name: "Harry Potter", questions: harryPotterQuestions },
  { name: "Pokémon", questions: pokemonQuestions },
  { name: "LEGO", questions: legoQuestions },
  { name: "Drinks", questions: drinksQuestions },
  { name: "Foods", questions: foodsQuestions },
  { name: "Countries", questions: countriesQuestions },
  { name: "Colors", questions: colorsQuestions },
  { name: "Marvel", questions: marvelQuestions },
  { name: "DC", questions: dcQuestions },
  { name: "The Hunger Games", questions: hungerGamesQuestions }
];

const fallbackWordBank = [
  "OCTO", "PLANET", "GALAXY", "PUZZLE", "COMPASS", "HORIZON", "JUNGLE",
  "VOLCANO", "MYSTERY", "THUNDER", "CRYSTAL", "ORBIT", "ROCKET", "ISLAND",
  "PYRAMID", "SHADOW", "ANCIENT", "CURIOUS", "WHISPER", "ADVENTURE"
];
const pointValues = [100, 200, 300, 400, 500];
const today = localDateString(new Date());
const seed = hashString(today);
const stateKey = `octopus.daily.v2.${today}`;
const wordBankKey = `octopus.words.v1.${today}`;
const unlimitedKey = "octopus.unlimited.v1";
const unlimitedScoreKey = "octopus.unlimited-score.v1";
let unlimited = loadUnlimited();
let boardRun = 1;
let randomSeed = seed;
let random = makeRandom(randomSeed);
const boardElement = document.querySelector("#board");
const boardStatus = document.querySelector("#board-status");
const dialog = document.querySelector("#clue-dialog");
const answerForm = document.querySelector("#answer-form");
const answerInput = document.querySelector("#answer-input");
const feedback = document.querySelector("#feedback");
const nextButton = document.querySelector("#next-button");
const storageNotice = document.querySelector("#storage-notice");
const savedState = loadState();
const completed = new Set(unlimited ? [] : savedState.completed);
let score = unlimited ? loadUnlimitedScore() : savedState.score;
let activeClue = null;
let board = [];
let wordBank = fallbackWordBank;

document.querySelector("#today").textContent = formatDate(today);
document.querySelector("#score").textContent = score.toLocaleString();
document.querySelector("#unlimited-button").addEventListener("click", purchaseUnlimited);
document.querySelector("#new-board-button").addEventListener("click", startUnlimitedBoard);
updateUnlimitedUi();
verifyUnlimitedCheckout();
scheduleNextDailyBoard();
startGame();

async function startGame() {
  let words = loadDailyWordBank();
  let usingFallback = false;
  if (!words) {
    try {
      words = await fetchDailyWordBank();
      saveDailyWordBank(words);
    } catch (error) {
      console.error("Could not load today's online word list.", error);
      usingFallback = true;
      boardStatus.textContent = "Couldn't load fresh words from the online word service. Using backup words.";
    }
  }
  wordBank = words || fallbackWordBank;
  createBoard({ rotateCategories: true });
  renderBoard();
  boardElement.hidden = false;
  boardStatus.hidden = !usingFallback;
  updateProgress();
}

async function fetchDailyWordBank() {
  const response = await fetch("https://random-word-api.vercel.app/api?words=100");
  if (!response.ok) throw new Error(`Word service returned HTTP ${response.status}.`);
  const result = await response.json();
  if (!Array.isArray(result)) throw new TypeError("Word service returned an invalid list.");
  const words = [...new Set(result
    .filter((word) => typeof word === "string" && /^[a-z]{3,12}$/i.test(word))
    .map((word) => word.toUpperCase()))];
  if (words.length < 5) throw new Error("Word service returned fewer than five usable words.");
  return words;
}

function loadDailyWordBank() {
  try {
    const stored = JSON.parse(localStorage.getItem(wordBankKey) || "null");
    if (stored === null) return null;
    if (!Array.isArray(stored) || stored.length < 5 || !stored.every((word) => /^[A-Z]{3,12}$/.test(word))) {
      throw new TypeError("Saved word list is invalid.");
    }
    return stored;
  } catch (error) {
    console.error("Could not load today's saved word list.", error);
    return null;
  }
}

function saveDailyWordBank(words) {
  try {
    localStorage.setItem(wordBankKey, JSON.stringify(words));
  } catch (error) {
    console.error("Could not save today's word list.", error);
    showStorageNotice();
  }
}

function createBoard({ rotateCategories = false } = {}) {
  const categoryPool = rotateCategories ? getDailyCategories(today) : categories;
  const shuffledCategories = [...categoryPool];
  for (let index = shuffledCategories.length - 1; index > 0; index--) {
    const swapIndex = randomInt(random, 0, index);
    [shuffledCategories[index], shuffledCategories[swapIndex]] = [shuffledCategories[swapIndex], shuffledCategories[index]];
  }
  board = shuffledCategories.slice(0, 5).map((category, column) => {
    const triviaClues = category.questions?.map((level) => level[randomInt(random, 0, level.length - 1)]);
    return {
      ...category,
      clues: pointValues.map((points, row) => {
        const clue = triviaClues ? triviaClues[row] : category.make(row, random);
        return { ...clue, points, id: `${column}-${row}`, category: category.name };
      })
    };
  });
}

function getDailyCategories(dateString) {
  const dayNumber = Math.floor(Date.parse(`${dateString}T00:00:00Z`) / 86400000);
  const startIndex = ((dayNumber % categories.length) + categories.length) % categories.length;
  return Array.from({ length: 5 }, (_, offset) => categories[(startIndex + offset) % categories.length]);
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
      button.disabled = !unlimited && completed.has(clue.id);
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
  const total = board.length * pointValues.length;
  document.querySelector("#progress-text").textContent = `${count} / ${total} PLAYED`;
  document.querySelector("#progress-fill").style.width = `${count / total * 100}%`;
  document.querySelector(".progress-track").setAttribute("aria-valuemax", String(total));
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

function makeCodeClue(level, rng) {
  const word = wordBank[randomInt(rng, 0, wordBank.length - 1)];
  const shift = randomInt(rng, 1, 25);
  return {
    question: `Each letter was shifted ${shift} place${shift === 1 ? "" : "s"} forward in the alphabet. Decode “${shiftLetters(word, shift)}”.`,
    answer: word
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
  return value.toLocaleLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9-]/g, "");
}

function loadUnlimited() {
  try {
    return localStorage.getItem(unlimitedKey) === "true";
  } catch (error) {
    console.error("Could not load the Unlimited Edition status.", error);
    return false;
  }
}

function loadUnlimitedScore() {
  try {
    const stored = JSON.parse(localStorage.getItem(unlimitedScoreKey) || "{}");
    return Number.isFinite(stored.score) ? stored.score : 0;
  } catch (error) {
    console.error("Could not load the Unlimited Edition score.", error);
    return 0;
  }
}

function updateUnlimitedUi() {
  const button = document.querySelector("#unlimited-button");
  const newBoardButton = document.querySelector("#new-board-button");
  if (unlimited) {
    button.textContent = "UNLIMITED · ACTIVE";
    button.classList.add("unlocked");
    button.setAttribute("aria-label", "Unlimited Edition is active");
    newBoardButton.hidden = false;
  } else {
    button.textContent = "UNLIMITED · $5";
    button.classList.remove("unlocked");
    button.setAttribute("aria-label", "Purchase Unlimited Edition");
    newBoardButton.hidden = true;
  }
}

async function purchaseUnlimited() {
  if (unlimited) {
    showStorageNotice("Unlimited Edition is active.");
    return;
  }

  const button = document.querySelector("#unlimited-button");
  button.disabled = true;
  button.textContent = "OPENING CHECKOUT…";
  try {
    const response = await fetch("/api/create-checkout-session", { method: "POST" });
    const result = await response.json();
    if (!response.ok || !result.url) throw new Error(result.error || "Checkout could not be opened.");
    window.location.assign(result.url);
  } catch (error) {
    console.error(error);
    showStorageNotice("Checkout isn't configured yet. Add your Stripe environment variables and redeploy.");
    updateUnlimitedUi();
  } finally {
    button.disabled = false;
  }
}

async function verifyUnlimitedCheckout() {
  const params = new URLSearchParams(window.location.search);
  const sessionId = params.get("session_id");
  if (params.get("edition") !== "success" || !sessionId) return;

  try {
    const response = await fetch(`/api/edition-status?session_id=${encodeURIComponent(sessionId)}`);
    const result = await response.json();
    if (!response.ok || !result.paid) throw new Error(result.error || "Payment could not be verified.");
    localStorage.setItem(unlimitedKey, "true");
    unlimited = true;
    completed.clear();
    score = 0;
    document.querySelector("#score").textContent = "0";
    updateUnlimitedUi();
    renderBoard();
    showStorageNotice("Unlimited Edition unlocked.");
  } catch (error) {
    console.error(error);
    showStorageNotice("We couldn't verify the payment. Please contact support with your receipt.");
  } finally {
    params.delete("edition");
    params.delete("session_id");
    const cleanUrl = `${window.location.pathname}${params.toString() ? `?${params}` : ""}${window.location.hash}`;
    window.history.replaceState({}, "", cleanUrl);
  }
}

function startUnlimitedBoard() {
  if (!unlimited) return;
  boardRun += 1;
  randomSeed = hashString(`${today}:${boardRun}:${Date.now()}`);
  random = makeRandom(randomSeed);
  completed.clear();
  score = 0;
  document.querySelector("#score").textContent = "0";
  createBoard();
  renderBoard();
  updateProgress();
  window.scrollTo({ top: document.querySelector(".board-section").offsetTop - 20, behavior: "smooth" });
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
    if (unlimited) {
      localStorage.setItem(unlimitedScoreKey, JSON.stringify({ score }));
    } else {
      localStorage.setItem(stateKey, JSON.stringify({ score, completed: [...completed] }));
    }
  } catch (error) {
    console.error("Could not save today's game.", error);
    showStorageNotice();
  }
}

function showStorageNotice(message) {
  storageNotice.textContent = message || "Your browser couldn't save progress. Your game will reset if you close this page.";
  storageNotice.hidden = false;
}

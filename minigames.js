const modeButtons = [...document.querySelectorAll(".mode-button")];
const dailyIntro = document.querySelector("#daily-intro");
const dailyBoardSection = document.querySelector("#daily-board-section");
const minigamesView = document.querySelector("#minigames-view");
const minigameLibrary = document.querySelector("#minigame-library");
const memoryGame = document.querySelector("#memory-game");
const blackjackGame = document.querySelector("#blackjack-game");
const pokerGame = document.querySelector("#poker-game");
const fighterGame = document.querySelector("#fighter-game");
const solitaireGame = document.querySelector("#solitaire-game");
const gamePanels = [memoryGame, blackjackGame, pokerGame, fighterGame, solitaireGame];
const memoryBoard = document.querySelector("#memory-board");
const memoryMoves = document.querySelector("#memory-moves");
const memoryPairs = document.querySelector("#memory-pairs");
const memoryStatus = document.querySelector("#memory-status");
const memoryHeading = document.querySelector("#minigames-heading");
const blackjackStatus = document.querySelector("#blackjack-status");
const blackjackPlayerCards = document.querySelector("#blackjack-player-cards");
const blackjackDealerCards = document.querySelector("#blackjack-dealer-cards");
const blackjackPlayerScore = document.querySelector("#blackjack-player-score");
const blackjackDealerScore = document.querySelector("#blackjack-dealer-score");
const blackjackHitButton = document.querySelector("#blackjack-hit");
const blackjackStandButton = document.querySelector("#blackjack-stand");
const pokerStatus = document.querySelector("#poker-status");
const pokerSeats = document.querySelector("#poker-seats");
const pokerCommunity = document.querySelector("#poker-community-cards");
const pokerPot = document.querySelector("#poker-pot");
const pokerStageLabel = document.querySelector("#poker-stage");
const pokerActions = document.querySelector("#poker-actions");
const pokerFoldButton = document.querySelector("#poker-fold");
const pokerCallButton = document.querySelector("#poker-call");
const pokerRaiseButton = document.querySelector("#poker-raise");
const pokerNextHandButton = document.querySelector("#poker-next-hand");
const fighterCanvas = document.querySelector("#fighter-canvas");
const fighterStatus = document.querySelector("#fighter-status");
const fighterRound = document.querySelector("#fighter-round");
const fighterPlayerHealth = document.querySelector("#fighter-player-health");
const fighterOpponentHealth = document.querySelector("#fighter-opponent-health");
const fighterPlayerName = document.querySelector("#fighter-player-name");
const fighterPlayerRole = document.querySelector("#fighter-player-role");
const fighterOpponentName = document.querySelector("#fighter-opponent-name");
const fighterOpponentRole = document.querySelector("#fighter-opponent-role");
const fighterSpecialButton = document.querySelector("#fighter-special-button");
const fighterControls = [...document.querySelectorAll(".fighter-control")];
const fighterRosterButtons = [...document.querySelectorAll(".fighter-roster-button")];
const solitaireStatus = document.querySelector("#solitaire-status");
const solitaireStockButton = document.querySelector("#solitaire-stock");
const solitaireWaste = document.querySelector("#solitaire-waste");
const solitaireFoundations = document.querySelector("#solitaire-foundations");
const solitaireTableau = document.querySelector("#solitaire-tableau");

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
let returnFocusSelector = "#memory-start-button";
let blackjackDeck = [];
let blackjackPlayer = [];
let blackjackDealer = [];
let blackjackFinished = true;
let pokerDeck = [];
let pokerPlayers = [];
let pokerCommunityCards = [];
let pokerStage = "idle";
let pokerButtonIndex = 0;
let pokerSmallBlindIndex = -1;
let pokerBigBlindIndex = -1;
let pokerCurrentActor = -1;
let pokerCurrentBet = 0;
let pokerMinRaise = 50;
let pokerActed = new Set();
let pokerHandNumber = 0;
let pokerSettledPot = 0;
let pokerBotTimer = null;
let pokerStarted = false;
let pokerRevealHands = false;
let fighterState = null;
let fighterContext = null;
let fighterPixelCanvas = null;
let fighterPixelContext = null;
let fighterFrame = null;
let selectedFighterId = "rivet";
const fighterHeldActions = new Set();
let solitaireState = null;
let solitaireSelection = null;
const pokerBotNames = ["Dusty", "Calamity", "Doc Holliday", "Sundance", "Belle", "Cactus Jack", "Red River", "Rattlesnake"];
const fighterRoster = [
  {
    id: "rivet",
    name: "Rivet",
    role: "Rescue tech",
    headgear: "helmet",
    speed: 240,
    lightDamage: 10,
    heavyDamage: 19,
    lightRange: 98,
    heavyRange: 132,
    specialName: "Quake Drive",
    specialType: "shockwave",
    specialDamage: 24,
    specialRange: 176,
    specialCooldown: 5000,
    colors: { primary: "#203d59", secondary: "#e4773e", accent: "#ffd166", skin: "#bd896c" }
  },
  {
    id: "switchback",
    name: "Switchback",
    role: "Kinetic runner",
    headgear: "goggles",
    speed: 282,
    lightDamage: 8,
    heavyDamage: 16,
    lightRange: 108,
    heavyRange: 142,
    specialName: "Slipstream",
    specialType: "dash",
    specialDamage: 20,
    specialRange: 255,
    specialCooldown: 4100,
    colors: { primary: "#173d4d", secondary: "#13a89e", accent: "#9fffe0", skin: "#c58d70" }
  },
  {
    id: "glassline",
    name: "Glassline",
    role: "Field engineer",
    headgear: "visor",
    speed: 252,
    lightDamage: 9,
    heavyDamage: 21,
    lightRange: 94,
    heavyRange: 126,
    specialName: "Prism Lance",
    specialType: "projectile",
    specialDamage: 17,
    specialRange: 520,
    specialCooldown: 4600,
    colors: { primary: "#2b315d", secondary: "#8064d8", accent: "#72e0ff", skin: "#c28d73" }
  },
  {
    id: "morrow",
    name: "Morrow",
    role: "Street medic",
    headgear: "hood",
    speed: 260,
    lightDamage: 11,
    heavyDamage: 17,
    lightRange: 102,
    heavyRange: 128,
    specialName: "Second Wind",
    specialType: "pulse",
    specialDamage: 12,
    specialRange: 190,
    specialCooldown: 5200,
    specialHeal: 18,
    colors: { primary: "#512d49", secondary: "#d84e68", accent: "#ffc46b", skin: "#a97861" }
  }
];

const playingCardSuits = [
  { name: "spades", symbol: "♠", color: "black" },
  { name: "hearts", symbol: "♥", color: "red" },
  { name: "diamonds", symbol: "♦", color: "red" },
  { name: "clubs", symbol: "♣", color: "black" }
];

for (const button of modeButtons) {
  button.addEventListener("click", () => showView(button.dataset.view));
}

document.querySelector("#memory-start-button").addEventListener("click", startMemoryGame);
document.querySelector("#memory-restart-button").addEventListener("click", startMemoryGame);
document.querySelector("#memory-exit-button").addEventListener("click", returnToLibrary);
document.querySelector("#blackjack-start-button").addEventListener("click", startBlackjackRound);
document.querySelector("#blackjack-new-round").addEventListener("click", startBlackjackRound);
document.querySelector("#blackjack-hit").addEventListener("click", hitBlackjack);
document.querySelector("#blackjack-stand").addEventListener("click", standBlackjack);
document.querySelector("#blackjack-exit-button").addEventListener("click", returnToLibrary);
document.querySelector("#poker-start-button").addEventListener("click", startPokerTable);
document.querySelector("#poker-next-hand").addEventListener("click", dealNextPokerHand);
document.querySelector("#poker-fold").addEventListener("click", () => makePlayerPokerAction("fold"));
document.querySelector("#poker-call").addEventListener("click", () => makePlayerPokerAction("call"));
document.querySelector("#poker-raise").addEventListener("click", () => makePlayerPokerAction("raise"));
document.querySelector("#poker-exit-button").addEventListener("click", returnToLibrary);
document.querySelector("#fighter-start-button").addEventListener("click", startFighterGame);
document.querySelector("#fighter-restart-button").addEventListener("click", restartFighterRound);
document.querySelector("#fighter-exit-button").addEventListener("click", returnToLibrary);
for (const button of fighterRosterButtons) {
  button.addEventListener("click", () => chooseFighter(button.dataset.fighterId));
}
document.querySelector("#solitaire-start-button").addEventListener("click", startSolitaireGame);
document.querySelector("#solitaire-new-game").addEventListener("click", startSolitaireGame);
document.querySelector("#solitaire-exit-button").addEventListener("click", returnToLibrary);
document.querySelector("#solitaire-stock").addEventListener("click", drawSolitaireStock);

for (const button of fighterControls) {
  const action = button.dataset.fighterAction;
  if (["left", "right", "block"].includes(action)) {
    button.addEventListener("pointerdown", (event) => {
      event.preventDefault();
      fighterHeldActions.add(action);
      if (button.setPointerCapture) button.setPointerCapture(event.pointerId);
    });
    for (const eventName of ["pointerup", "pointercancel", "lostpointercapture"]) {
      button.addEventListener(eventName, () => fighterHeldActions.delete(action));
    }
  } else {
    button.addEventListener("click", () => performFighterAction(action));
  }
}

document.addEventListener("keydown", handleFighterKeyDown);
document.addEventListener("keyup", handleFighterKeyUp);
window.addEventListener("blur", () => fighterHeldActions.clear());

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
  showGame(memoryGame, "#memory-title", "#memory-start-button");
  updateMemoryStats();
  renderMemoryBoard(0);
}

function showGame(panel, focusSelector, returnSelector) {
  minigameLibrary.hidden = true;
  for (const gamePanel of gamePanels) gamePanel.hidden = gamePanel !== panel;
  returnFocusSelector = returnSelector;
  document.querySelector(focusSelector).focus();
}

function returnToLibrary(restoreFocus = true) {
  clearRevealTimer();
  clearPokerBotTimer();
  clearFighterGame();
  cards = [];
  firstCard = null;
  moves = 0;
  matchedPairs = 0;
  boardLocked = false;
  blackjackFinished = true;
  pokerStarted = false;
  pokerCurrentActor = -1;
  solitaireSelection = null;
  for (const panel of gamePanels) panel.hidden = true;
  minigameLibrary.hidden = false;
  if (restoreFocus) document.querySelector(returnFocusSelector).focus();
}

function clearRevealTimer() {
  if (revealTimer !== null) {
    window.clearTimeout(revealTimer);
    revealTimer = null;
  }
}

function clearFighterGame() {
  if (fighterFrame !== null) window.cancelAnimationFrame(fighterFrame);
  fighterFrame = null;
  fighterContext = null;
  fighterPixelCanvas = null;
  fighterPixelContext = null;
  fighterState = null;
  fighterHeldActions.clear();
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

function createShuffledDeck() {
  const deck = playingCardSuits.flatMap((suit) =>
    Array.from({ length: 13 }, (_, index) => ({
      rank: index + 1,
      suit,
      faceUp: false
    }))
  );
  return shuffle(deck);
}

function cardRankName(rank) {
  if (rank === 1) return "Ace";
  if (rank === 11) return "Jack";
  if (rank === 12) return "Queen";
  if (rank === 13) return "King";
  return String(rank);
}

function cardName(card) {
  return `${cardRankName(card.rank)} of ${card.suit.name}`;
}

function createPlayingCardElement(card, {
  hidden = false,
  selected = false,
  disabled = false,
  interactive = false,
  extraClass = "",
  label = null,
  id = null,
  onClick = null
} = {}) {
  const element = document.createElement(interactive ? "button" : "div");
  element.className = `playing-card${card.suit.color === "red" ? " red" : ""}${hidden ? " face-down" : ""}${selected ? " selected" : ""}${extraClass ? ` ${extraClass}` : ""}`;
  if (interactive) element.type = "button";
  if (id) element.id = id;
  element.textContent = hidden ? "◆" : `${cardRankName(card.rank)}${card.suit.symbol}`;
  element.setAttribute("aria-label", label || (hidden ? "Face-down card" : cardName(card)));
  if (interactive) {
    element.disabled = disabled;
    element.setAttribute("aria-pressed", String(selected));
    if (onClick) element.addEventListener("click", onClick);
  } else {
    element.setAttribute("role", "img");
  }
  return element;
}

function startBlackjackRound() {
  blackjackDeck = createShuffledDeck();
  blackjackPlayer = [blackjackDeck.pop(), blackjackDeck.pop()];
  blackjackDealer = [blackjackDeck.pop(), blackjackDeck.pop()];
  blackjackFinished = false;

  const playerScore = blackjackValue(blackjackPlayer);
  const dealerScore = blackjackValue(blackjackDealer);
  if (playerScore === 21 || dealerScore === 21) {
    blackjackFinished = true;
    if (playerScore === 21 && dealerScore === 21) {
      blackjackStatus.textContent = "Both hands have blackjack. It's a push.";
    } else if (playerScore === 21) {
      blackjackStatus.textContent = "Blackjack! You win this hand.";
    } else {
      blackjackStatus.textContent = "The dealer has blackjack.";
    }
  } else {
    blackjackStatus.textContent = "Hit to take a card, or stand and let the dealer play.";
  }

  renderBlackjack();
  showGame(blackjackGame, "#blackjack-title", "#blackjack-start-button");
}

function hitBlackjack() {
  if (blackjackFinished) return;
  blackjackPlayer.push(blackjackDeck.pop());
  const score = blackjackValue(blackjackPlayer);
  if (score > 21) {
    blackjackFinished = true;
    blackjackStatus.textContent = `You went over 21 with ${score}. Dealer wins.`;
  } else if (score === 21) {
    standBlackjack();
    return;
  } else {
    blackjackStatus.textContent = `You have ${score}. Hit or stand?`;
  }
  renderBlackjack();
}

function standBlackjack() {
  if (blackjackFinished) return;
  while (blackjackValue(blackjackDealer) < 17 && blackjackDeck.length) {
    blackjackDealer.push(blackjackDeck.pop());
  }

  blackjackFinished = true;
  const playerScore = blackjackValue(blackjackPlayer);
  const dealerScore = blackjackValue(blackjackDealer);
  if (dealerScore > 21 || playerScore > dealerScore) {
    blackjackStatus.textContent = `You win, ${playerScore} to ${dealerScore}!`;
  } else if (playerScore === dealerScore) {
    blackjackStatus.textContent = `It's a push at ${playerScore}.`;
  } else {
    blackjackStatus.textContent = `Dealer wins, ${dealerScore} to ${playerScore}.`;
  }
  renderBlackjack();
}

function blackjackValue(hand) {
  let total = 0;
  let aces = 0;
  for (const card of hand) {
    if (card.rank === 1) {
      total += 11;
      aces += 1;
    } else {
      total += Math.min(card.rank, 10);
    }
  }
  while (total > 21 && aces) {
    total -= 10;
    aces -= 1;
  }
  return total;
}

function renderBlackjack() {
  const dealerFragment = document.createDocumentFragment();
  blackjackDealer.forEach((card, index) => {
    dealerFragment.append(createPlayingCardElement(card, { hidden: index === 1 && !blackjackFinished }));
  });
  blackjackDealerCards.replaceChildren(dealerFragment);

  const playerFragment = document.createDocumentFragment();
  for (const card of blackjackPlayer) playerFragment.append(createPlayingCardElement(card));
  blackjackPlayerCards.replaceChildren(playerFragment);

  blackjackPlayerScore.textContent = String(blackjackValue(blackjackPlayer));
  blackjackDealerScore.textContent = blackjackFinished
    ? String(blackjackValue(blackjackDealer))
    : `${blackjackValue([blackjackDealer[0]])} + ?`;
  blackjackHitButton.disabled = blackjackFinished;
  blackjackStandButton.disabled = blackjackFinished;
}

function startPokerTable() {
  clearPokerBotTimer();
  pokerPlayers = [
    { id: 0, name: "You", isHuman: true, stack: 5000 },
    ...pokerBotNames.map((name, index) => ({ id: index + 1, name, isHuman: false, stack: 5000 }))
  ];
  pokerHandNumber = 0;
  pokerSettledPot = 0;
  pokerButtonIndex = 0;
  pokerStarted = true;
  showGame(pokerGame, "#poker-title", "#poker-start-button");
  beginPokerHand(false);
}

function dealNextPokerHand() {
  if (pokerPlayers[0]?.stack <= 0 || pokerPlayers.filter((player) => player.stack > 0).length < 2) {
    startPokerTable();
    return;
  }
  beginPokerHand(true);
}

function beginPokerHand(rotateButton) {
  clearPokerBotTimer();
  if (rotateButton) {
    const nextButton = nextActivePokerSeat(pokerButtonIndex);
    if (nextButton !== null) pokerButtonIndex = nextButton;
  }
  pokerHandNumber += 1;
  pokerDeck = createShuffledDeck();
  pokerCommunityCards = [];
  pokerCurrentActor = -1;
  pokerCurrentBet = 0;
  pokerSettledPot = 0;
  pokerMinRaise = 50;
  pokerActed = new Set();
  pokerRevealHands = false;
  pokerStage = "preflop";

  for (const player of pokerPlayers) {
    player.holeCards = [];
    player.streetBet = 0;
    player.committed = 0;
    player.folded = player.stack === 0;
    player.allIn = false;
    player.lastAction = player.folded ? "Busted" : "";
    player.handRank = null;
  }

  const activePlayers = pokerPlayers.filter((player) => !player.folded);
  if (activePlayers.length < 2) {
    startPokerTable();
    return;
  }

  for (let round = 0; round < 2; round++) {
    for (let offset = 1; offset <= pokerPlayers.length; offset++) {
      const player = pokerPlayers[(pokerButtonIndex + offset) % pokerPlayers.length];
      if (!player.folded) player.holeCards.push(pokerDeck.pop());
    }
  }

  let firstPreflopActor;
  if (activePlayers.length === 2) {
    pokerSmallBlindIndex = pokerButtonIndex;
    pokerBigBlindIndex = nextActivePokerSeat(pokerButtonIndex);
    firstPreflopActor = pokerButtonIndex;
  } else {
    pokerSmallBlindIndex = nextActivePokerSeat(pokerButtonIndex);
    pokerBigBlindIndex = nextActivePokerSeat(pokerSmallBlindIndex);
    firstPreflopActor = nextActivePokerSeat(pokerBigBlindIndex);
  }
  postPokerBlind(pokerSmallBlindIndex, 25);
  postPokerBlind(pokerBigBlindIndex, 50);
  pokerCurrentBet = Math.max(...pokerPlayers.map((player) => player.streetBet));
  pokerActions.hidden = false;
  pokerNextHandButton.hidden = true;
  pokerStatus.textContent = `Hand ${pokerHandNumber}: blinds are posted.`;
  startPokerAction(firstPreflopActor);
}

function nextActivePokerSeat(afterIndex) {
  return nextPokerSeat(afterIndex, (player) => player.stack > 0);
}

function nextPokerSeat(afterIndex, predicate) {
  for (let offset = 1; offset <= pokerPlayers.length; offset++) {
    const index = (afterIndex + offset + pokerPlayers.length) % pokerPlayers.length;
    if (predicate(pokerPlayers[index])) return index;
  }
  return null;
}

function postPokerBlind(index, amount) {
  const player = pokerPlayers[index];
  const paid = payPokerChips(player, amount);
  player.lastAction = `Posts ${formatPokerChips(paid)}`;
}

function payPokerChips(player, amount) {
  const paid = Math.min(player.stack, amount);
  player.stack -= paid;
  player.streetBet += paid;
  player.committed += paid;
  player.allIn = player.stack === 0;
  return paid;
}

function startPokerAction(firstIndex) {
  const actionablePlayers = pokerPlayers.filter((player) => !player.folded && !player.allIn);
  if (actionablePlayers.length <= 1) {
    runOutPokerBoard();
    return;
  }
  const afterIndex = (firstIndex - 1 + pokerPlayers.length) % pokerPlayers.length;
  pokerCurrentActor = nextPokerSeat(afterIndex, (player) => !player.folded && !player.allIn);
  if (pokerCurrentActor === null) {
    runOutPokerBoard();
    return;
  }
  pokerStatus.textContent = pokerCurrentActor === 0
    ? pokerPromptForPlayer()
    : `${pokerPlayers[pokerCurrentActor].name} is thinking...`;
  renderPokerTable();
  if (pokerCurrentActor !== 0) schedulePokerBotAction();
}

function pokerPromptForPlayer() {
  const callAmount = Math.max(0, pokerCurrentBet - pokerPlayers[0].streetBet);
  return callAmount
    ? `Your turn. Call ${formatPokerChips(Math.min(callAmount, pokerPlayers[0].stack))}, raise, or fold.`
    : "Your turn. Check or raise.";
}

function makePlayerPokerAction(action) {
  if (pokerStage === "settled" || pokerCurrentActor !== 0) return;
  applyPokerAction(0, action);
  continuePokerHand();
}

function applyPokerAction(index, action) {
  const player = pokerPlayers[index];
  if (action === "fold") {
    player.folded = true;
    player.lastAction = "Folds";
    pokerActed.add(index);
    return;
  }

  if (action === "call") {
    const owed = Math.max(0, pokerCurrentBet - player.streetBet);
    const paid = payPokerChips(player, owed);
    player.lastAction = paid
      ? player.allIn ? `Calls all-in ${formatPokerChips(paid)}` : `Calls ${formatPokerChips(paid)}`
      : "Checks";
    pokerActed.add(index);
    return;
  }

  if (action === "raise") {
    const raiseTo = pokerCurrentBet + pokerMinRaise;
    const amountToPay = raiseTo - player.streetBet;
    if (amountToPay > player.stack) return;
    const raiseSize = raiseTo - pokerCurrentBet;
    payPokerChips(player, amountToPay);
    pokerCurrentBet = raiseTo;
    pokerMinRaise = raiseSize;
    player.lastAction = `Raises to ${formatPokerChips(raiseTo)}`;
    pokerActed = new Set([index]);
  }
}

function continuePokerHand() {
  const contenders = pokerPlayers.filter((player) => !player.folded && player.holeCards.length);
  if (contenders.length === 1) {
    awardPokerPotToLastPlayer(contenders[0]);
    return;
  }
  if (isPokerBettingRoundComplete()) {
    advancePokerStreet();
    return;
  }

  const nextActor = nextPokerSeat(pokerCurrentActor, (player) => !player.folded && !player.allIn);
  if (nextActor === null) {
    advancePokerStreet();
    return;
  }
  pokerCurrentActor = nextActor;
  pokerStatus.textContent = pokerCurrentActor === 0
    ? pokerPromptForPlayer()
    : `${pokerPlayers[pokerCurrentActor].name} is thinking...`;
  renderPokerTable();
  if (pokerCurrentActor !== 0) schedulePokerBotAction();
}

function isPokerBettingRoundComplete() {
  const actionablePlayers = pokerPlayers.filter((player) => !player.folded && !player.allIn);
  return actionablePlayers.length <= 1
    || actionablePlayers.every((player) => pokerActed.has(player.id) && player.streetBet === pokerCurrentBet);
}

function advancePokerStreet() {
  const contenders = pokerPlayers.filter((player) => !player.folded && player.holeCards.length);
  if (contenders.length === 1) {
    awardPokerPotToLastPlayer(contenders[0]);
    return;
  }
  if (pokerStage === "river") {
    settlePokerShowdown();
    return;
  }

  revealPokerStreet();
  for (const player of pokerPlayers) player.streetBet = 0;
  pokerCurrentBet = 0;
  pokerMinRaise = 50;
  pokerActed = new Set();
  const actionablePlayers = pokerPlayers.filter((player) => !player.folded && !player.allIn);
  if (actionablePlayers.length <= 1) {
    runOutPokerBoard();
    return;
  }
  const firstPostflopActor = nextActivePokerSeat(pokerButtonIndex);
  startPokerAction(firstPostflopActor);
}

function revealPokerStreet() {
  pokerDeck.pop();
  if (pokerStage === "preflop") {
    pokerCommunityCards.push(pokerDeck.pop(), pokerDeck.pop(), pokerDeck.pop());
    pokerStage = "flop";
  } else if (pokerStage === "flop") {
    pokerCommunityCards.push(pokerDeck.pop());
    pokerStage = "turn";
  } else if (pokerStage === "turn") {
    pokerCommunityCards.push(pokerDeck.pop());
    pokerStage = "river";
  }
}

function runOutPokerBoard() {
  while (pokerStage !== "river") revealPokerStreet();
  settlePokerShowdown();
}

function schedulePokerBotAction() {
  clearPokerBotTimer();
  pokerBotTimer = window.setTimeout(() => {
    pokerBotTimer = null;
    if (pokerStage === "settled" || pokerCurrentActor < 0) return;
    const actor = pokerPlayers[pokerCurrentActor];
    if (!actor || actor.isHuman || actor.folded || actor.allIn) return;
    const action = choosePokerBotAction(actor);
    applyPokerAction(actor.id, action);
    continuePokerHand();
  }, 1000 + Math.floor(Math.random() * 3001));
}

function clearPokerBotTimer() {
  if (pokerBotTimer !== null) {
    window.clearTimeout(pokerBotTimer);
    pokerBotTimer = null;
  }
}

function choosePokerBotAction(player) {
  const strength = pokerHandStrength(player);
  const callAmount = Math.max(0, pokerCurrentBet - player.streetBet);
  const canRaise = player.stack >= callAmount + pokerMinRaise;
  if (callAmount && (strength < 0.22 || (callAmount > 5 * 50 && strength < 0.48)) && Math.random() < 0.78) {
    return "fold";
  }
  if (canRaise && strength > 0.72 && Math.random() < 0.3) return "raise";
  return "call";
}

function pokerHandStrength(player) {
  if (pokerCommunityCards.length) {
    const hand = evaluateBestPokerHand([...player.holeCards, ...pokerCommunityCards]);
    return [0.27, 0.47, 0.62, 0.75, 0.86, 0.91, 0.96, 0.985, 1][hand.category];
  }

  const ranks = player.holeCards.map(pokerCardValue).sort((a, b) => b - a);
  const pair = ranks[0] === ranks[1];
  if (pair) return 0.52 + ranks[0] / 55;
  const suited = player.holeCards[0].suit.name === player.holeCards[1].suit.name;
  const highCardBonus = ranks[0] === 14 ? 0.2 : ranks[0] >= 12 ? 0.12 : ranks[0] >= 10 ? 0.06 : 0;
  return Math.min(0.7, 0.12 + highCardBonus + ranks[1] / 80 + (suited ? 0.06 : 0));
}

function formatPokerChips(amount) {
  return `$${amount.toLocaleString("en-US")}`;
}

function renderPokerTable() {
  const seatFragment = document.createDocumentFragment();
  for (const player of pokerPlayers) {
    const seat = document.createElement("article");
    const winner = player.lastAction.startsWith("Wins");
    seat.className = `poker-seat${player.folded ? " folded" : ""}${pokerCurrentActor === player.id && pokerStage !== "settled" ? " acting" : ""}${winner ? " winner" : ""}`;
    seat.setAttribute("aria-label", `${player.name}, ${formatPokerChips(player.stack)} chips${player.folded ? ", folded" : ""}`);

    const heading = document.createElement("div");
    heading.className = "poker-seat-heading";
    const name = document.createElement("strong");
    name.textContent = player.name;
    const stack = document.createElement("span");
    stack.textContent = formatPokerChips(player.stack);
    heading.append(name, stack);
    seat.append(heading);

    const position = document.createElement("p");
    position.className = "poker-seat-position";
    position.textContent = player.id === pokerButtonIndex
      ? "DEALER"
      : player.id === pokerSmallBlindIndex
        ? "SMALL BLIND"
        : player.id === pokerBigBlindIndex
          ? "BIG BLIND"
          : player.allIn ? "ALL-IN" : "";
    seat.append(position);

    const holeCards = document.createElement("div");
    holeCards.className = "poker-hole-cards";
    const reveal = player.isHuman || (pokerRevealHands && !player.folded);
    for (const card of player.holeCards) {
      holeCards.append(createPlayingCardElement(card, {
        hidden: !reveal,
        extraClass: "poker-hole-card",
        label: reveal ? cardName(card) : "Hidden bot card"
      }));
    }
    seat.append(holeCards);

    const action = document.createElement("p");
    action.className = "poker-last-action";
    action.textContent = player.lastAction || (player.folded ? "Out of chips" : "In hand");
    seat.append(action);
    seatFragment.append(seat);
  }
  pokerSeats.replaceChildren(seatFragment);

  const communityFragment = document.createDocumentFragment();
  for (let index = 0; index < 5; index++) {
    const card = pokerCommunityCards[index];
    if (card) {
      communityFragment.append(createPlayingCardElement(card, { extraClass: "community-card" }));
    } else {
      const placeholder = document.createElement("div");
      placeholder.className = "playing-card community-card board-placeholder";
      placeholder.textContent = "·";
      placeholder.setAttribute("aria-label", "Community card not dealt");
      communityFragment.append(placeholder);
    }
  }
  pokerCommunity.replaceChildren(communityFragment);
  const visiblePot = pokerStage === "settled"
    ? pokerSettledPot
    : pokerPlayers.reduce((total, player) => total + player.committed, 0);
  pokerPot.textContent = formatPokerChips(visiblePot);
  pokerStageLabel.textContent = pokerStage === "settled"
    ? "HAND COMPLETE"
    : `${pokerStage.toUpperCase()} · ${pokerCommunityCards.length}/5 COMMUNITY CARDS`;

  const player = pokerPlayers[0];
  const playerTurn = pokerStarted && pokerStage !== "settled" && pokerCurrentActor === 0;
  const callAmount = Math.max(0, pokerCurrentBet - (player?.streetBet || 0));
  pokerActions.hidden = !pokerStarted;
  pokerFoldButton.disabled = !playerTurn;
  pokerCallButton.disabled = !playerTurn;
  pokerCallButton.textContent = callAmount
    ? `CALL ${formatPokerChips(Math.min(callAmount, player.stack))}`
    : "CHECK";
  pokerRaiseButton.disabled = !playerTurn || player.stack < callAmount + pokerMinRaise;
  pokerRaiseButton.textContent = `RAISE TO ${formatPokerChips(pokerCurrentBet + pokerMinRaise)}`;
  pokerNextHandButton.hidden = pokerStage !== "settled";
  if (pokerStage === "settled") {
    pokerNextHandButton.textContent = player.stack > 0 ? "DEAL NEXT HAND" : "NEW TABLE · $5,000";
  }
}

function awardPokerPotToLastPlayer(winner) {
  const pot = pokerPlayers.reduce((total, player) => total + player.committed, 0);
  pokerSettledPot = pot;
  winner.stack += pot;
  for (const player of pokerPlayers) {
    player.committed = 0;
    player.streetBet = 0;
  }
  winner.lastAction = `Wins ${formatPokerChips(pot)}`;
  pokerStage = "settled";
  pokerCurrentActor = -1;
  pokerStatus.textContent = `${winner.name} wins ${formatPokerChips(pot)}. Everyone else folded.`;
  renderPokerTable();
}

function settlePokerShowdown() {
  pokerStage = "showdown";
  pokerRevealHands = true;
  const contenders = pokerPlayers.filter((player) => !player.folded && player.holeCards.length);
  for (const player of contenders) {
    player.handRank = evaluateBestPokerHand([...player.holeCards, ...pokerCommunityCards]);
  }
  const levels = [...new Set(pokerPlayers.map((player) => player.committed).filter((amount) => amount > 0))]
    .sort((a, b) => a - b);
  pokerSettledPot = pokerPlayers.reduce((total, player) => total + player.committed, 0);
  let previousLevel = 0;
  let pendingPot = 0;
  let lastPotWinners = [];
  const winners = new Map();
  for (const level of levels) {
    const contributors = pokerPlayers.filter((player) => player.committed >= level);
    const pot = (level - previousLevel) * contributors.length;
    const eligible = contributors.filter((player) => !player.folded);
    previousLevel = level;
    if (!eligible.length) {
      pendingPot += pot;
      continue;
    }
    let winningHand = eligible[0].handRank;
    for (const player of eligible.slice(1)) {
      if (comparePokerHands(player.handRank, winningHand) > 0) winningHand = player.handRank;
    }
    const potWinners = eligible.filter((player) => comparePokerHands(player.handRank, winningHand) === 0);
    awardPokerChips(potWinners, pot + pendingPot);
    pendingPot = 0;
    lastPotWinners = potWinners;
    for (const player of potWinners) winners.set(player.id, player);
  }

  if (pendingPot && lastPotWinners.length) awardPokerChips(lastPotWinners, pendingPot);
  for (const player of winners.values()) {
    player.lastAction = `Wins with ${player.handRank.name}`;
  }
  for (const player of pokerPlayers) {
    player.committed = 0;
    player.streetBet = 0;
  }
  pokerStage = "settled";
  pokerCurrentActor = -1;
  pokerStatus.textContent = winners.size
    ? `Showdown: ${[...winners.values()].map((player) => player.name).join(" and ")} win with ${[...winners.values()][0].handRank.name}.`
    : "The pot is returned to the table.";
  renderPokerTable();
}

function awardPokerChips(winners, amount) {
  const each = Math.floor(amount / winners.length);
  let remainder = amount % winners.length;
  const orderedWinners = winners.slice().sort((first, second) =>
    ((first.id - pokerButtonIndex + pokerPlayers.length) % pokerPlayers.length)
      - ((second.id - pokerButtonIndex + pokerPlayers.length) % pokerPlayers.length)
  );
  for (const player of orderedWinners) {
    player.stack += each + (remainder > 0 ? 1 : 0);
    if (remainder > 0) remainder -= 1;
  }
}

function evaluateBestPokerHand(cardsInHand) {
  if (cardsInHand.length <= 5) return evaluatePokerHand(cardsInHand);
  let best = null;
  for (let first = 0; first < cardsInHand.length - 4; first++) {
    for (let second = first + 1; second < cardsInHand.length - 3; second++) {
      for (let third = second + 1; third < cardsInHand.length - 2; third++) {
        for (let fourth = third + 1; fourth < cardsInHand.length - 1; fourth++) {
          for (let fifth = fourth + 1; fifth < cardsInHand.length; fifth++) {
            const hand = evaluatePokerHand([
              cardsInHand[first], cardsInHand[second], cardsInHand[third], cardsInHand[fourth], cardsInHand[fifth]
            ]);
            if (!best || comparePokerHands(hand, best) > 0) best = hand;
          }
        }
      }
    }
  }
  return best;
}

function evaluatePokerHand(hand) {
  const ranks = hand.map(pokerCardValue).sort((a, b) => b - a);
  const groups = new Map();
  for (const card of hand) {
    const rank = pokerCardValue(card);
    groups.set(rank, [...(groups.get(rank) || []), card]);
  }
  const groupedRanks = [...groups.entries()]
    .map(([rank, cardsInGroup]) => ({ rank, count: cardsInGroup.length }))
    .sort((a, b) => b.count - a.count || b.rank - a.rank);
  const flush = hand.every((card) => card.suit.name === hand[0].suit.name);
  const straightHigh = pokerStraightHigh(ranks);
  const counts = groupedRanks.map((group) => group.count);

  if (flush && straightHigh) {
    return { category: 8, name: straightHigh === 14 ? "Royal Flush" : "Straight Flush", kickers: [straightHigh] };
  }
  if (counts[0] === 4) {
    return {
      category: 7,
      name: "Four of a Kind",
      kickers: [groupedRanks[0].rank, groupedRanks[1].rank]
    };
  }
  if (counts[0] === 3 && counts[1] === 2) {
    return { category: 6, name: "Full House", kickers: [groupedRanks[0].rank, groupedRanks[1].rank] };
  }
  if (flush) return { category: 5, name: "Flush", kickers: ranks };
  if (straightHigh) return { category: 4, name: "Straight", kickers: [straightHigh] };
  if (counts[0] === 3) {
    return {
      category: 3,
      name: "Three of a Kind",
      kickers: [groupedRanks[0].rank, ...groupedRanks.slice(1).map((group) => group.rank).sort((a, b) => b - a)]
    };
  }
  if (counts[0] === 2 && counts[1] === 2) {
    return {
      category: 2,
      name: "Two Pair",
      kickers: [groupedRanks[0].rank, groupedRanks[1].rank, groupedRanks[2].rank]
    };
  }
  if (counts[0] === 2) {
    return {
      category: 1,
      name: "One Pair",
      kickers: [groupedRanks[0].rank, ...groupedRanks.slice(1).map((group) => group.rank).sort((a, b) => b - a)]
    };
  }
  return { category: 0, name: "High Card", kickers: ranks };
}

function pokerStraightHigh(ranks) {
  const uniqueRanks = [...new Set(ranks)].sort((a, b) => a - b);
  if (uniqueRanks.length !== 5) return null;
  if (uniqueRanks.join(",") === "2,3,4,5,14") return 5;
  return uniqueRanks[4] - uniqueRanks[0] === 4 ? uniqueRanks[4] : null;
}

function pokerCardValue(card) {
  return card.rank === 1 ? 14 : card.rank;
}

function comparePokerHands(first, second) {
  if (first.category !== second.category) return first.category - second.category;
  for (let index = 0; index < Math.max(first.kickers.length, second.kickers.length); index++) {
    const difference = (first.kickers[index] || 0) - (second.kickers[index] || 0);
    if (difference) return difference;
  }
  return 0;
}

function chooseDealerDiscards(hand) {
  const result = evaluatePokerHand(hand);
  if (result.category >= 4) return new Set();

  const groups = new Map();
  hand.forEach((card, index) => {
    const rank = pokerCardValue(card);
    groups.set(rank, [...(groups.get(rank) || []), index]);
  });
  const groupedIndexes = [...groups.entries()]
    .map(([rank, indexes]) => ({ rank, indexes }))
    .sort((a, b) => b.indexes.length - a.indexes.length || b.rank - a.rank);
  let keepIndexes;
  if (result.category === 0) {
    keepIndexes = [...hand.keys()].sort((a, b) => pokerCardValue(hand[b]) - pokerCardValue(hand[a])).slice(0, 2);
  } else if (result.category === 2) {
    keepIndexes = groupedIndexes.slice(0, 2).flatMap((group) => group.indexes);
  } else {
    keepIndexes = groupedIndexes[0].indexes;
  }
  const keep = new Set(keepIndexes);
  return new Set(hand.map((_, index) => index).filter((index) => !keep.has(index)));
}

function startFighterGame() {
  clearFighterGame();
  showGame(fighterGame, "#fighter-title", "#fighter-start-button");
  fighterContext = fighterCanvas.getContext("2d");
  fighterPixelCanvas = document.createElement("canvas");
  fighterPixelCanvas.width = 960;
  fighterPixelCanvas.height = 400;
  fighterPixelContext = fighterPixelCanvas.getContext("2d");
  if (!fighterContext || !fighterPixelContext) {
    fighterContext = null;
    fighterPixelCanvas = null;
    fighterPixelContext = null;
    fighterStatus.textContent = "This browser can't draw the arena. Try opening the game in a modern browser.";
    return;
  }
  fighterPixelContext.scale(1, 1);
  fighterPixelContext.imageSmoothingEnabled = false;
  fighterContext.imageSmoothingEnabled = false;

  const now = performance.now();
  const playerConfig = getFighterConfig(selectedFighterId);
  const opponentConfig = getRandomRival(playerConfig.id);
  fighterState = {
    player: createArcadeFighter(playerConfig, 300, 1),
    opponent: createArcadeFighter(opponentConfig, 660, -1),
    timeLeft: 60,
    lastFrame: 0,
    lastShownSeconds: 60,
    aiActionAt: now + 850,
    opponentBlockUntil: 0,
    effects: [],
    hitStopUntil: 0,
    cameraShakeUntil: 0,
    introUntil: now + 1100,
    finished: false
  };
  updateFighterMatchup();
  fighterStatus.textContent = "Move with A/D. J quick strike · K power strike · I special · L guard · P new round.";
  updateFighterHud();
  fighterFrame = window.requestAnimationFrame(updateFighterFrame);
}

function restartFighterRound() {
  if (!fighterState || !fighterContext) {
    startFighterGame();
    return;
  }
  if (fighterFrame !== null) window.cancelAnimationFrame(fighterFrame);

  const now = performance.now();
  const playerId = fighterState.player.id;
  const opponentId = fighterState.opponent.id;
  selectedFighterId = playerId;
  fighterState.player = createArcadeFighter(getFighterConfig(playerId), 300, 1);
  fighterState.opponent = createArcadeFighter(getFighterConfig(opponentId), 660, -1);
  fighterState.timeLeft = 60;
  fighterState.lastFrame = now;
  fighterState.lastShownSeconds = 60;
  fighterState.aiActionAt = now + 850;
  fighterState.opponentBlockUntil = 0;
  fighterState.effects = [];
  fighterState.hitStopUntil = 0;
  fighterState.cameraShakeUntil = 0;
  fighterState.introUntil = now + 800;
  fighterState.finished = false;
  fighterHeldActions.clear();
  fighterRound.textContent = "60";
  updateFighterMatchup();
  updateFighterHud();
  fighterStatus.textContent = `New round: ${fighterState.player.name} vs ${fighterState.opponent.name}.`;
  renderFighterFrame(now);
  fighterFrame = window.requestAnimationFrame(updateFighterFrame);
}

function getFighterConfig(id) {
  const fighter = fighterRoster.find((entry) => entry.id === id);
  if (!fighter) throw new RangeError(`Unknown fighter: ${id}`);
  return fighter;
}

function getRandomRival(playerId) {
  const rivals = fighterRoster.filter((fighter) => fighter.id !== playerId);
  return rivals[Math.floor(Math.random() * rivals.length)];
}

function chooseFighter(id) {
  selectedFighterId = getFighterConfig(id).id;
  for (const button of fighterRosterButtons) {
    button.setAttribute("aria-pressed", String(button.dataset.fighterId === selectedFighterId));
  }
  if (!fighterState) return;

  if (fighterFrame !== null) window.cancelAnimationFrame(fighterFrame);
  const now = performance.now();
  const playerConfig = getFighterConfig(selectedFighterId);
  fighterState.player = createArcadeFighter(playerConfig, 300, 1);
  fighterState.opponent = createArcadeFighter(getRandomRival(playerConfig.id), 660, -1);
  fighterState.timeLeft = 60;
  fighterState.lastFrame = now;
  fighterState.lastShownSeconds = 60;
  fighterState.aiActionAt = now + 850;
  fighterState.opponentBlockUntil = 0;
  fighterState.effects = [];
  fighterState.hitStopUntil = 0;
  fighterState.cameraShakeUntil = 0;
  fighterState.introUntil = now + 800;
  fighterState.finished = false;
  fighterHeldActions.clear();
  updateFighterMatchup();
  updateFighterHud();
  fighterStatus.textContent = `${playerConfig.name} selected. New round!`;
  renderFighterFrame(now);
  fighterFrame = window.requestAnimationFrame(updateFighterFrame);
}

function createArcadeFighter(config, x, facing) {
  return {
    id: config.id,
    name: config.name,
    role: config.role,
    x,
    facing,
    colors: config.colors,
    headgear: config.headgear,
    speed: config.speed,
    lightDamage: config.lightDamage,
    heavyDamage: config.heavyDamage,
    lightRange: config.lightRange,
    heavyRange: config.heavyRange,
    specialName: config.specialName,
    specialType: config.specialType,
    specialDamage: config.specialDamage,
    specialRange: config.specialRange,
    specialCooldown: config.specialCooldown,
    specialHeal: config.specialHeal || 0,
    health: 100,
    jumpHeight: 0,
    jumpVelocity: 0,
    blocking: false,
    moving: false,
    attack: null,
    nextAttackAt: 0,
    specialCooldownUntil: 0,
    hitUntil: 0
  };
}

function updateFighterMatchup() {
  fighterPlayerName.textContent = fighterState.player.name.toUpperCase();
  fighterPlayerRole.textContent = fighterState.player.role.toUpperCase();
  fighterOpponentName.textContent = fighterState.opponent.name.toUpperCase();
  fighterOpponentRole.textContent = fighterState.opponent.role.toUpperCase();
  fighterCanvas.setAttribute(
    "aria-label",
    `${fighterState.player.name} faces ${fighterState.opponent.name} on a rain-swept city rooftop`
  );
  fighterSpecialButton.setAttribute("aria-label", `${fighterState.player.specialName}, special move on I key`);
  fighterSpecialButton.textContent = `${fighterState.player.specialName.toUpperCase()} · I`;
  for (const button of fighterRosterButtons) {
    button.setAttribute("aria-pressed", String(button.dataset.fighterId === fighterState.player.id));
  }
}

function handleFighterKeyDown(event) {
  if (!fighterState) return;
  if (event.key.toLowerCase() === "p") {
    event.preventDefault();
    if (!event.repeat) restartFighterRound();
    return;
  }
  if (fighterState.finished) return;
  const action = {
    arrowleft: "left",
    a: "left",
    arrowright: "right",
    d: "right",
    " ": "jump",
    w: "jump",
    j: "light",
    k: "heavy",
    i: "special",
    l: "block"
  }[event.key.toLowerCase()];
  if (!action) return;
  event.preventDefault();
  if (["left", "right", "block"].includes(action)) {
    fighterHeldActions.add(action);
  } else if (!event.repeat) {
    performFighterAction(action);
  }
}

function handleFighterKeyUp(event) {
  const action = {
    arrowleft: "left",
    a: "left",
    arrowright: "right",
    d: "right",
    l: "block"
  }[event.key.toLowerCase()];
  if (action) fighterHeldActions.delete(action);
}

function performFighterAction(action) {
  if (!fighterState || fighterState.finished) return;
  const player = fighterState.player;
  if (action === "jump") {
    if (player.jumpHeight === 0) player.jumpVelocity = 455;
  } else if (action === "light" || action === "heavy") {
    startFighterAttack(player, fighterState.opponent, action, performance.now());
  } else if (action === "special") {
    performFighterSpecial(player, fighterState.opponent, performance.now());
  }
}

function startFighterAttack(attacker, target, type, now) {
  if (attacker.attack || attacker.blocking || now < attacker.nextAttackAt) return;
  const heavy = type === "heavy";
  attacker.attack = { type, startedAt: now, hit: false };
  attacker.nextAttackAt = now + (heavy ? 850 : 430);
  attacker.blocking = false;
}

function performFighterSpecial(attacker, target, now) {
  if (attacker.attack || attacker.blocking || now < attacker.specialCooldownUntil) return false;
  attacker.specialCooldownUntil = now + attacker.specialCooldown;
  attacker.attack = { type: "special", startedAt: now, hit: false };
  attacker.blocking = false;

  if (attacker.specialType === "dash") {
    const fromX = attacker.x;
    const distance = Math.abs(target.x - attacker.x);
    const travel = Math.min(132, Math.max(0, distance - 68));
    attacker.x = Math.max(85, Math.min(875, attacker.x + attacker.facing * travel));
    fighterState.effects.push({
      type: "dash",
      x: fromX,
      endX: attacker.x,
      y: 242 - attacker.jumpHeight,
      color: attacker.colors.accent,
      startedAt: now,
      duration: 360,
      expiresAt: now + 360
    });
  } else if (attacker.specialType === "pulse") {
    attacker.health = Math.min(100, attacker.health + attacker.specialHeal);
    fighterState.effects.push({
      type: "pulse",
      x: attacker.x,
      y: 238 - attacker.jumpHeight,
      color: attacker.colors.accent,
      startedAt: now,
      duration: 480,
      expiresAt: now + 480
    });
  }
  fighterStatus.textContent = `${attacker.name}: ${attacker.specialName}!`;
  return true;
}

function updateFighterFrame(timestamp) {
  if (!fighterState || !fighterContext || !fighterPixelContext) {
    fighterFrame = null;
    return;
  }
  fighterFrame = null;
  const delta = fighterState.lastFrame
    ? timestamp < fighterState.hitStopUntil
      ? 0
      : Math.min((timestamp - fighterState.lastFrame) / 1000, 0.05)
    : 0;
  fighterState.lastFrame = timestamp;

  if (!fighterState.finished && timestamp >= fighterState.hitStopUntil) {
    updateFighterPlayer(delta);
    updateFighterOpponent(delta, timestamp);
    updateFighterAttacks(timestamp);
    fighterState.timeLeft = Math.max(0, fighterState.timeLeft - delta);
    if (fighterState.player.health <= 0 || fighterState.opponent.health <= 0 || fighterState.timeLeft <= 0) {
      finishFighterRound();
    }
    updateFighterHud();
  }

  fighterState.effects = fighterState.effects.filter((effect) => timestamp < effect.expiresAt);
  renderFighterFrame(timestamp);
  if (!fighterState.finished) fighterFrame = window.requestAnimationFrame(updateFighterFrame);
}

function renderFighterFrame(timestamp) {
  drawFighterArena(fighterPixelContext, fighterState, timestamp);
  fighterContext.imageSmoothingEnabled = false;
  fighterContext.clearRect(0, 0, fighterCanvas.width, fighterCanvas.height);
  fighterContext.drawImage(fighterPixelCanvas, 0, 0, fighterCanvas.width, fighterCanvas.height);
}

function updateFighterPlayer(delta) {
  const player = fighterState.player;
  const opponent = fighterState.opponent;
  const movement = Number(fighterHeldActions.has("right")) - Number(fighterHeldActions.has("left"));
  player.moving = movement !== 0;
  player.x = Math.max(90, Math.min(870, player.x + movement * player.speed * delta));
  player.facing = player.x < opponent.x ? 1 : -1;
  player.blocking = fighterHeldActions.has("block") && !player.attack;
  updateFighterJump(player, delta);
}

function updateFighterOpponent(delta, now) {
  const opponent = fighterState.opponent;
  const player = fighterState.player;
  const distance = Math.abs(player.x - opponent.x);
  opponent.facing = opponent.x < player.x ? 1 : -1;
  opponent.blocking = now < fighterState.opponentBlockUntil && !opponent.attack;
  opponent.moving = distance > 142 && !opponent.attack;
  updateFighterJump(opponent, delta);

  if (opponent.moving) {
    opponent.x += Math.sign(player.x - opponent.x) * opponent.speed * 0.4 * delta;
  } else if (now >= fighterState.aiActionAt && !opponent.attack) {
    if (player.attack && Math.random() < 0.42) {
      fighterState.opponentBlockUntil = now + 520;
      fighterState.aiActionAt = now + 650;
    } else {
      if (now >= opponent.specialCooldownUntil && Math.random() < 0.14) {
        performFighterSpecial(opponent, player, now);
      } else {
        startFighterAttack(opponent, player, Math.random() < 0.28 ? "heavy" : "light", now);
      }
      fighterState.aiActionAt = now + 550 + Math.random() * 480;
    }
  }
}

function updateFighterJump(fighter, delta) {
  if (fighter.jumpHeight <= 0 && fighter.jumpVelocity <= 0) return;
  fighter.jumpVelocity -= 1250 * delta;
  fighter.jumpHeight = Math.max(0, fighter.jumpHeight + fighter.jumpVelocity * delta);
  if (fighter.jumpHeight === 0) fighter.jumpVelocity = 0;
}

function updateFighterAttacks(now) {
  updateFighterAttack(fighterState.player, fighterState.opponent, now);
  updateFighterAttack(fighterState.opponent, fighterState.player, now);
}

function updateFighterAttack(attacker, target, now) {
  if (!attacker.attack) return;
  const attack = attacker.attack;
  const heavy = attack.type === "heavy";
  const special = attack.type === "special";
  const age = now - attack.startedAt;
  const windup = special ? 235 : heavy ? 230 : 135;
  const duration = special ? 690 : heavy ? 570 : 370;
  if (!attack.hit && age >= windup) {
    attack.hit = true;
    const distance = Math.abs(target.x - attacker.x);
    const facingTarget = (target.x - attacker.x) * attacker.facing > 0;
    const range = special ? attacker.specialRange : heavy ? attacker.heavyRange : attacker.lightRange;
    const closeEnough = distance <= range;
    const sameLevel = (special && attacker.specialType === "projectile")
      || Math.abs(target.jumpHeight - attacker.jumpHeight) < 112;
    if (facingTarget && closeEnough && sameLevel) {
      const guarded = target.blocking && target.facing === Math.sign(attacker.x - target.x);
      const damage = guarded
        ? special ? 6 : heavy ? 4 : 2
        : special ? attacker.specialDamage : heavy ? attacker.heavyDamage : attacker.lightDamage;
      target.health = Math.max(0, target.health - damage);
      target.hitUntil = now + 240;
      fighterState.hitStopUntil = now + (guarded ? 36 : (special || heavy) ? 82 : 58);
      fighterState.cameraShakeUntil = now + (guarded ? 50 : 150);
      target.x = Math.max(85, Math.min(875, target.x + attacker.facing * (guarded ? 5 : (special || heavy) ? 22 : 12)));
      fighterState.effects.push({
        type: special ? attacker.specialType : guarded ? "guard" : "impact",
        x: target.x,
        y: 242 - target.jumpHeight,
        startX: attacker.x,
        color: guarded ? "#9bd5c5" : special ? attacker.colors.accent : heavy ? "#f5c46e" : "#f4e3c3",
        startedAt: now,
        duration: special ? 560 : 320,
        expiresAt: now + (special ? 560 : 320)
      });
      fighterStatus.textContent = guarded
        ? `${target.name} guarded the ${special ? attacker.specialName : heavy ? "power" : "quick"} strike.`
        : special
          ? `${attacker.name} lands ${attacker.specialName}!`
          : `${attacker.name} lands a ${heavy ? "power" : "quick"} strike!`;
    }
  }
  if (age >= duration) attacker.attack = null;
}

function finishFighterRound() {
  fighterState.finished = true;
  const playerHealth = fighterState.player.health;
  const opponentHealth = fighterState.opponent.health;
  fighterStatus.textContent = playerHealth === opponentHealth
    ? "Time! It's a draw. Run it back."
    : playerHealth > opponentHealth
      ? `${fighterState.player.name} takes the rooftop. Fight again?`
      : `${fighterState.opponent.name} wins this round. Try again?`;
}

function updateFighterHud() {
  const playerHealth = fighterState.player.health;
  const opponentHealth = fighterState.opponent.health;
  fighterPlayerHealth.style.width = `${playerHealth}%`;
  fighterOpponentHealth.style.width = `${opponentHealth}%`;
  const seconds = Math.ceil(fighterState.timeLeft);
  if (seconds !== fighterState.lastShownSeconds) {
    fighterState.lastShownSeconds = seconds;
    fighterRound.textContent = String(seconds).padStart(2, "0");
  }
  const cooldown = Math.max(0, Math.ceil((fighterState.player.specialCooldownUntil - performance.now()) / 1000));
  fighterSpecialButton.textContent = cooldown
    ? `SPECIAL · ${cooldown}s`
    : `${fighterState.player.specialName.toUpperCase()} · I`;
  fighterSpecialButton.disabled = fighterState.finished || cooldown > 0 || Boolean(fighterState.player.attack);
  fighterSpecialButton.setAttribute(
    "aria-label",
    cooldown
      ? `${fighterState.player.specialName} cooling down for ${cooldown} seconds`
      : `${fighterState.player.specialName}, special move on I key`
  );
}

function drawFighterArena(context, state, now) {
  const shake = now < state.cameraShakeUntil ? (state.cameraShakeUntil - now) / 150 * 4 : 0;
  context.save();
  if (shake) context.translate(Math.sin(now * 0.23) * shake, Math.cos(now * 0.19) * shake * 0.55);
  drawFighterCity(context, now);
  drawFighterCharacter(context, state.player, now);
  drawFighterCharacter(context, state.opponent, now);
  for (const effect of state.effects) drawFighterImpact(context, effect, now);
  context.restore();

  if (now < state.introUntil) {
    const alpha = Math.min(1, (state.introUntil - now) / 180);
    context.save();
    context.globalAlpha = alpha;
    context.fillStyle = "rgb(5 10 16 / 56%)";
    context.fillRect(0, 0, 960, 400);
    context.textAlign = "center";
    context.fillStyle = "#f3d9a1";
    context.font = "800 13px Impact, Haettenschweiler, 'Arial Narrow Bold', sans-serif";
    context.fillText("ROOFTOP SHOWDOWN", 480, 184);
    context.fillStyle = "#f7f3e8";
    context.font = "900 36px Impact, Haettenschweiler, 'Arial Narrow Bold', sans-serif";
    context.fillText("ENGAGE", 480, 226);
    context.restore();
  }

  if (state.finished) {
    context.fillStyle = "rgb(5 10 16 / 48%)";
    context.fillRect(0, 0, 960, 400);
    context.fillStyle = "#f4dfb7";
    context.font = "900 30px Impact, Haettenschweiler, 'Arial Narrow Bold', sans-serif";
    context.textAlign = "center";
    context.fillText(playerWonFighterRound(state) ? "ROOFTOP HELD" : "ROUND OVER", 480, 190);
    context.font = "12px sans-serif";
    context.fillStyle = "#cad7d4";
    context.fillText("Press P or choose FIGHT AGAIN for another round", 480, 220);
  }
}

function playerWonFighterRound(state) {
  return state.player.health > state.opponent.health;
}

function drawFighterCity(context, now) {
  const sky = context.createLinearGradient(0, 0, 0, 340);
  sky.addColorStop(0, "#080f27");
  sky.addColorStop(0.52, "#1c2b5b");
  sky.addColorStop(0.83, "#713d69");
  sky.addColorStop(1, "#db7255");
  context.fillStyle = sky;
  context.fillRect(0, 0, 960, 400);

  const glow = context.createRadialGradient(690, 235, 8, 690, 235, 260);
  glow.addColorStop(0, "rgb(255 160 91 / 39%)");
  glow.addColorStop(1, "rgb(255 107 115 / 0%)");
  context.fillStyle = glow;
  context.fillRect(420, 0, 540, 340);
  const coolGlow = context.createRadialGradient(170, 230, 4, 170, 230, 235);
  coolGlow.addColorStop(0, "rgb(32 205 232 / 18%)");
  coolGlow.addColorStop(1, "rgb(32 205 232 / 0%)");
  context.fillStyle = coolGlow;
  context.fillRect(0, 0, 430, 340);

  const buildings = [
    [0, 92, 176], [105, 78, 126], [197, 118, 205], [326, 77, 148],
    [414, 103, 186], [529, 83, 129], [621, 128, 218], [762, 91, 157], [862, 98, 198]
  ];
  for (let building = 0; building < buildings.length; building++) {
    const [x, width, height] = buildings[building];
    const top = 315 - height;
    context.fillStyle = building % 2 ? "#111a32" : "#0e172d";
    context.fillRect(x, top, width, height + 12);
    for (let row = 0; row < Math.floor(height / 25); row++) {
      for (let column = 0; column < Math.floor(width / 18); column++) {
        if ((row * 3 + column * 5 + building) % 4 !== 0) {
          context.fillStyle = (row + column + building) % 3 === 0
            ? "rgb(255 184 102 / 46%)"
            : (row + column) % 2
              ? "rgb(79 218 236 / 34%)"
              : "rgb(236 105 170 / 31%)";
          context.fillRect(x + 9 + column * 18, top + 12 + row * 25, 5, 9);
        }
      }
    }
  }

  context.fillStyle = "#101426";
  context.fillRect(0, 325, 960, 75);
  context.fillStyle = "#39415a";
  context.fillRect(0, 324, 960, 3);
  context.strokeStyle = "rgb(121 188 230 / 24%)";
  context.lineWidth = 1;
  for (let line = 0; line < 16; line++) {
    const x = line * 71 - 60;
    context.beginPath();
    context.moveTo(480 + (x - 480) * 0.18, 327);
    context.lineTo(x, 400);
    context.stroke();
  }
  for (let reflection = 0; reflection < 18; reflection++) {
    const x = (reflection * 83 + 17) % 960;
    context.strokeStyle = reflection % 3 === 0
      ? "rgb(255 166 112 / 24%)"
      : reflection % 2
        ? "rgb(72 215 235 / 19%)"
        : "rgb(224 94 170 / 18%)";
    context.beginPath();
    context.moveTo(x, 340 + reflection % 4 * 8);
    context.lineTo(x + 28 + reflection % 5 * 9, 342 + reflection % 4 * 8);
    context.stroke();
  }
  context.strokeStyle = "rgb(178 221 255 / 33%)";
  for (let drop = 0; drop < 44; drop++) {
    const x = (drop * 137 + now * (0.03 + drop % 3 * 0.008)) % 960;
    const y = (drop * 53 + now * (0.12 + drop % 4 * 0.025)) % 320;
    context.beginPath();
    context.moveTo(x, y);
    context.lineTo(x - 4, y + 10);
    context.stroke();
  }
}

function drawFighterCharacter(context, fighter, now) {
  const ground = snapFighterPixel(327 - fighter.jumpHeight);
  const stride = fighter.moving ? (Math.sin(now / 62 + fighter.x) > 0 ? 8 : -8) : 0;
  const bob = fighter.jumpHeight ? 0 : fighter.moving && Math.sin(now / 62 + fighter.x) > 0 ? 4 : 0;
  const attackAge = fighter.attack ? now - fighter.attack.startedAt : 0;
  const heavy = fighter.attack?.type === "heavy";
  const special = fighter.attack?.type === "special";
  const windup = special ? 235 : heavy ? 230 : 135;
  const duration = special ? 690 : heavy ? 570 : 370;
  const attacking = fighter.attack && attackAge > windup - 55 && attackAge < duration - 90;
  const anticipating = fighter.attack && attackAge < windup;
  const attackProgress = Math.max(0, Math.min(1, (attackAge - windup) / (duration - windup)));
  const lunge = attacking ? Math.sin(attackProgress * Math.PI) * (special ? 24 : heavy ? 28 : 16) : 0;
  const recoil = now < fighter.hitUntil ? (Math.sin(now * 0.11) > 0 ? -8 : 4) : 0;
  const snap = snapFighterPixel;
  const x = snap(fighter.x + fighter.facing * lunge + recoil);
  const crouch = fighter.blocking ? 8 : 0;
  const colors = fighter.colors;
  const outline = now < fighter.hitUntil ? "#fff0a8" : "#101726";

  context.save();
  context.globalAlpha = 0.38;
  drawPixelBlock(context, x - 36, 325, 72, 8, "#02060a");
  drawPixelBlock(context, x - 24, 321, 48, 4, "#02060a");
  context.restore();

  context.save();
  context.translate(x, ground + bob);
  context.scale(fighter.facing, 1);
  if (lunge) {
    context.globalAlpha = 0.42;
    drawPixelBlock(context, -66, -112, 28, 4, colors.accent);
    drawPixelBlock(context, -58, -100, 16, 4, colors.secondary);
    context.globalAlpha = 1;
  }

  const legY = -58 + crouch;
  drawPixelBlock(context, -17 - stride, legY, 20, 28, outline);
  drawPixelBlock(context, -13 - stride, legY + 4, 12, 24, colors.primary);
  drawPixelBlock(context, -21 - stride, legY + 24, 20, 25, outline);
  drawPixelBlock(context, -17 - stride, legY + 28, 12, 17, colors.primary);
  drawPixelBlock(context, -25 - stride, -9, 28, 9, outline);
  drawPixelBlock(context, -21 - stride, -9, 20, 4, colors.secondary);

  drawPixelBlock(context, 1 + stride, legY, 20, 28, outline);
  drawPixelBlock(context, 5 + stride, legY + 4, 12, 24, colors.primary);
  drawPixelBlock(context, 5 + stride, legY + 24, 20, 25, outline);
  drawPixelBlock(context, 9 + stride, legY + 28, 12, 17, colors.primary);
  drawPixelBlock(context, 5 + stride, -9, 28, 9, outline);
  drawPixelBlock(context, 9 + stride, -9, 20, 4, colors.accent);
  drawPixelBlock(context, 5 + stride, -30 + crouch, 8, 8, colors.secondary);
  drawPixelBlock(context, -13 - stride, -30 + crouch, 8, 8, colors.secondary);

  if (fighter.id === "switchback") {
    drawPixelBlock(context, -32, -132 + crouch, 16, 8, colors.secondary);
    drawPixelBlock(context, -40, -128 + crouch, 12, 4, colors.accent);
  }

  drawPixelBlock(context, -24, -120 + crouch, 48, 20, outline);
  drawPixelBlock(context, -20, -116 + crouch, 40, 16, colors.secondary);
  drawPixelBlock(context, -24, -104 + crouch, 48, 36, outline);
  drawPixelBlock(context, -20, -104 + crouch, 40, 32, colors.primary);
  drawPixelBlock(context, -20, -76 + crouch, 40, 20, outline);
  drawPixelBlock(context, -16, -76 + crouch, 32, 16, colors.primary);

  drawPixelBlock(context, -28, -112 + crouch, 12, 16, colors.secondary);
  drawPixelBlock(context, -28, -108 + crouch, 8, 8, colors.accent);
  drawPixelBlock(context, 16, -112 + crouch, 12, 16, colors.secondary);
  drawPixelBlock(context, 20, -108 + crouch, 8, 8, colors.accent);
  drawPixelBlock(context, -12, -108 + crouch, 12, 28, colors.secondary);
  drawPixelBlock(context, 4, -108 + crouch, 12, 28, colors.secondary);
  drawPixelBlock(context, -8, -104 + crouch, 16, 20, colors.primary);
  drawPixelBlock(context, -16, -76 + crouch, 32, 8, outline);
  drawPixelBlock(context, -12, -76 + crouch, 24, 4, colors.accent);
  drawPixelBlock(context, -4, -80 + crouch, 8, 12, colors.accent);

  if (fighter.id === "glassline") {
    drawPixelBlock(context, -20, -96 + crouch, 8, 8, colors.accent);
    drawPixelBlock(context, 12, -96 + crouch, 8, 8, colors.accent);
  } else if (fighter.id === "morrow") {
    drawPixelBlock(context, -4, -100 + crouch, 8, 20, colors.accent);
    drawPixelBlock(context, -12, -94 + crouch, 24, 8, colors.accent);
  } else {
    drawPixelBlock(context, -12, -96 + crouch, 24, 4, colors.accent);
    drawPixelBlock(context, -8, -88 + crouch, 16, 4, colors.accent);
  }
  drawPixelBlock(context, -24, -72 + crouch, 8, 12, colors.secondary);
  drawPixelBlock(context, 16, -72 + crouch, 8, 12, colors.secondary);

  const punchX = attacking ? (special || heavy ? 76 : 64) : anticipating ? 8 : fighter.blocking ? 20 : 36;
  const punchY = fighter.blocking ? -128 + crouch : anticipating ? -116 + crouch : attacking ? -104 : -100;
  const rearArmY = fighter.blocking ? -120 + crouch : -92 + crouch;
  drawPixelBlock(context, -20, -112 + crouch, 16, 16, outline);
  drawPixelBlock(context, -28, -100 + crouch, 12, 16, colors.primary);
  drawPixelBlock(context, -32, -88 + crouch, 16, 12, colors.secondary);
  drawPixelBlock(context, -32, -88 + crouch, 8, 4, colors.accent);
  drawPixelBlock(context, 12, -112 + crouch, 16, 16, outline);
  drawPixelBlock(context, 16, -108 + crouch, 12, 12, colors.primary);
  drawPixelBlock(context, punchX - 16, punchY + 4, 12, 12, outline);
  drawPixelBlock(context, punchX - 8, punchY, 16, 16, colors.secondary);
  drawPixelBlock(context, punchX - 4, punchY, 8, 4, colors.accent);
  drawPixelBlock(context, -28, rearArmY, 16, 12, colors.secondary);

  drawPixelBlock(context, -16, -164 + crouch, 32, 32, outline);
  drawPixelBlock(context, -12, -160 + crouch, 24, 24, colors.skin);
  drawPixelBlock(context, 8, -152 + crouch, 8, 8, "#f0c099");

  if (fighter.headgear === "helmet") {
    drawPixelBlock(context, -16, -168 + crouch, 32, 12, outline);
    drawPixelBlock(context, -12, -168 + crouch, 24, 8, colors.secondary);
    drawPixelBlock(context, -20, -160 + crouch, 40, 4, colors.accent);
    drawPixelBlock(context, 4, -152 + crouch, 16, 8, colors.primary);
    drawPixelBlock(context, 8, -148 + crouch, 8, 4, colors.accent);
  } else if (fighter.headgear === "goggles") {
    drawPixelBlock(context, -16, -168 + crouch, 32, 8, colors.primary);
    drawPixelBlock(context, 0, -156 + crouch, 20, 8, outline);
    drawPixelBlock(context, 4, -156 + crouch, 12, 4, colors.accent);
    drawPixelBlock(context, -20, -156 + crouch, 8, 4, colors.secondary);
  } else if (fighter.headgear === "visor") {
    drawPixelBlock(context, -16, -168 + crouch, 32, 12, colors.primary);
    drawPixelBlock(context, -16, -156 + crouch, 36, 12, outline);
    drawPixelBlock(context, -12, -152 + crouch, 32, 4, colors.accent);
    drawPixelBlock(context, 12, -148 + crouch, 8, 4, colors.secondary);
  } else {
    drawPixelBlock(context, -20, -164 + crouch, 40, 16, colors.primary);
    drawPixelBlock(context, -16, -168 + crouch, 32, 8, colors.secondary);
    drawPixelBlock(context, 8, -152 + crouch, 12, 8, colors.accent);
  }

  if (fighter.blocking) {
    drawPixelBlock(context, -36, -136 + crouch, 16, 8, colors.secondary);
    drawPixelBlock(context, -32, -140 + crouch, 8, 8, colors.accent);
  }
  if (attacking) {
    context.globalAlpha = 0.75;
    drawPixelBlock(context, punchX + 12, punchY + 4, special || heavy ? 28 : 12, 4, colors.accent);
    drawPixelBlock(context, punchX + 20, punchY - 4, special || heavy ? 16 : 8, 4, "#fff1bd");
    if (special) {
      drawPixelBlock(context, punchX + 28, punchY - 8, 8, 20, colors.accent);
      drawPixelBlock(context, punchX + 36, punchY, 8, 8, "#fff1bd");
    }
    context.globalAlpha = 1;
  }
  context.restore();
}

function snapFighterPixel(value) {
  return Math.round(value / 2) * 2;
}

function drawPixelBlock(context, x, y, width, height, color) {
  const left = snapFighterPixel(x);
  const top = snapFighterPixel(y);
  const blockWidth = Math.max(2, snapFighterPixel(width));
  const blockHeight = Math.max(2, snapFighterPixel(height));
  context.fillStyle = color;
  context.fillRect(left, top, blockWidth, blockHeight);
}

function drawFighterImpact(context, effect, now) {
  const duration = effect.duration || 320;
  const progress = Math.max(0, Math.min(1, 1 - (effect.expiresAt - now) / duration));
  const alpha = Math.max(0, 1 - progress);
  context.save();
  context.globalAlpha = alpha;
  if (effect.type === "projectile") {
    const left = Math.min(effect.startX, effect.x);
    const width = Math.max(8, Math.abs(effect.x - effect.startX));
    drawPixelBlock(context, left, effect.y - 6, width, 12, effect.color);
    drawPixelBlock(context, left, effect.y - 2, width, 4, "#fff5d5");
    context.restore();
    return;
  }
  if (effect.type === "shockwave") {
    const spread = 12 + progress * 52;
    drawPixelBlock(context, effect.x - spread, 306 - progress * 15, spread * 2, 8, effect.color);
    drawPixelBlock(context, effect.x - spread * 0.66, 294 - progress * 15, spread * 1.32, 6, "#fff1bd");
    context.restore();
    return;
  }
  if (effect.type === "dash") {
    const left = Math.min(effect.x, effect.endX);
    const width = Math.max(8, Math.abs(effect.endX - effect.x));
    drawPixelBlock(context, left, effect.y - 8, width, 6, effect.color);
    drawPixelBlock(context, left + width * 0.2, effect.y + 2, width * 0.64, 4, "#fff5d5");
    context.restore();
    return;
  }
  if (effect.type === "pulse") {
    const size = 14 + progress * 50;
    drawPixelBlock(context, effect.x - size, effect.y - 4, size * 2, 4, effect.color);
    drawPixelBlock(context, effect.x - size, effect.y - size, 4, size * 2, effect.color);
    drawPixelBlock(context, effect.x + size - 4, effect.y - size, 4, size * 2, effect.color);
    drawPixelBlock(context, effect.x - size * 0.55, effect.y - 2, size * 1.1, 4, "#fff5d5");
    context.restore();
    return;
  }
  context.strokeStyle = effect.color;
  context.lineWidth = 3 - progress;
  for (let ray = 0; ray < 7; ray++) {
    const angle = ray * Math.PI * 2 / 7;
    const inner = 5 + progress * 8;
    const outer = 15 + progress * 17;
    context.beginPath();
    context.moveTo(effect.x + Math.cos(angle) * inner, effect.y + Math.sin(angle) * inner);
    context.lineTo(effect.x + Math.cos(angle) * outer, effect.y + Math.sin(angle) * outer);
    context.stroke();
  }
  context.restore();
}

function startSolitaireGame() {
  const deck = createShuffledDeck();
  const tableau = Array.from({ length: 7 }, () => []);
  for (let column = 0; column < tableau.length; column++) {
    for (let row = 0; row <= column; row++) {
      const card = deck.pop();
      card.faceUp = row === column;
      tableau[column].push(card);
    }
  }
  solitaireState = {
    stock: deck,
    waste: [],
    foundations: playingCardSuits.map(() => []),
    tableau
  };
  solitaireSelection = null;
  solitaireStatus.textContent = "Build descending alternating-color stacks, then move each suit to its foundation.";
  renderSolitaire("#solitaire-stock");
  showGame(solitaireGame, "#solitaire-title", "#solitaire-start-button");
}

function drawSolitaireStock() {
  if (!solitaireState) return;
  solitaireSelection = null;
  if (solitaireState.stock.length) {
    const card = solitaireState.stock.pop();
    card.faceUp = true;
    solitaireState.waste.push(card);
    solitaireStatus.textContent = `${cardName(card)} drawn. Select it or a face-up tableau card to move.`;
  } else if (solitaireState.waste.length) {
    solitaireState.stock = solitaireState.waste.reverse().map((card) => ({ ...card, faceUp: false }));
    solitaireState.waste = [];
    solitaireStatus.textContent = "Waste recycled into the stock.";
  } else {
    solitaireStatus.textContent = "No cards left in the stock or waste.";
  }
  renderSolitaire("#solitaire-stock");
}

function handleSolitaireWasteClick() {
  if (!solitaireState?.waste.length) return;
  const index = solitaireState.waste.length - 1;
  if (isSameSolitaireSource({ type: "waste" })) {
    solitaireSelection = null;
    solitaireStatus.textContent = "Selection cleared.";
    renderSolitaire("#solitaire-waste-card");
    return;
  }
  selectSolitaireSource({ type: "waste", index }, "#solitaire-waste-card");
}

function handleSolitaireFoundationClick(index) {
  const pile = solitaireState.foundations[index];
  if (solitaireSelection && tryMoveToFoundation(index)) return;
  if (pile.length && isSameSolitaireSource({ type: "foundation", index })) {
    solitaireSelection = null;
    solitaireStatus.textContent = "Selection cleared.";
    renderSolitaire(`#solitaire-foundation-${index}`);
    return;
  }
  if (pile.length) selectSolitaireSource({ type: "foundation", index }, `#solitaire-foundation-${index}`);
}

function handleSolitaireTableauCardClick(column, index) {
  const pile = solitaireState.tableau[column];
  const source = { type: "tableau", column, index };
  const cardId = `#solitaire-tableau-${column}-${index}`;
  if (isSameSolitaireSource(source)) {
    solitaireSelection = null;
    solitaireStatus.textContent = "Selection cleared.";
    renderSolitaire(cardId);
    return;
  }
  if (solitaireSelection && index === pile.length - 1 && tryMoveToTableau(column)) return;
  selectSolitaireSource(source, cardId);
}

function handleSolitaireEmptyColumnClick(column) {
  if (!tryMoveToTableau(column)) {
    solitaireStatus.textContent = solitaireSelection
      ? "Only a King can be moved to an empty column."
      : "Select a face-up card first.";
    renderSolitaire(`#solitaire-empty-column-${column}`);
  }
}

function selectSolitaireSource(source, focusSelector) {
  let selectedCards = [];
  if (source.type === "waste") {
    selectedCards = [solitaireState.waste.at(-1)];
  } else if (source.type === "foundation") {
    selectedCards = [solitaireState.foundations[source.index].at(-1)];
  } else if (source.type === "tableau") {
    selectedCards = solitaireState.tableau[source.column].slice(source.index);
    if (!isValidTableauSequence(selectedCards)) {
      solitaireStatus.textContent = "Choose a face-up card with a valid descending sequence beneath it.";
      renderSolitaire(focusSelector);
      return;
    }
  }

  solitaireSelection = { ...source, cards: selectedCards };
  solitaireStatus.textContent = `Selected ${cardName(selectedCards[0])}. Choose a legal destination.`;
  renderSolitaire(focusSelector);
}

function isSameSolitaireSource(source) {
  if (!solitaireSelection || solitaireSelection.type !== source.type) return false;
  if (source.type === "tableau") {
    return solitaireSelection.column === source.column && solitaireSelection.index === source.index;
  }
  if (source.type === "foundation") return solitaireSelection.index === source.index;
  return true;
}

function isValidTableauSequence(cardsInSequence) {
  if (!cardsInSequence.length || cardsInSequence.some((card) => !card.faceUp)) return false;
  return cardsInSequence.every((card, index) => index === 0
    || (cardsInSequence[index - 1].rank === card.rank + 1
      && cardsInSequence[index - 1].suit.color !== card.suit.color));
}

function tryMoveToTableau(column) {
  if (!solitaireSelection || !solitaireSelection.cards.length) return false;
  if (solitaireSelection.type === "tableau" && solitaireSelection.column === column) return false;
  const destination = solitaireState.tableau[column];
  const movingCard = solitaireSelection.cards[0];
  const topCard = destination.at(-1);
  const legal = topCard
    ? topCard.faceUp && topCard.rank === movingCard.rank + 1 && topCard.suit.color !== movingCard.suit.color
    : movingCard.rank === 13;
  if (!legal) return false;

  const movingCards = removeSolitaireSelection();
  destination.push(...movingCards);
  solitaireSelection = null;
  solitaireStatus.textContent = solitaireWon()
    ? "You cleared the board! Great game."
    : `${cardName(movingCard)} moved to column ${column + 1}.`;
  renderSolitaire(`#solitaire-tableau-${column}-${destination.length - 1}`);
  return true;
}

function tryMoveToFoundation(index) {
  if (!solitaireSelection || solitaireSelection.cards.length !== 1) return false;
  const card = solitaireSelection.cards[0];
  const foundation = solitaireState.foundations[index];
  if (playingCardSuits[index].name !== card.suit.name) return false;
  const legal = foundation.length === 0
    ? card.rank === 1
    : foundation.at(-1).rank + 1 === card.rank;
  if (!legal) return false;

  removeSolitaireSelection();
  foundation.push(card);
  solitaireSelection = null;
  solitaireStatus.textContent = solitaireWon()
    ? "You cleared the board! Great game."
    : `${cardName(card)} moved to its foundation.`;
  renderSolitaire(`#solitaire-foundation-${index}`);
  return true;
}

function removeSolitaireSelection() {
  const selected = solitaireSelection;
  if (selected.type === "tableau") {
    const sourcePile = solitaireState.tableau[selected.column];
    const moved = sourcePile.splice(selected.index);
    if (sourcePile.length && !sourcePile.at(-1).faceUp) sourcePile.at(-1).faceUp = true;
    return moved;
  }
  if (selected.type === "waste") return [solitaireState.waste.pop()];
  return [solitaireState.foundations[selected.index].pop()];
}

function solitaireWon() {
  return solitaireState.foundations.every((foundation) => foundation.length === 13);
}

function renderSolitaire(focusSelector = null) {
  if (!solitaireState) return;
  solitaireStockButton.className = `solitaire-pile${solitaireState.stock.length ? " face-down" : ""}`;
  solitaireStockButton.textContent = solitaireState.stock.length ? "◆" : solitaireState.waste.length ? "↻" : "—";
  solitaireStockButton.disabled = !solitaireState.stock.length && !solitaireState.waste.length;
  solitaireStockButton.setAttribute(
    "aria-label",
    solitaireState.stock.length
      ? `Draw from stock, ${solitaireState.stock.length} cards remaining`
      : solitaireState.waste.length
        ? "Recycle waste into stock"
        : "Stock empty"
  );

  const wasteCard = solitaireState.waste.at(-1);
  if (wasteCard) {
    solitaireWaste.replaceChildren(createPlayingCardElement(wasteCard, {
      interactive: true,
      selected: isSameSolitaireSource({ type: "waste" }),
      extraClass: "solitaire-pile",
      label: `Waste pile: ${cardName(wasteCard)}`,
      id: "solitaire-waste-card",
      onClick: handleSolitaireWasteClick
    }));
  } else {
    const placeholder = document.createElement("div");
    placeholder.className = "solitaire-pile-placeholder";
    placeholder.textContent = "—";
    placeholder.setAttribute("aria-label", "Waste pile empty");
    solitaireWaste.replaceChildren(placeholder);
  }

  const foundationFragment = document.createDocumentFragment();
  solitaireState.foundations.forEach((foundation, index) => {
    const card = foundation.at(-1);
    const element = card
      ? createPlayingCardElement(card, {
        interactive: true,
        selected: isSameSolitaireSource({ type: "foundation", index }),
        extraClass: "solitaire-pile",
        label: `${playingCardSuits[index].name} foundation: ${cardName(card)}`,
        id: `solitaire-foundation-${index}`,
        onClick: () => handleSolitaireFoundationClick(index)
      })
      : createEmptySolitairePile(
        `${playingCardSuits[index].symbol}`,
        `${playingCardSuits[index].name} foundation empty`,
        `solitaire-foundation-${index}`,
        () => handleSolitaireFoundationClick(index)
      );
    foundationFragment.append(element);
  });
  solitaireFoundations.replaceChildren(foundationFragment);

  const tableauFragment = document.createDocumentFragment();
  solitaireState.tableau.forEach((pile, column) => {
    const columnElement = document.createElement("div");
    columnElement.className = "solitaire-column";
    columnElement.setAttribute("role", "group");
    columnElement.setAttribute("aria-label", `Tableau column ${column + 1}`);
    if (!pile.length) {
      columnElement.append(createEmptySolitairePile(
        "K",
        `Empty column ${column + 1}, move a King here`,
        `solitaire-empty-column-${column}`,
        () => handleSolitaireEmptyColumnClick(column)
      ));
    } else {
      pile.forEach((card, index) => {
        const selected = solitaireSelection?.type === "tableau"
          && solitaireSelection.column === column
          && index >= solitaireSelection.index;
        columnElement.append(createPlayingCardElement(card, {
          hidden: !card.faceUp,
          interactive: true,
          disabled: !card.faceUp,
          selected,
          extraClass: "solitaire-card",
          label: card.faceUp ? cardName(card) : `Face-down card in column ${column + 1}`,
          id: `solitaire-tableau-${column}-${index}`,
          onClick: () => handleSolitaireTableauCardClick(column, index)
        }));
      });
    }
    tableauFragment.append(columnElement);
  });
  solitaireTableau.replaceChildren(tableauFragment);
  if (focusSelector) document.querySelector(focusSelector)?.focus();
}

function createEmptySolitairePile(symbol, label, id, onClick) {
  const button = document.createElement("button");
  button.className = "solitaire-pile solitaire-pile-placeholder";
  button.type = "button";
  button.id = id;
  button.textContent = symbol;
  button.setAttribute("aria-label", label);
  button.addEventListener("click", onClick);
  return button;
}

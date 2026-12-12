const modeButtons = [...document.querySelectorAll(".mode-button")];
const dailyIntro = document.querySelector("#daily-intro");
const dailyBoardSection = document.querySelector("#daily-board-section");
const minigamesView = document.querySelector("#minigames-view");
const minigameLibrary = document.querySelector("#minigame-library");
const memoryGame = document.querySelector("#memory-game");
const blackjackGame = document.querySelector("#blackjack-game");
const pokerGame = document.querySelector("#poker-game");
const solitaireGame = document.querySelector("#solitaire-game");
const gamePanels = [memoryGame, blackjackGame, pokerGame, solitaireGame];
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
let solitaireState = null;
let solitaireSelection = null;
const pokerBotNames = ["Dusty", "Calamity", "Doc Holliday", "Sundance", "Belle", "Cactus Jack", "Red River", "Rattlesnake"];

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
document.querySelector("#solitaire-start-button").addEventListener("click", startSolitaireGame);
document.querySelector("#solitaire-new-game").addEventListener("click", startSolitaireGame);
document.querySelector("#solitaire-exit-button").addEventListener("click", returnToLibrary);
document.querySelector("#solitaire-stock").addEventListener("click", drawSolitaireStock);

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

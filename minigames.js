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
const pokerPlayerCards = document.querySelector("#poker-player-cards");
const pokerDealerCards = document.querySelector("#poker-dealer-cards");
const pokerPlayerRank = document.querySelector("#poker-player-rank");
const pokerDealerRank = document.querySelector("#poker-dealer-rank");
const pokerDrawButton = document.querySelector("#poker-draw");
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
let pokerPlayer = [];
let pokerDealer = [];
let pokerDiscards = new Set();
let pokerFinished = true;
let solitaireState = null;
let solitaireSelection = null;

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
document.querySelector("#poker-start-button").addEventListener("click", startPokerHand);
document.querySelector("#poker-new-hand").addEventListener("click", startPokerHand);
document.querySelector("#poker-draw").addEventListener("click", drawPoker);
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
  cards = [];
  firstCard = null;
  moves = 0;
  matchedPairs = 0;
  boardLocked = false;
  blackjackFinished = true;
  pokerFinished = true;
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

function startPokerHand() {
  pokerDeck = createShuffledDeck();
  pokerPlayer = Array.from({ length: 5 }, () => pokerDeck.pop());
  pokerDealer = Array.from({ length: 5 }, () => pokerDeck.pop());
  pokerDiscards = new Set();
  pokerFinished = false;
  pokerStatus.textContent = "Select up to three cards to discard, then draw.";
  renderPoker();
  showGame(pokerGame, "#poker-title", "#poker-start-button");
}

function togglePokerDiscard(index) {
  if (pokerFinished) return;
  if (pokerDiscards.has(index)) {
    pokerDiscards.delete(index);
  } else if (pokerDiscards.size < 3) {
    pokerDiscards.add(index);
  } else {
    pokerStatus.textContent = "You can discard up to three cards.";
    return;
  }
  pokerStatus.textContent = pokerDiscards.size
    ? `${pokerDiscards.size} card${pokerDiscards.size === 1 ? "" : "s"} selected. Draw when ready.`
    : "Select up to three cards to discard, then draw.";
  renderPoker();
}

function drawPoker() {
  if (pokerFinished) return;
  pokerPlayer = pokerPlayer.map((card, index) => pokerDiscards.has(index) ? pokerDeck.pop() : card);
  const dealerDiscards = chooseDealerDiscards(pokerDealer);
  pokerDealer = pokerDealer.map((card, index) => dealerDiscards.has(index) ? pokerDeck.pop() : card);

  const playerHandRank = evaluatePokerHand(pokerPlayer);
  const dealerHandRank = evaluatePokerHand(pokerDealer);
  const outcome = comparePokerHands(playerHandRank, dealerHandRank);
  pokerFinished = true;
  pokerStatus.textContent = outcome > 0
    ? `You win with ${playerHandRank.name}! Dealer had ${dealerHandRank.name}.`
    : outcome < 0
      ? `Dealer wins with ${dealerHandRank.name}. Your hand was ${playerHandRank.name}.`
      : `It's a tie: both hands have ${playerHandRank.name}.`;
  renderPoker();
}

function renderPoker() {
  const dealerFragment = document.createDocumentFragment();
  pokerDealer.forEach((card, index) => {
    dealerFragment.append(createPlayingCardElement(card, { hidden: !pokerFinished }));
  });
  pokerDealerCards.replaceChildren(dealerFragment);

  const playerFragment = document.createDocumentFragment();
  pokerPlayer.forEach((card, index) => {
    const selected = pokerDiscards.has(index);
    playerFragment.append(createPlayingCardElement(card, {
      interactive: true,
      disabled: pokerFinished,
      selected,
      label: `${cardName(card)}${selected ? ", selected to discard" : ", select to discard"}`,
      onClick: () => togglePokerDiscard(index)
    }));
  });
  pokerPlayerCards.replaceChildren(playerFragment);

  pokerPlayerRank.textContent = pokerFinished
    ? evaluatePokerHand(pokerPlayer).name
    : pokerDiscards.size
      ? `${pokerDiscards.size} selected`
      : "Choose cards to hold";
  pokerDealerRank.textContent = pokerFinished ? evaluatePokerHand(pokerDealer).name : "Hidden hand";
  pokerDrawButton.disabled = pokerFinished;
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

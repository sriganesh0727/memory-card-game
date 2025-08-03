const emojis = ["🍎", "🍕", "🐶", "🚗", "🎮", "🎲", "🍩", "⚽"];
let cards = [...emojis, ...emojis]; // duplicate for pairs
let firstCard = null;
let secondCard = null;
let lockBoard = false;

const grid = document.querySelector(".grid");
const restartBtn = document.getElementById("restart");

// Shuffle function
function shuffle(array) {
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
  return array;
}

// Create card elements
function createCards() {
  grid.innerHTML = "";
  shuffle(cards).forEach((emoji) => {
    const card = document.createElement("div");
    card.classList.add("card");
    card.dataset.emoji = emoji;
    card.innerText = "";
    card.addEventListener("click", flipCard);
    grid.appendChild(card);
  });
}

// Flip card
function flipCard() {
  if (
    lockBoard ||
    this.classList.contains("flipped") ||
    this.classList.contains("matched")
  )
    return;

  this.innerText = this.dataset.emoji;
  this.classList.add("flipped");

  if (!firstCard) {
    firstCard = this;
    return;
  }

  secondCard = this;
  checkForMatch();
}

// Check match
function checkForMatch() {
  lockBoard = true;
  const isMatch = firstCard.dataset.emoji === secondCard.dataset.emoji;

  if (isMatch) {
    firstCard.classList.add("matched");
    secondCard.classList.add("matched");
    resetTurn();
  } else {
    setTimeout(() => {
      firstCard.innerText = "";
      secondCard.innerText = "";
      firstCard.classList.remove("flipped");
      secondCard.classList.remove("flipped");
      resetTurn();
    }, 800);
  }
}

// Reset turn
function resetTurn() {
  [firstCard, secondCard] = [null, null];
  lockBoard = false;
}

// Restart game
restartBtn.addEventListener("click", createCards);

// Initial start
createCards();

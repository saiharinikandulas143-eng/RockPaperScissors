// Choices
const choices = ["rock", "paper", "scissors"];

// Scores
let playerScore = 0;
let computerScore = 0;

// Track player’s last move (for AI)
let lastPlayerMove = null;

// Current difficulty
let difficulty = "easy";

// Elements
const resultDiv = document.getElementById("result");
const playerScoreSpan = document.getElementById("player-score");
const computerScoreSpan = document.getElementById("computer-score");
const difficultySelect = document.getElementById("difficulty-select");
const themeSelect = document.getElementById("theme-select");

// Meme list (works everywhere)
const memeImages = [
  
  "https://i.pinimg.com/736x/04/de/5f/04de5f4f4186663c7f2f629645d38730.jpg"

];

// Apply random meme
function applyRandomMeme() {
  const randomIndex = Math.floor(Math.random() * memeImages.length);
  const url = memeImages[randomIndex];
  document.body.style.backgroundImage = `url("${"https://i.pinimg.com/736x/04/de/5f/04de5f4f4186663c7f2f629645d38730.jpg"}")`;
  document.body.style.backgroundSize = "cover";
  document.body.style.backgroundRepeat = "no-repeat";
  document.body.style.backgroundPosition = "center";
}

// Counter move logic
function getCounterMove(move) {
  if (move === "rock") return "paper";
  if (move === "paper") return "scissors";
  if (move === "scissors") return "rock";
}

// Computer choice by difficulty
function getComputerChoice(difficulty) {
  if (difficulty === "easy") {
    return choices[Math.floor(Math.random() * choices.length)];
  }

  if (difficulty === "normal") {
    return Math.random() < 0.5 && lastPlayerMove
      ? getCounterMove(lastPlayerMove)
      : choices[Math.floor(Math.random() * choices.length)];
  }

  if (difficulty === "hard") {
    return Math.random() < 0.8 && lastPlayerMove
      ? getCounterMove(lastPlayerMove)
      : choices[Math.floor(Math.random() * choices.length)];
  }
}

// Play a round
function playRound(playerChoice) {
  lastPlayerMove = playerChoice;
  const compChoice = getComputerChoice(difficulty);

  if (playerChoice === compChoice) {
    resultDiv.textContent = `Tie! Both chose ${playerChoice}.`;
    return;
  }

  const playerWins =
    (playerChoice === "rock" && compChoice === "scissors") ||
    (playerChoice === "paper" && compChoice === "rock") ||
    (playerChoice === "scissors" && compChoice === "paper");

  if (playerWins) {
    playerScore++;
    playerScoreSpan.textContent = playerScore;
    resultDiv.textContent = `You win! ${capitalize(playerChoice)} beats ${capitalize(compChoice)}!`;
    celebrateWin();
  } else {
    computerScore++;
    computerScoreSpan.textContent = computerScore;
    resultDiv.textContent = `Computer wins! ${capitalize(compChoice)} beats ${capitalize(playerChoice)}!`;
  }
}

// Helpers
function capitalize(word) {
  return word.charAt(0).toUpperCase() + word.slice(1);
}

function celebrateWin() {
  resultDiv.classList.add("win");
  setTimeout(() => {
    resultDiv.classList.remove("win");
  }, 600);
}

// Button listeners
document.getElementById("rock").addEventListener("click", () => playRound("rock"));
document.getElementById("paper").addEventListener("click", () => playRound("paper"));
document.getElementById("scissors").addEventListener("click", () => playRound("scissors"));

// Difficulty changer
difficultySelect.addEventListener("change", (e) => {
  difficulty = e.target.value;
});

// Theme changer
themeSelect.addEventListener("change", (e) => {
  document.body.className = "";
  const theme = e.target.value;

  if (theme) {
    document.body.classList.add(theme);
  }

  if (theme === "meme") {
    applyRandomMeme();
  } else {
    document.body.style.backgroundImage = "";
    document.body.style.backgroundSize = "";
    document.body.style.backgroundRepeat = "";
    document.body.style.backgroundPosition = "";
  }

  updateButtonsForTheme(theme);
});

// Emoji mode buttons
function updateButtonsForTheme(theme) {
  const rock = document.getElementById("rock");
  const paper = document.getElementById("paper");
  const scissors = document.getElementById("scissors");

  if (theme === "emoji") {
    rock.textContent = "✊";
    paper.textContent = "✋";
    scissors.textContent = "✌";
  } else {
    rock.textContent = "Rock";
    paper.textContent = "Paper";
    scissors.textContent = "Scissors";
  }
}
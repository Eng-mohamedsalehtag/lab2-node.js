function render(gameState) {
  console.clear();
  console.log("=== Word Guessing Game ===");
  console.log(`Word: ${gameState.maskedWord}`);
  console.log(
    `Guessed letters: ${[...gameState.guessedLetters].join(", ") || "None"}`,
  );
  console.log(`Remaining attempts: ${gameState.remainingAttempts}`);
  console.log("Type a letter and press Enter to guess.");
  console.log("");
}

function renderResult(gameState) {
  console.clear();
  if (gameState.isWon) {
    console.log("Congratulations! You guessed the word!");
  } else {
    console.log("Game over. You ran out of attempts.");
    console.log(`The correct word was: ${gameState.secretWord}`);
  }
}

module.exports = {
  render,
  renderResult,
};

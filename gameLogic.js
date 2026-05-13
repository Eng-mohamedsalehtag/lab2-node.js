function handleGuess(gameState, letter) {
  const wasCorrect = gameState.guess(letter);

  if (wasCorrect) {
    console.log(`Good guess: ${letter}`);
  } else {
    console.log(`Wrong guess: ${letter}`);
  }

  return {
    isWon: gameState.isWon,
    isLost: gameState.isLost,
  };
}

module.exports = {
  handleGuess,
};

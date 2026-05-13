class GameState {
  constructor(secretWord) {
    this.secretWord = secretWord.toLowerCase();
    this.guessedLetters = new Set();
    this.maxAttempts = 3;
    this.remainingAttempts = this.maxAttempts;
  }

  get maskedWord() {
    return this.secretWord
      .split("")
      .map((char) => (this.guessedLetters.has(char) ? char : "_"))
      .join(" ");
  }

  get isWon() {
    return this.secretWord
      .split("")
      .every((char) => this.guessedLetters.has(char));
  }

  get isLost() {
    return this.remainingAttempts <= 0 && !this.isWon;
  }

  guess(letter) {
    const normalized = letter.toLowerCase();
    if (this.guessedLetters.has(normalized)) {
      return false;
    }

    this.guessedLetters.add(normalized);

    if (!this.secretWord.includes(normalized)) {
      this.remainingAttempts -= 1;
      return false;
    }

    return true;
  }
}

module.exports = GameState;

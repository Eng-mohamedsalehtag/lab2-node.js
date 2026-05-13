const { loadWords, getRandomWord } = require("./wordService");
const GameState = require("./gameState");
const { render, renderResult } = require("./renderer");
const createInputHandler = require("./inputHandler");
const { handleGuess } = require("./gameLogic");

function run() {
  const words = loadWords();
  const secretWord = getRandomWord(words);
  const gameState = new GameState(secretWord);
  const inputHandler = createInputHandler(
    (letter) => {
      const result = handleGuess(gameState, letter);
      if (result.isWon || result.isLost) {
        renderResult(gameState);
        inputHandler.close();
        return;
      }
      render(gameState);
      inputHandler.prompt();
    },
    () => {
      console.log("Thanks for playing!");
    },
  );

  render(gameState);
  inputHandler.prompt();
}

run();

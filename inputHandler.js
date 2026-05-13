const readline = require("readline");

function createInputHandler(onGuess, onQuit) {
  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
  });

  let keypressListener;
  if (process.stdin.isTTY) {
    readline.emitKeypressEvents(process.stdin);
    process.stdin.setRawMode(true);

    keypressListener = (str, key) => {
      if (key && key.name === "escape") {
        console.log("\nEscape pressed. Quitting the game...");
        onQuit?.();
        close();
      }
    };

    process.stdin.on("keypress", keypressListener);
  }

  function prompt() {
    if (rl.closed) return;

    rl.question("Guess a letter: ", (answer) => {
      const letter = answer.trim();
      if (!letter || letter.length !== 1 || !/[a-zA-Z]/.test(letter)) {
        console.log("Please enter a single letter.");
        return prompt();
      }

      onGuess(letter);
    });
  }

  function close() {
    if (!rl.closed) {
      rl.close();
    }
    if (process.stdin.isTTY) {
      process.stdin.setRawMode(false);
      process.stdin.off("keypress", keypressListener);
    }
  }

  return { prompt, close };
}

module.exports = createInputHandler;

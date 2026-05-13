# Hangman Game

A simple Node.js hangman game using modular files.

## Files

- `app.js` - entry point that starts the game.
- `wordService.js` - loads words and selects a random secret word.
- `gameState.js` - holds the current game state and guess logic.
- `renderer.js` - displays the game board in the terminal.
- `inputHandler.js` - reads user input from the console.
- `gameLogic.js` - processes guesses and updates state.
- `words.txt` - list of words used by the game.

## How to run

1. Open a terminal in this folder.
2. Run:

```bash
node app.js
```

3. Guess letters one at a time until you win or run out of attempts.

## Controls

- Enter a single letter and press Enter to guess.
- Press `Esc` to quit the game at any time.

## Notes

- Add or change words in `words.txt` to update the game vocabulary.
- The game uses up to 6 incorrect guesses before ending.

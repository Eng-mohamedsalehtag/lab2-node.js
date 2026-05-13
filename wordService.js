const fs = require("fs");
const path = require("path");

function loadWords() {
  const filePath = path.join(__dirname, "words.txt");
  const contents = fs.readFileSync(filePath, "utf8");
  return contents
    .split(/\r?\n/)
    .map((word) => word.trim())
    .filter(Boolean);
}

function getRandomWord(words) {
  const index = Math.floor(Math.random() * words.length);
  return words[index];
}

module.exports = {
  loadWords,
  getRandomWord,
};

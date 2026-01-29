const textDisplay = document.getElementById("text-display");
const input = document.getElementById("input");
const timeEl = document.getElementById("time");
const wpmEl = document.getElementById("wpm");
const accuracyEl = document.getElementById("accuracy");
const startBtn = document.getElementById("start-btn");
const restartBtn = document.getElementById("restart-btn");

const sentences = [
  "The quick brown fox jumps over the lazy dog",
  "JavaScript makes web pages interactive and dynamic",
  "Practice typing every day to improve your speed",
  "Coding is fun when logic meets creativity",
  "Consistency is the key to mastering programming",
];

let time = 60;
let timer;
let isRunning = false;

function startTest() {
  if (isRunning) return;

  isRunning = true;
  input.disabled = false;
  input.value = "";
  input.focus();

  textDisplay.textContent =
    sentences[Math.floor(Math.random() * sentences.length)];

  timer = setInterval(() => {
    time--;
    timeEl.textContent = time;

    if (time === 0) {
      endTest();
    }
  }, 1000);
}

function endTest() {
  clearInterval(timer);
  input.disabled = true;
  calculateResults();
  isRunning = false;
}

function calculateResults() {
  const typedText = input.value.trim();
  const referenceText = textDisplay.textContent.trim();

  const typedWords = typedText.split(/\s+/).length;
  const minutes = (60 - time) / 60;

  const wpm = minutes > 0 ? Math.round(typedWords / minutes) : 0;

  const refWords = referenceText.split(" ");
  const typedWordsArr = typedText.split(" ");

  let correct = 0;
  typedWordsArr.forEach((word, index) => {
    if (word === refWords[index]) {
      correct++;
    }
  });

  const accuracy =
    typedWordsArr.length > 0
      ? Math.round((correct / typedWordsArr.length) * 100)
      : 0;

  wpmEl.textContent = wpm;
  accuracyEl.textContent = accuracy + "%";
}

function restartTest() {
  clearInterval(timer);
  time = 60;
  timeEl.textContent = time;
  wpmEl.textContent = 0;
  accuracyEl.textContent = "0%";
  input.value = "";
  input.disabled = true;
  isRunning = false;
}

startBtn.addEventListener("click", startTest);
restartBtn.addEventListener("click", restartTest);

// Stopwatch variables
let hours = 0, minutes = 0, seconds = 0;
let timer = null;
let running = false;

// Elements
const display = document.getElementById('display');
const startBtn = document.getElementById('startBtn');
const stopBtn = document.getElementById('stopBtn');
const resetBtn = document.getElementById('resetBtn');

// Helper to format numbers as two digits
function twoDigits(n) {
  return n < 10 ? '0' + n : String(n);
}

// Update display text
function updateDisplay() {
  display.textContent = twoDigits(hours) + ':' + twoDigits(minutes) + ':' + twoDigits(seconds);
}

// Start timer - prevents multiple intervals
function startTimer() {
  if (running) return;
  running = true;
  timer = setInterval(() => {
    seconds++;
    if (seconds === 60) { seconds = 0; minutes++; }
    if (minutes === 60) { minutes = 0; hours++; }
    updateDisplay();
  }, 1000);
}

// Stop timer
function stopTimer() {
  if (!running) return;
  clearInterval(timer);
  running = false;
}

// Reset timer
function resetTimer() {
  clearInterval(timer);
  running = false;
  hours = minutes = seconds = 0;
  updateDisplay();
}

// Event listeners
startBtn.addEventListener('click', startTimer);
stopBtn.addEventListener('click', stopTimer);
resetBtn.addEventListener('click', resetTimer);
updateDisplay();

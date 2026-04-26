let startTime = 0;
let elapsed = 0;
let timerInterval = null;
let running = false;
let lapCount = 0;

const display = document.getElementById('display');
const startBtn = document.getElementById('startBtn');
const pauseBtn = document.getElementById('pauseBtn');
const resetBtn = document.getElementById('resetBtn');
const lapBtn = document.getElementById('lapBtn');
const lapList = document.getElementById('lapList');

function format(ms) {
  const h = Math.floor(ms / 3600000);
  const m = Math.floor((ms % 3600000) / 60000);
  const s = Math.floor((ms % 60000) / 1000);
  return [h, m, s].map(v => String(v).padStart(2, '0')).join(':');
}

function tick() {
  elapsed = Date.now() - startTime;
  display.textContent = format(elapsed);
}

startBtn.addEventListener('click', () => {
  startTime = Date.now() - elapsed;
  timerInterval = setInterval(tick, 50);
  running = true;
  startBtn.disabled = true;
  pauseBtn.disabled = false;
  lapBtn.disabled = false;
});

pauseBtn.addEventListener('click', () => {
  clearInterval(timerInterval);
  running = false;
  startBtn.disabled = false;
  pauseBtn.disabled = true;
  lapBtn.disabled = true;
  startBtn.textContent = '再開';
});

resetBtn.addEventListener('click', () => {
  clearInterval(timerInterval);
  running = false;
  elapsed = 0;
  lapCount = 0;
  display.textContent = '00:00:00';
  lapList.innerHTML = '';
  startBtn.disabled = false;
  startBtn.textContent = 'スタート';
  pauseBtn.disabled = true;
  lapBtn.disabled = true;
});

lapBtn.addEventListener('click', () => {
  lapCount++;
  const li = document.createElement('li');
  li.innerHTML = `<span>ラップ ${lapCount}</span><span>${format(elapsed)}</span>`;
  lapList.prepend(li);
});

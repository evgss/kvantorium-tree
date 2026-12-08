const progressTrack = document.getElementById('progressTrack');
const progressPercent = document.getElementById('progressPercent');
const statusMain = document.getElementById('statusMain');
const statusDetail = document.getElementById('statusDetail');
const statusPulse = document.querySelector('.status-pulse');
const pauseAlert = document.getElementById('pauseAlert');
const startButton = document.getElementById('startButton');
const returnButton = document.getElementById('returnButton');
const bootMessage = document.getElementById('bootMessage');
const segmentCount = 13;
const segmentsRoot = document.getElementById('progressSegments');
const segments = Array.from({ length: segmentCount }, () => {
  const segment = document.createElement('span');
  segment.className = 'progress-segment';
  segmentsRoot.append(segment);
  return segment;
});

const loadDuration = 60000;
let progress = 0;
let state = 'ready';
let lastFrame = performance.now();

function renderProgress() {
  const value = Math.max(0, Math.min(100, progress));
  const filledSegments = Math.floor((value / 100) * segmentCount);

  segments.forEach((segment, index) => {
    segment.classList.toggle('filled', index < filledSegments);
  });

  const roundedValue = Math.floor(value);
  progressPercent.textContent = `${roundedValue}%`;
  progressTrack.setAttribute('aria-valuenow', String(roundedValue));
}

function setPaused(paused) {
  state = paused ? 'paused' : 'running';
  document.body.classList.toggle('is-paused', paused);
  pauseAlert.hidden = !paused;

  if (paused) {
    statusMain.textContent = 'ПЕРЕЗАГРУЗКА НА ПАУЗЕ';
    statusDetail.textContent = 'НЕПОЛАДКИ В КООРДИНАТАХ';
    return;
  }

  statusMain.textContent = 'ПЕРЕСБОРКА КВАНТОВОГО ПРОСТРАНСТВА';
  statusDetail.textContent = 'ПРОВЕРКА КООРДИНАТ';
}

function complete() {
  state = 'complete';
  progress = 100;
  renderProgress();
  statusMain.textContent = 'СИСТЕМА ГОТОВА К РАБОТЕ';
  statusDetail.textContent = 'СОЕДИНЕНИЕ УСТАНОВЛЕНО';
  statusPulse.style.background = '#56e7b0';
  statusPulse.style.boxShadow = '0 0 10px #56e7b0';
  returnButton.hidden = true;
  document.body.classList.add('is-complete');
  window.setTimeout(beginSystemRestart, 1500);
}

function beginSystemRestart() {
  if (state !== 'complete') return;
  state = 'restarting';
  document.body.classList.remove('is-complete');
  document.body.classList.add('is-restarting');
  statusMain.textContent = 'ПЕРЕЗАПУСК КВАНТОВОГО ПРОСТРАНСТВА';
  statusDetail.textContent = 'СИСТЕМА СКОРО БУДЕТ ГОТОВА';
  window.setTimeout(() => { bootMessage.textContent = 'СИНХРОНИЗИРУЕМ НАПРАВЛЕНИЯ'; }, 1450);
  window.setTimeout(() => { bootMessage.textContent = 'ЗАПУСКАЕМ ГЛАВНЫЙ ЭКРАН'; }, 3150);
  window.setTimeout(() => { window.location.replace('./index.html?boot=1'); }, 5200);
}

startButton.addEventListener('click', () => {
  if (state !== 'ready') return;
  state = 'running';
  startButton.hidden = true;
  statusMain.textContent = 'ПЕРЕСБОРКА КВАНТОВОГО ПРОСТРАНСТВА';
  statusDetail.textContent = 'ПРОВЕРКА КООРДИНАТ';
});

function tick(now) {
  const elapsed = now - lastFrame;
  lastFrame = now;

  if (state === 'running') {
    progress += (elapsed / loadDuration) * 100;
    if (progress >= 100) complete();
  }

  renderProgress();
  if (state !== 'complete') requestAnimationFrame(tick);
}

document.addEventListener('keydown', event => {
  if (event.code === 'Space') {
    event.preventDefault();
    if (event.repeat || state === 'ready' || state === 'complete') return;
    setPaused(state !== 'paused');
    return;
  }

  const forward = event.code === 'ArrowRight' || event.code === 'ArrowUp';
  const backward = event.code === 'ArrowLeft' || event.code === 'ArrowDown';
  if (!forward && !backward) return;
  event.preventDefault();
  if (state === 'ready' || state === 'complete') return;

  progress = Math.max(0, Math.min(99, progress + (forward ? 1 : -1)));
  renderProgress();
});

requestAnimationFrame(tick);

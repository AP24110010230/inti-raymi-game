import { LEVELS } from './levels/levels.js';
import { traceSunbeam } from './engine/raycaster.js';
import { renderGame } from './ui/renderer.js';
import { sound } from './engine/audio.js';
import { ParticleSystem } from './engine/particles.js';

const canvas = document.getElementById('game-canvas');
const ctx = canvas.getContext('2d');
const levelBadge = document.getElementById('level-badge');
const levelName = document.getElementById('level-name');
const brazierDisplay = document.getElementById('brazier-display');
const scoreDisplay = document.getElementById('score-display');
const timerDisplay = document.getElementById('timer-display');
const timerBarFill = document.getElementById('timer-bar-fill');

const overlays = {
  start: document.getElementById('overlay-start'),
  help: document.getElementById('overlay-help'),
  levels: document.getElementById('overlay-levels'),
  clear: document.getElementById('overlay-clear'),
  fail: document.getElementById('overlay-fail'),
  victory: document.getElementById('overlay-victory')
};

const clearTitle = document.getElementById('clear-title');
const clearStats = document.getElementById('clear-stats');
const clearStars = document.getElementById('clear-stars');
const victoryStats = document.getElementById('victory-stats');
const victoryStars = document.getElementById('victory-stars');
const levelGrid = document.getElementById('level-grid');
const hintBanner = document.getElementById('hint-banner');
const hintText = document.getElementById('hint-text');
const btnHint = document.getElementById('btn-hint');
const btnMute = document.getElementById('btn-mute');

const particles = new ParticleSystem();
const STORAGE_KEY = 'inti_raymi_stars_v2';
const HINT_TIME_PENALTY = 10;
const HINT_SCORE_PENALTY = 300;
let savedStars = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');

let state = 'start';
let prevStateBeforeModal = 'start';
let currentLevelIndex = 0;
let level = structuredClone(LEVELS[0]);
let timeRemaining = level.timeLimit;
let totalScore = 0;
let totalTimeSaved = 0;
let hintUsed = false;
let activeMirror = null;
let hoveredMirror = null;
let prevLitStates = [];
let lastTime = performance.now();

function showOverlay(name) {
  Object.entries(overlays).forEach(([key, el]) => {
    el.classList.toggle('active', key === name);
  });
}

function renderStarsString(count) {
  return '★'.repeat(count) + '☆'.repeat(3 - count);
}

function calculateStars(remaining, limit, usedHint) {
  const ratio = remaining / limit;
  let stars = ratio >= 0.5 ? 3 : ratio >= 0.25 ? 2 : 1;
  if (usedHint) stars = Math.min(2, stars);
  return stars;
}

function calculateLevelScore(remaining, usedHint) {
  const raw = 1000 + Math.ceil(remaining) * 20 - (usedHint ? HINT_SCORE_PENALTY : 0);
  return Math.max(100, raw);
}

function buildLevelGrid() {
  levelGrid.innerHTML = '';
  LEVELS.forEach((lvl, idx) => {
    const stars = savedStars[idx] || 0;
    const card = document.createElement('div');
    card.className = 'level-card';
    card.innerHTML = `
      <div class="lvl-num">LEVEL ${idx + 1}</div>
      <div class="lvl-name">${lvl.name}</div>
      <div class="lvl-stars">${renderStarsString(stars)}</div>
    `;
    card.addEventListener('click', () => {
      sound.init();
      loadLevel(idx);
    });
    levelGrid.appendChild(card);
  });
}

function loadLevel(index) {
  currentLevelIndex = index;
  level = structuredClone(LEVELS[currentLevelIndex]);
  timeRemaining = level.timeLimit;
  hintUsed = false;
  prevLitStates = level.braziers.map(() => false);
  activeMirror = null;
  particles.clear();

  hintBanner.classList.remove('visible');
  btnHint.textContent = `💡 Hint (-${HINT_TIME_PENALTY}s)`;
  btnHint.classList.remove('hint-used-btn');

  levelBadge.textContent = `LEVEL ${currentLevelIndex + 1} / ${LEVELS.length}`;
  levelName.textContent = level.name;
  scoreDisplay.textContent = totalScore.toLocaleString();
  state = 'playing';
  showOverlay(null);
}

function getPointerPos(e) {
  const rect = canvas.getBoundingClientRect();
  const clientX = e.touches ? e.touches[0].clientX : e.clientX;
  const clientY = e.touches ? e.touches[0].clientY : e.clientY;
  return {
    x: (clientX - rect.left) * (canvas.width / rect.width),
    y: (clientY - rect.top) * (canvas.height / rect.height)
  };
}

function findMirrorAt(x, y) {
  return level.mirrors.find(m => !m.locked && Math.hypot(m.x - x, m.y - y) <= m.length / 2 + 14) || null;
}

function handlePointerDown(e) {
  if (state !== 'playing') return;
  sound.init();
  const pos = getPointerPos(e);
  activeMirror = findMirrorAt(pos.x, pos.y);
}

function handlePointerMove(e) {
  const pos = getPointerPos(e);
  if (activeMirror && state === 'playing') {
    if (e.cancelable) e.preventDefault();
    const newAngle = Math.atan2(pos.y - activeMirror.y, pos.x - activeMirror.x);
    if (Math.abs(newAngle - activeMirror.angle) > 0.04) {
      sound.playMirrorChime();
    }
    activeMirror.angle = newAngle;
  } else {
    hoveredMirror = findMirrorAt(pos.x, pos.y);
    canvas.style.cursor = hoveredMirror && state === 'playing' ? 'grab' : 'crosshair';
  }
}

function handlePointerUp() {
  activeMirror = null;
}

canvas.addEventListener('mousedown', handlePointerDown);
canvas.addEventListener('mousemove', handlePointerMove);
window.addEventListener('mouseup', handlePointerUp);

canvas.addEventListener('touchstart', handlePointerDown, { passive: false });
canvas.addEventListener('touchmove', handlePointerMove, { passive: false });
window.addEventListener('touchend', handlePointerUp);

canvas.addEventListener('wheel', e => {
  if (state !== 'playing') return;
  const target = activeMirror || hoveredMirror;
  if (!target || target.locked) return;
  e.preventDefault();
  sound.init();
  const step = (Math.PI / 180) * (e.deltaY > 0 ? 1.5 : -1.5);
  target.angle += step;
  sound.playMirrorChime();
}, { passive: false });

function toggleHint() {
  if (state !== 'playing') return;
  sound.init();

  if (!hintUsed) {
    hintUsed = true;
    timeRemaining = Math.max(0, timeRemaining - HINT_TIME_PENALTY);
    btnHint.textContent = '💡 Hint (Used)';
    btnHint.classList.add('hint-used-btn');

    sound.playTone(260, 0.22, 'triangle', 0.1);
    timerDisplay.classList.add('penalty-flash');
    setTimeout(() => timerDisplay.classList.remove('penalty-flash'), 700);
  }

  hintText.textContent = `${level.hint}  [-${HINT_TIME_PENALTY}s & -${HINT_SCORE_PENALTY} pts applied]`;
  hintBanner.classList.toggle('visible');
}

function openModal(name) {
  if (state === 'playing' || state === 'start' || state === 'victory') {
    prevStateBeforeModal = state;
  }
  state = 'paused';
  if (name === 'levels') buildLevelGrid();
  showOverlay(name);
}

function closeModal() {
  state = prevStateBeforeModal;
  showOverlay(state === 'playing' ? null : state);
}

function toggleMute() {
  sound.init();
  const muted = sound.toggleMute();
  btnMute.textContent = muted ? '🔇' : '🔊';
}

window.addEventListener('keydown', e => {
  const key = e.key.toLowerCase();
  if (key === 'r' && state === 'playing') loadLevel(currentLevelIndex);
  if (key === 'm') toggleMute();
  if (key === 'h') toggleHint();
  if (key === 'escape' && state === 'paused') closeModal();
});

document.getElementById('btn-play').addEventListener('click', () => {
  sound.init();
  totalScore = 0;
  totalTimeSaved = 0;
  loadLevel(0);
});
document.getElementById('btn-start-help').addEventListener('click', () => openModal('help'));
document.getElementById('btn-help').addEventListener('click', () => openModal('help'));
document.getElementById('btn-close-help').addEventListener('click', closeModal);
document.getElementById('btn-levels').addEventListener('click', () => openModal('levels'));
document.getElementById('btn-victory-levels').addEventListener('click', () => openModal('levels'));
document.getElementById('btn-close-levels').addEventListener('click', closeModal);
btnHint.addEventListener('click', toggleHint);
document.getElementById('btn-close-hint').addEventListener('click', () => hintBanner.classList.remove('visible'));
document.getElementById('btn-next').addEventListener('click', () => loadLevel(currentLevelIndex + 1));
document.getElementById('btn-retry').addEventListener('click', () => loadLevel(currentLevelIndex));
document.getElementById('btn-replay').addEventListener('click', () => {
  totalScore = 0;
  totalTimeSaved = 0;
  loadLevel(0);
});
document.getElementById('btn-reset').addEventListener('click', () => {
  if (state === 'playing') loadLevel(currentLevelIndex);
});
btnMute.addEventListener('click', toggleMute);

function loop(now) {
  const dt = Math.min(0.05, (now - lastTime) / 1000);
  lastTime = now;

  const { segments, hazardHit } = traceSunbeam(level, canvas.width, canvas.height, now * 0.001);

  if (state === 'playing') {
    const drainMultiplier = hazardHit ? 2.5 : 1;
    timeRemaining = Math.max(0, timeRemaining - dt * drainMultiplier);
    if (hazardHit) sound.playHazardZap();
  }

  level.braziers.forEach((b, i) => {
    if (b.lit && !prevLitStates[i] && state === 'playing') {
      sound.playBrazierIgnite();
      particles.spawnEmber(b.x, b.y, true);
    }
    if (b.lit && Math.random() < 0.25) {
      particles.spawnEmber(b.x, b.y, false);
    }
    prevLitStates[i] = b.lit;
  });

  particles.update(dt);

  const litCount = level.braziers.filter(b => b.lit).length;
  const timeRatio = timeRemaining / level.timeLimit;

  brazierDisplay.textContent = `${litCount} / ${level.braziers.length}`;
  timerDisplay.textContent = `${Math.ceil(timeRemaining)}s`;
  timerBarFill.style.width = `${Math.max(0, timeRatio * 100)}%`;

  renderGame(ctx, level, segments, activeMirror || hoveredMirror, timeRatio, particles, now, hazardHit);

  if (state === 'playing') {
    if (litCount === level.braziers.length) {
      const stars = calculateStars(timeRemaining, level.timeLimit, hintUsed);
      const levelScore = calculateLevelScore(timeRemaining, hintUsed);
      totalScore += levelScore;
      scoreDisplay.textContent = totalScore.toLocaleString();

      savedStars[currentLevelIndex] = Math.max(savedStars[currentLevelIndex] || 0, stars);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(savedStars));

      totalTimeSaved += Math.ceil(timeRemaining);
      sound.playLevelComplete();
      hintBanner.classList.remove('visible');

      const penaltyNote = hintUsed ? ` • Hint penalty: -${HINT_TIME_PENALTY}s, -${HINT_SCORE_PENALTY} pts (max 2★)` : '';

      if (currentLevelIndex === LEVELS.length - 1) {
        state = 'victory';
        const totalStars = Object.values(savedStars).reduce((a, b) => a + b, 0);
        victoryStars.textContent = `${totalStars} / ${LEVELS.length * 3} ★`;
        victoryStats.textContent = `Final Score: ${totalScore.toLocaleString()} pts • Illuminated all ${LEVELS.length} courtyards with ${totalTimeSaved}s to spare!`;
        showOverlay('victory');
      } else {
        state = 'clear';
        clearStars.textContent = renderStarsString(stars);
        clearTitle.textContent = `${level.name} Illuminated!`;
        clearStats.textContent = `+${levelScore.toLocaleString()} pts • ${Math.ceil(timeRemaining)}s remaining${penaltyNote}`;
        showOverlay('clear');
      }
    } else if (timeRemaining <= 0) {
      state = 'fail';
      sound.playSunsetFail();
      hintBanner.classList.remove('visible');
      showOverlay('fail');
    }
  }

  requestAnimationFrame(loop);
}

requestAnimationFrame(loop);

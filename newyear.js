const figures = [
  { id: 'bow', name: 'БАНТ' },
  { id: 'snowflake', name: 'СНЕЖИНКА' },
  { id: 'tree', name: 'ЁЛОЧКА' },
  { id: 'star', name: 'ЗВЕЗДА' },
  { id: 'gift', name: 'ПОДАРОК' }
];

const colors = [
  { id: 'orange', name: 'Оранжевый', hex: '#ff7b00' },
  { id: 'red', name: 'Красный', hex: '#ef101b' },
  { id: 'green', name: 'Зелёный', hex: '#00a65a' },
  { id: 'blue', name: 'Голубой', hex: '#079dcc' },
  { id: 'yellow', name: 'Жёлтый', hex: '#f2d500' }
];

const figureOptions = document.getElementById('figureOptions');
const colorOptions = document.getElementById('colorOptions');
const selectedPieces = document.getElementById('selectedPieces');
const emptySet = document.getElementById('emptySet');
const addPieceButton = document.getElementById('addPieceButton');
const startShowButton = document.getElementById('startShowButton');
const builderView = document.getElementById('builderView');
const showcaseView = document.getElementById('showcaseView');
const ornamentField = document.getElementById('ornamentField');
const chosenGallery = document.getElementById('chosenGallery');
const vortex = document.getElementById('vortex');
const vortexParticles = document.getElementById('vortexParticles');

let activeFigure = null;
let activeColor = null;
let chosenPieces = [];
let screenState = 'builder';

const figureById = new Map(figures.map(figure => [figure.id, figure]));
const colorById = new Map(colors.map(color => [color.id, color]));

const ornamentArtwork = {
  bow: color => `<path fill="${color}" d="M47 39C31 23 10 15 7 28 3 43 23 49 43 46 28 56 23 67 19 82l11-5 8 10 8-30-3-7C27 57 11 53 8 45c14 8 25 4 38-1zm6 0c16-16 37-24 40-11 4 15-16 21-36 18 15 10 20 21 24 36l-11-5-8 10-8-30 3-7c16 7 32 3 35-5-14 8-25 4-38-1z"/><path fill="${color}" d="m42 37 8-7 8 7-5 12 9 28-12-9-12 9 9-28z"/>`,
  snowflake: color => `<g fill="none" stroke="${color}" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"><path d="M50 9v82M14.5 29.5l71 41M14.5 70.5l71-41"/><path d="m50 24-10-9m10 9 10-9M50 76l-10 9m10-9 10 9M24 35l-13 1m13-1 1-13M76 65l13-1m-13 1-1 13M24 65l-13-1m13 1 1 13M76 35l13 1m-13-1-1-13"/></g>`,
  tree: color => `<path fill="${color}" d="m50 5-9 15h7L35 36h8L27 55h14L18 76h25v12h14V76h25L59 55h14L57 36h8L52 20h7z"/><path fill="none" stroke="#fff7d1" stroke-width="3" stroke-linecap="round" d="M37 39q13 8 26 0M31 58q19 10 38 0M25 77q25 12 50 0"/><g fill="#fff7d1"><circle cx="50" cy="30" r="3"/><circle cx="43" cy="50" r="3"/><circle cx="59" cy="67" r="3"/><circle cx="49" cy="78" r="2.5"/></g>`,
  star: color => `<path fill="${color}" d="m50 5 12.7 26.1 28.8 4.2-20.8 20.3 4.9 28.7L50 70.1 24.4 84.3l4.9-28.7L8.5 35.3l28.8-4.2z"/>`,
  gift: color => `<path fill="${color}" d="M13 38h74v53H13zM7 29h86v15H7zM44 37h12v54H44z"/><path fill="none" stroke="${color}" stroke-width="8" stroke-linecap="round" d="M50 29C30 29 24 20 30 14c7-6 15 1 20 15m0 0c0-14 8-21 15-15 6 6 0 15-15 15"/><path fill="none" stroke="#fff7d1" stroke-width="3" d="M50 44v46"/>`
};

function svgFor(figureId, color) {
  const figure = figureById.get(figureId);
  return `<svg class="ornament-svg" viewBox="0 0 100 100" role="img" aria-label="${figure.name}">${ornamentArtwork[figureId](color.hex)}</svg>`;
}

function renderFigureOptions() {
  figureOptions.innerHTML = figures.map(figure => `
    <button class="figure-option" type="button" data-figure="${figure.id}" aria-pressed="false">
      <span class="figure-icon">${svgFor(figure.id, { hex: '#c9f3ff' })}</span>
      <span class="figure-name">${figure.name}</span>
      <span class="figure-check">✓</span>
    </button>`).join('');
}

function renderColorOptions() {
  colorOptions.innerHTML = colors.map(color => `
    <button class="color-option" type="button" data-color="${color.id}" aria-label="${color.name}" aria-pressed="false" style="--swatch:${color.hex}">
      <span></span><small>${color.name}</small>
    </button>`).join('');
}

function renderSet() {
  selectedPieces.querySelectorAll('.piece-chip').forEach(chip => chip.remove());
  emptySet.hidden = chosenPieces.length > 0;
  chosenPieces.forEach((piece, index) => {
    const figure = figureById.get(piece.figureId);
    const color = colorById.get(piece.colorId);
    const chip = document.createElement('div');
    chip.className = 'piece-chip';
    chip.innerHTML = `${svgFor(figure.id, color)}<span><b>${figure.name}</b><small>${color.name}</small></span><button type="button" data-remove="${index}" aria-label="Убрать ${figure.name}, цвет ${color.name}">×</button>`;
    selectedPieces.append(chip);
  });
  startShowButton.disabled = chosenPieces.length === 0;
}

function renderAllOrnaments() {
  const combos = figures.flatMap(figure => colors.map(color => ({ figureId: figure.id, colorId: color.id })));
  ornamentField.innerHTML = combos.map((piece, index) => {
    const figure = figureById.get(piece.figureId);
    const color = colorById.get(piece.colorId);
    return `<div class="ornament-item" style="--float-delay:${(index % 7) * -.43}s;--turn:${index % 2 ? 1 : -1}">${svgFor(figure.id, color)}</div>`;
  }).join('');
}

function renderChosenGallery() {
  chosenGallery.innerHTML = chosenPieces.map((piece, index) => {
    const figure = figureById.get(piece.figureId);
    const color = colorById.get(piece.colorId);
    return `<article class="hero-ornament" style="--hero-delay:${Math.min(index * 70, 1050)}ms">
      <div class="hero-symbol">${svgFor(figure.id, color)}</div>
    </article>`;
  }).join('');
}

function addVortexParticles() {
  vortexParticles.innerHTML = Array.from({ length: 28 }, (_, index) => {
    const angle = (index / 28) * 360 + Math.random() * 12;
    const radius = 110 + Math.random() * 250;
    const delay = Math.random() * .65;
    return `<i style="--angle:${angle}deg;--radius:${radius}px;--particle-delay:${delay}s"></i>`;
  }).join('');
}

function chooseFigure(button) {
  activeFigure = button.dataset.figure;
  figureOptions.querySelectorAll('.figure-option').forEach(option => {
    const active = option === button;
    option.classList.toggle('is-active', active);
    option.setAttribute('aria-pressed', String(active));
  });
  updateAddButton();
}

function chooseColor(button) {
  activeColor = button.dataset.color;
  colorOptions.querySelectorAll('.color-option').forEach(option => {
    const active = option === button;
    option.classList.toggle('is-active', active);
    option.setAttribute('aria-pressed', String(active));
  });
  updateAddButton();
}

function updateAddButton() {
  addPieceButton.disabled = !activeFigure || !activeColor;
}

function addSelectedPiece() {
  if (!activeFigure || !activeColor) return;
  const duplicate = chosenPieces.some(piece => piece.figureId === activeFigure && piece.colorId === activeColor);
  if (duplicate) return;
  chosenPieces.push({ figureId: activeFigure, colorId: activeColor });
  renderSet();
}

function showAllFigures() {
  screenState = 'showcase';
  document.body.classList.add('showcase-mode');
  builderView.hidden = true;
  showcaseView.hidden = false;
  showcaseView.classList.remove('is-mixing', 'is-revealed');
  ornamentField.hidden = false;
  chosenGallery.innerHTML = '';
  renderAllOrnaments();
  addVortexParticles();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function returnToBuilder() {
  screenState = 'builder';
  document.body.classList.remove('showcase-mode');
  showcaseView.hidden = true;
  builderView.hidden = false;
  showcaseView.classList.remove('is-mixing', 'is-revealed');
  ornamentField.hidden = false;
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

async function revealChosenSet() {
  if (screenState !== 'showcase') return;
  screenState = 'mixing';
  showcaseView.classList.add('is-mixing');
  const vortexRect = vortex.getBoundingClientRect();
  const centerX = vortexRect.left + vortexRect.width / 2;
  const centerY = vortexRect.top + vortexRect.height / 2;
  const animations = [...ornamentField.children].map((item, index) => {
    const rect = item.getBoundingClientRect();
    const dx = centerX - (rect.left + rect.width / 2);
    const dy = centerY - (rect.top + rect.height / 2);
    const direction = index % 2 ? 1 : -1;
    const turns = direction * (1.5 + (index % 2) * .5);
    const duration = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 1 : 2150 + (index % 5) * 110;
    const delay = (index % 7) * 32;
    return item.animate([
      { transform: 'translate3d(0,0,0) rotate(0deg) scale(1)', opacity: .9, filter: 'brightness(1)' },
      { offset: .24, transform: `translate3d(${dx * .18}px,${dy * .18}px,0) rotate(${turns * 105}deg) scale(1.28)`, opacity: 1, filter: 'brightness(1.18)' },
      { offset: .62, transform: `translate3d(${dx * .72}px,${dy * .72}px,0) rotate(${turns * 310}deg) scale(.62)`, opacity: .82, filter: 'brightness(1.32)' },
      { transform: `translate3d(${dx}px,${dy}px,0) rotate(${turns * 360}deg) scale(.04)`, opacity: 0, filter: 'brightness(1.5)' }
    ], { duration, delay, easing: 'cubic-bezier(.15,.72,.2,1)', fill: 'forwards' });
  });
  await Promise.all(animations.map(animation => animation.finished.catch(() => undefined)));
  if (screenState !== 'mixing') return;
  ornamentField.hidden = true;
  renderChosenGallery();
  screenState = 'revealed';
  showcaseView.classList.remove('is-mixing');
  showcaseView.classList.add('is-revealed');
}

figureOptions.addEventListener('click', event => {
  const button = event.target.closest('.figure-option');
  if (button) chooseFigure(button);
});

colorOptions.addEventListener('click', event => {
  const button = event.target.closest('.color-option');
  if (button) chooseColor(button);
});

selectedPieces.addEventListener('click', event => {
  const button = event.target.closest('[data-remove]');
  if (!button) return;
  chosenPieces.splice(Number(button.dataset.remove), 1);
  renderSet();
});

addPieceButton.addEventListener('click', addSelectedPiece);
startShowButton.addEventListener('click', showAllFigures);

document.addEventListener('keydown', event => {
  const revealKey = event.code === 'KeyI' || ['i', 'ш'].includes(event.key.toLowerCase());
  if (event.key === 'Escape' && ['showcase', 'mixing', 'revealed'].includes(screenState)) {
    event.preventDefault();
    returnToBuilder();
    return;
  }
  if (!revealKey || event.repeat || event.metaKey || event.ctrlKey || event.altKey || screenState !== 'showcase') return;
  event.preventDefault();
  revealChosenSet();
});

renderFigureOptions();
renderColorOptions();
renderSet();

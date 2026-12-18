const icon = (markup) => `<svg class="tile-icon" viewBox="0 0 40 40" aria-hidden="true">${markup}</svg>`;

const icons = {
  it: icon('<rect x="6" y="6" width="28" height="22" rx="2"/><path d="M3 33h34l-3-5H6zM10 10h20v14H10z"/>'),
  design: icon('<path d="M5 33V17h8v6h6V11h8V6h8v27zM10 21h2m12-6h2m4-5h2M4 36h32"/>'),
  robo: icon('<rect x="8" y="11" width="24" height="20" rx="5"/><path d="M20 6v5m-6 10v.1m12-.1v.1M15 27h10m-11 9v-5m14 5v-5M4 16h4m24 0h4"/><circle cx="15" cy="21" r="1.5"/><circle cx="25" cy="21" r="1.5"/>'),
  media: icon('<rect x="5" y="8" width="30" height="24" rx="4"/><path d="M17 14v12l10-6zM9 4h22"/>'),
  tech: icon('<rect x="10" y="10" width="20" height="20" rx="2"/><path d="M15 4v6m10-6v6M15 30v6m10-6v6M4 15h6m-6 10h6m20-10h6m-6 10h6"/>'),
  photon: icon('<path d="M1 20h8l7-12 13 12-13 12-7-12m19-8 8-5m-8 13h9m-9 8 8 5"/>'),
  vr: icon('<path d="M5 15q0-5 5-5h20q5 0 5 5v11q0 5-5 5h-6l-4-4-4 4h-6q-5 0-5-5zM10 10V7h20v3"/><circle cx="14" cy="21" r="4"/><circle cx="26" cy="21" r="4"/><path d="M18 21h4"/>'),
  bioNano: icon('<path d="M6 31C7 17 16 8 29 7c0 12-7 21-19 24M7 34c5-9 11-15 20-21"/><path d="m29 20 5 3v6l-5 3-5-3v-6zM34 23l4-2m-4 8 4 2"/>'),
  technoFashion: icon('<path d="m13 7 7-3 7 3 8 5-4 7-5-3v19H14V16l-5 3-4-7z"/><path d="M20 20h7m-3.5-3.5v7"/><circle cx="27" cy="20" r="1.5"/>'),
  space: icon('<ellipse cx="20" cy="20" rx="17" ry="7" transform="rotate(-28 20 20)"/><circle cx="20" cy="20" r="8"/><path d="m27 11 3-5M10 29l-3 5"/>'),
  aero: icon('<path d="M4 19 36 5 24 35l-6-12zM18 23 36 5M18 23l-2 10 8 2"/>')
};

const topItems = [
  { name: 'IT', icon: 'it' },
  { name: 'ПРОМЫШЛЕННЫЙ ДИЗАЙН', icon: 'design' },
  { name: 'РОБО', icon: 'robo' },
  { name: 'МЕДИА', icon: 'media' },
  { name: 'ХАЙТЕК', icon: 'tech' }
];

const bottomItems = [
  { name: 'ФОТОНИКА', icon: 'photon' },
  { name: 'VR', icon: 'vr' },
  { name: 'БИО-НАНО', icon: 'bioNano' },
  { name: 'ТЕХНОМОДА', icon: 'technoFashion' },
  { name: 'КОСМО', icon: 'space' },
  { name: 'АЭРО', icon: 'aero' }
];

const selection = new Set();
const quantumGrid = document.getElementById('quantumGrid');

if (new URLSearchParams(window.location.search).has('boot')) {
  document.body.classList.add('system-booting');
  window.history.replaceState(null, '', `${window.location.pathname}${window.location.hash}`);
  window.setTimeout(() => document.body.classList.remove('system-booting'), 2800);
}

function renderQuantum({ name, icon: iconKey }) {
  return `<button class="quantum-card" type="button" aria-pressed="false" aria-label="${name}: не выбрано" data-name="${name}">
    ${icons[iconKey]}
    <span class="tile-name">${name}</span>
    <span class="tile-lamp" aria-hidden="true"></span>
  </button>`;
}

document.getElementById('quantumsTop').innerHTML = topItems.map(renderQuantum).join('');
document.getElementById('quantumsBottom').innerHTML = bottomItems.map(renderQuantum).join('');

quantumGrid.addEventListener('click', (event) => {
  const tile = event.target.closest('.quantum-card');
  if (!tile) return;

  const { name } = tile.dataset;
  const chosen = !selection.has(name);
  if (chosen) selection.add(name);
  else selection.delete(name);

  tile.classList.toggle('selected', chosen);
  tile.setAttribute('aria-pressed', String(chosen));
  tile.setAttribute('aria-label', `${name}: ${chosen ? 'выбрано' : 'не выбрано'}`);
});

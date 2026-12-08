const virusPointer = document.getElementById('virusPointer');
const virusImage = virusPointer.querySelector('img');
const virusVariants = Array.from({ length: 10 }, (_, index) => index === 8 ? 'virus-09.svg' : `virus-${String(index + 1).padStart(2, '0')}.png`);
let virusIndex = 0;
let nativeCursorEnabled = false;
let pointerX = -1;
let pointerY = -1;

virusVariants.slice(1).forEach(source => {
  const preload = new Image();
  preload.src = source;
});

document.addEventListener('pointermove', event => {
  if (event.pointerType === 'touch') return;
  pointerX = event.clientX;
  pointerY = event.clientY;
  if (nativeCursorEnabled) return;
  virusPointer.style.transform = `translate3d(${event.clientX - 33.35}px,${event.clientY - 33.35}px,0)`;
  virusPointer.classList.add('visible');
});

document.addEventListener('keydown', event => {
  const isCursorToggle = event.code === 'KeyQ' || ['q', 'й'].includes(event.key.toLowerCase());
  if (!isCursorToggle || event.repeat || event.metaKey || event.ctrlKey || event.altKey) return;
  if (event.target instanceof HTMLElement && (event.target.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(event.target.tagName))) return;
  event.preventDefault();
  nativeCursorEnabled = !nativeCursorEnabled;
  document.body.classList.toggle('native-cursor', nativeCursorEnabled);
  if (nativeCursorEnabled) {
    virusPointer.classList.remove('visible');
  } else if (pointerX >= 0 && pointerY >= 0) {
    virusPointer.style.transform = `translate3d(${pointerX - 33.35}px,${pointerY - 33.35}px,0)`;
    virusPointer.classList.add('visible');
  }
});

document.addEventListener('pointerout', event => {
  if (!event.relatedTarget) virusPointer.classList.remove('visible');
});

window.addEventListener('blur', () => virusPointer.classList.remove('visible'));

window.setInterval(() => {
  if (document.hidden) return;
  virusPointer.classList.add('bursting');
  window.setTimeout(() => {
    virusIndex = (virusIndex + 1) % virusVariants.length;
    virusImage.src = virusVariants[virusIndex];
  }, 245);
  window.setTimeout(() => virusPointer.classList.remove('bursting'), 520);
}, 7000);

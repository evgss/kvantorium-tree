const virusPointer = document.getElementById('virusPointer');
let nativeCursorEnabled = false;
let pointerX = -1;
let pointerY = -1;

function moveVirusCursor(event) {
  if (event.pointerType === 'touch' || !virusPointer) return;

  pointerX = event.clientX;
  pointerY = event.clientY;
  if (nativeCursorEnabled) return;

  virusPointer.style.transform = `translate3d(${pointerX - 33.35}px, ${pointerY - 33.35}px, 0)`;
  virusPointer.classList.add('visible');
}

const pointerEvent = 'PointerEvent' in window ? 'pointermove' : 'mousemove';
document.addEventListener(pointerEvent, moveVirusCursor, { passive: true });

document.addEventListener('keydown', (event) => {
  const toggleKey = event.code === 'KeyQ' || ['q', 'й'].includes(event.key.toLowerCase());
  if (!toggleKey || event.repeat || event.metaKey || event.ctrlKey || event.altKey) return;
  if (event.target instanceof HTMLElement && (event.target.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(event.target.tagName))) return;

  event.preventDefault();
  nativeCursorEnabled = !nativeCursorEnabled;
  document.body.classList.toggle('native-cursor', nativeCursorEnabled);

  if (nativeCursorEnabled) {
    virusPointer.classList.remove('visible');
  } else if (pointerX >= 0 && pointerY >= 0) {
    virusPointer.style.transform = `translate3d(${pointerX - 33.35}px, ${pointerY - 33.35}px, 0)`;
    virusPointer.classList.add('visible');
  }
});

document.addEventListener('pointerout', (event) => {
  if (!event.relatedTarget) virusPointer.classList.remove('visible');
});

window.addEventListener('blur', () => virusPointer.classList.remove('visible'));

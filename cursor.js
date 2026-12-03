const virusPointer = document.getElementById('virusPointer');
const virusImage = virusPointer.querySelector('img');
const virusVariants = Array.from({ length: 10 }, (_, index) => index === 8 ? 'virus-09.svg' : `virus-${String(index + 1).padStart(2, '0')}.png`);
let virusIndex = 0;

virusVariants.slice(1).forEach(source => {
  const preload = new Image();
  preload.src = source;
});

document.addEventListener('pointermove', event => {
  if (event.pointerType === 'touch') return;
  virusPointer.style.transform = `translate3d(${event.clientX - 33.35}px,${event.clientY - 33.35}px,0)`;
  virusPointer.classList.add('visible');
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

document.addEventListener('keydown', event => {
  if (event.key === 'Tab') document.documentElement.dataset.inputModality = 'keyboard';
}, true);

document.addEventListener('pointerdown', () => {
  document.documentElement.dataset.inputModality = 'pointer';
}, true);

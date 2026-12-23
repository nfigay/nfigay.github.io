(() => {
  const button = document.querySelector('[data-back-to-top]');
  if (!button) return;

  const update = () => {
    button.classList.toggle('visible', window.scrollY > 350);
  };

  window.addEventListener('scroll', update, { passive: true });
  update();
})();

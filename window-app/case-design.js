(() => {
  const tabs = [...document.querySelectorAll('[data-scenario]')];
  const panels = [...document.querySelectorAll('.scenario-panel')];
  const scenarioSelect = document.querySelector('#scenario-select');
  const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

  function chooseScenario(index, focus = false) {
    tabs.forEach((tab, i) => {
      const selected = i === index;
      tab.setAttribute('aria-selected', String(selected));
      tab.tabIndex = selected ? 0 : -1;
      panels[i].hidden = !selected;
    });
    scenarioSelect.value = String(index);
    if (focus) tabs[index].focus();
    requestAnimationFrame(() => updateGallery(panels[index]));
  }
  tabs.forEach((tab, index) => {
    tab.addEventListener('click', () => chooseScenario(index));
    tab.addEventListener('keydown', event => {
      let next;
      if (event.key === 'ArrowDown' || event.key === 'ArrowRight') next = (index + 1) % tabs.length;
      if (event.key === 'ArrowUp' || event.key === 'ArrowLeft') next = (index - 1 + tabs.length) % tabs.length;
      if (event.key === 'Home') next = 0;
      if (event.key === 'End') next = tabs.length - 1;
      if (next !== undefined) { event.preventDefault(); chooseScenario(next, true); }
    });
  });
  scenarioSelect.addEventListener('change', () => chooseScenario(Number(scenarioSelect.value)));

  function updateGallery(panel) {
    if (panel.hidden) return;
    const gallery = panel.querySelector('.screen-gallery');
    const cards = [...gallery.querySelectorAll('.screen-card')];
    const index = Math.max(0, Math.min(cards.length - 1, Math.round(gallery.scrollLeft / (cards[0].offsetWidth + parseFloat(getComputedStyle(gallery).gap)))));
    panel.querySelector('.gallery-position').textContent = `${index + 1} из ${cards.length}`;
    panel.querySelector('[data-gallery="prev"]').disabled = gallery.scrollLeft <= 2;
    panel.querySelector('[data-gallery="next"]').disabled = gallery.scrollLeft + gallery.clientWidth >= gallery.scrollWidth - 2;
  }
  panels.forEach(panel => {
    const gallery = panel.querySelector('.screen-gallery');
    gallery.addEventListener('scroll', () => updateGallery(panel), { passive: true });
    panel.querySelectorAll('[data-gallery]').forEach(button => button.addEventListener('click', () => {
      const distance = gallery.querySelector('.screen-card').offsetWidth + parseFloat(getComputedStyle(gallery).gap);
      gallery.scrollBy({ left: distance * (button.dataset.gallery === 'next' ? 1 : -1), behavior: reduced() ? 'instant' : 'smooth' });
    }));
    new ResizeObserver(() => updateGallery(panel)).observe(gallery);
  });

})();

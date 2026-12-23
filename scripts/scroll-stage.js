(() => {
  const ids = [
    'research',
    'expertise',
    'publications',
    'lab',
    'about'
  ];

  const sections = ids.map(id => document.getElementById(id));
  if (sections.some(s => !s)) {
    console.warn('Beyond Babel: sections incomplètes');
    return;
  }

  const first = sections[0];
  const track = document.createElement('div');
  const stage = document.createElement('div');
  const spacer = document.createElement('div');

  track.className = 'bb-scroll-track';
  track.id = 'explore';
  stage.className = 'bb-stage';
  spacer.className = 'bb-stage-spacer';
  spacer.setAttribute('aria-hidden', 'true');

  first.before(track);
  track.append(stage);

  const fr = document.documentElement.lang === 'fr';
  const labels = [];

  sections.forEach((section, index) => {
    const content = section.querySelector(':scope > .container');
    const heading = section.querySelector('h2');
    const number = section.querySelector('.section-number');

    const label = heading?.textContent?.trim() || ids[index];
    labels.push(label);

    section.classList.add('bb-panel');

    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'bb-panel-heading';

    const text = document.createElement('span');
    text.textContent =
      String(index + 1).padStart(2, '0') + ' · ' + label;

    const chevron = document.createElement('span');
    chevron.className = 'bb-panel-chevron';
    chevron.textContent = '⌄';
    chevron.setAttribute('aria-hidden', 'true');

    button.append(text, chevron);
    button.setAttribute('aria-controls', 'bb-body-' + ids[index]);
    button.setAttribute('aria-expanded', 'false');

    if (content) {
      content.id = 'bb-body-' + ids[index];
      content.inert = true;
    }

    // Conserver les contenus hérités de v0.2.
    section.querySelectorAll('.section-disclosure')
      .forEach(panel => panel.open = true);

    section.prepend(button);
    stage.append(section);

    button.addEventListener('click', () => jumpTo(index));
  });

  stage.append(spacer);

  const motion = window.matchMedia(
    '(prefers-reduced-motion: reduce)'
  );

  const header = document.querySelector('.site-header');

  let stageHeight = 600;
  let segment = 600;
  let startY = 0;
  let active = -2;
  let scheduled = false;

  function dimensions() {
    const headerHeight = header?.getBoundingClientRect().height || 80;
    document.documentElement.style.setProperty(
      '--bb-header', headerHeight + 'px'
    );

    stageHeight = stage.getBoundingClientRect().height;
    segment = stageHeight;

    // 0,45 écran pour la vue d'ensemble,
    // puis 1 écran par panneau.
    track.style.height = (stageHeight * 6.45) + 'px';

    const rect = track.getBoundingClientRect();
    startY = window.scrollY + rect.top;

    render(active < -1 ? -1 : active, true);
  }

  function render(index, force = false) {
    if (index === active && !force) return;

    active = index;

    const gap = parseFloat(getComputedStyle(stage).rowGap) || 7;
    const style = getComputedStyle(stage);
    const padding =
      parseFloat(style.paddingTop) +
      parseFloat(style.paddingBottom);

    const closedHeight = 58;
    const space = Math.max(
      0, stageHeight - padding - gap * 5 -
      closedHeight * 5
    );

    const rows = sections.map((section, i) => {
      const open = i === active;
      section.classList.toggle('is-active', open);

      const button = section.querySelector('.bb-panel-heading');
      const body = section.querySelector(':scope > .container');

      button.setAttribute('aria-expanded', String(open));
      if (body) body.inert = !open;

      return (open ? closedHeight + space : closedHeight) + 'px';
    });

    rows.push(active < 0 ? space + 'px' : '0px');
    stage.style.gridTemplateRows = rows.join(' ');
  }

  function update() {
    scheduled = false;

    const progress = window.scrollY - startY;
    const overviewLength = stageHeight * 0.45;

    let next = -1;

    if (progress >= overviewLength) {
      next = Math.min(
        4,
        Math.floor((progress - overviewLength) / segment)
      );
    }

    render(next);
  }

  function schedule() {
    if (scheduled) return;
    scheduled = true;
    requestAnimationFrame(update);
  }

  function jumpTo(index) {
    const target = startY +
      stageHeight * 0.45 +
      (index + 0.12) * segment;

    window.scrollTo({
      top: target,
      behavior: motion.matches ? 'instant' : 'smooth'
    });
  }

  document.addEventListener('click', event => {
    const anchor = event.target.closest('a[href^="#"]');
    if (!anchor) return;

    const id = anchor.getAttribute('href').slice(1);
    const index = ids.indexOf(id);

    if (index < 0) return;

    event.preventDefault();
    history.replaceState(null, '', '#' + id);
    jumpTo(index);
  });

  // Éviter qu'un panneau fermé conserve un focus invisible.
  document.addEventListener('focusin', event => {
    const section = event.target.closest('.bb-panel');
    if (!section) return;

    const index = sections.indexOf(section);
    if (index !== active) jumpTo(index);
  });

  window.addEventListener('scroll', schedule, {
    passive: true
  });

  window.addEventListener('resize', () => {
    dimensions();
    schedule();
  });

  dimensions();
  render(-1);
  schedule();

  // Accès direct par une URL comportant un fragment.
  const hash = location.hash.slice(1);
  const initialIndex = ids.indexOf(hash);

  if (initialIndex >= 0) {
    requestAnimationFrame(() => jumpTo(initialIndex));
  }

  console.info(
    'Beyond Babel v0.5 : navigation stable, 5 panneaux'
  );
})();

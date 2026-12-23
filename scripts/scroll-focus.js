(() => {
  const sectionIds = [
    'research',
    'expertise',
    'publications',
    'lab'
  ];

  const sections = sectionIds
    .map(id => document.getElementById(id))
    .filter(Boolean);

  if (sections.length !== sectionIds.length) return;

  // Transformer chaque zone en conteneur animé.
  for (const section of sections) {
    const container = section.querySelector(':scope > .container');
    const heading = container?.querySelector(':scope > h2');

    if (!container || !heading) return;
    if (container.querySelector('.fold-shell')) continue;

    const shell = document.createElement('div');
    shell.className = 'fold-shell';

    const body = document.createElement('div');
    body.className = 'fold-body';

    let node = heading.nextSibling;

    while (node) {
      const next = node.nextSibling;
      body.appendChild(node);
      node = next;
    }

    shell.appendChild(body);
    container.appendChild(shell);

    // Les sections existantes peuvent contenir des
    // éléments <details> : les garder ouverts.
    body.querySelectorAll('.section-disclosure')
      .forEach(panel => {
        panel.open = true;
        panel.querySelector('summary')?.setAttribute(
          'data-manual-detail', ''
        );
      });

    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'fold-toggle';
    button.setAttribute('aria-expanded', 'true');
    button.setAttribute(
      'aria-label',
      document.documentElement.lang === 'fr'
        ? 'Replier ou déplier ' + heading.textContent
        : 'Collapse or expand ' + heading.textContent
    );

    const symbol = document.createElement('span');
    symbol.textContent = '⌃';
    symbol.setAttribute('aria-hidden', 'true');
    button.appendChild(symbol);

    heading.appendChild(button);

    section.dataset.foldState = 'open';

    button.addEventListener('click', () => {
      const open = section.dataset.foldState !== 'open';
      setOpen(section, open);
    });
  }

  function setOpen(section, open) {
    const state = open ? 'open' : 'closed';
    if (section.dataset.foldState === state) return;

    section.dataset.foldState = state;

    const button = section.querySelector('.fold-toggle');
    button?.setAttribute('aria-expanded', String(open));
  }

  let activeIndex = 0;
  let previousY = window.scrollY;
  let direction = 0;
  let lockedUntil = 0;
  let ticking = false;

  function activate(index) {
    if (index === activeIndex) return;

    activeIndex = index;

    sections.forEach((section, i) => {
      setOpen(section, i === activeIndex);
    });

    // Éviter les oscillations de focus pendant
    // la transition de hauteur.
    lockedUntil = performance.now() + 550;
  }

  function refresh() {
    const y = window.scrollY;
    const delta = y - previousY;

    if (Math.abs(delta) > 2) {
      direction = Math.sign(delta);
    }

    previousY = y;

    if (performance.now() < lockedUntil) {
      ticking = false;
      return;
    }

    const reference = window.innerHeight * 0.43;

    // Chercher la section dont le bandeau est
    // le plus pertinent dans le champ de lecture.
    const candidates = sections.map((section, i) => {
      const rect = section.getBoundingClientRect();

      const distance = reference < rect.top
        ? rect.top - reference
        : reference > rect.bottom
          ? reference - rect.bottom
          : 0;

      return { index: i, distance, rect };
    });

    candidates.sort((a, b) => a.distance - b.distance);

    const next = candidates[0];

    if (next && next.index !== activeIndex) {
      const current = sections[activeIndex]
        .getBoundingClientRect();

      const movingDown =
        direction > 0 &&
        next.index > activeIndex &&
        current.bottom < reference;

      const movingUp =
        direction < 0 &&
        next.index < activeIndex &&
        next.rect.top < reference;

      if (movingDown || movingUp) {
        activate(next.index);
      }
    }

    ticking = false;
  }

  // Au départ, une seule zone est développée
  // lorsque les sections de recherche sont atteintes.
  // Avant cela, conserver la mise en page initiale.
  let initialized = false;

  function onScroll() {
    if (!initialized &&
        sections[0].getBoundingClientRect().top <
        window.innerHeight * 0.65) {
      initialized = true;
      activeIndex = 0;

      sections.forEach((section, i) => {
        setOpen(section, i === 0);
      });

      lockedUntil = performance.now() + 550;
    }

    if (initialized && !ticking) {
      ticking = true;
      requestAnimationFrame(refresh);
    }
  }

  window.addEventListener('scroll', onScroll, {
    passive: true
  });

  // Le focus clavier réactive la section concernée.
  document.addEventListener('focusin', event => {
    const section = event.target.closest(
      '#research, #expertise, #publications, #lab'
    );

    if (!section) return;

    const index = sections.indexOf(section);
    if (index >= 0 && initialized) {
      activate(index);
    }
  });

  // Navigation par liens d'ancrage.
  document.addEventListener('click', event => {
    const link = event.target.closest('a[href^="#"]');
    const id = link?.getAttribute('href')?.slice(1);
    const index = sectionIds.indexOf(id);

    if (index >= 0) {
      initialized = true;
      activate(index);
    }
  });

  console.info(
    'Beyond Babel : conteneurs adaptatifs actifs'
  );
})();

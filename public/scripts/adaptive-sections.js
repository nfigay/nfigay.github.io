(() => {
  const ids = [
    'research',
    'expertise',
    'publications',
    'lab',
    'about'
  ];

  const sections = ids.map(id => document.getElementById(id));
  if (sections.some(section => !section)) return;

  const reducedMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)'
  );

  const headers = [];

  // Construire une structure identique pour les cinq sections.
  sections.forEach((section, index) => {
    const original = section.querySelector(':scope > .container');
    const title = original?.querySelector('h2');
    const number = original?.querySelector('.section-number');

    if (!original || !title) {
      throw new Error('Adaptive section incompatible: ' + ids[index]);
    }

    const header = document.createElement('div');
    header.className = 'container adaptive-heading';

    if (number) header.appendChild(number);
    header.appendChild(title);

    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'adaptive-toggle';
    button.textContent = '⌄';
    button.setAttribute(
      'aria-label',
      (document.documentElement.lang === 'fr'
        ? 'Déplier ou replier : '
        : 'Expand or collapse: ') + title.textContent
    );

    const panelId = 'adaptive-panel-' + ids[index];
    button.setAttribute('aria-controls', panelId);
    title.appendChild(button);

    const shell = document.createElement('div');
    shell.className = 'adaptive-panel';
    shell.id = panelId;

    const inner = document.createElement('div');
    inner.className = 'adaptive-inner';
    inner.appendChild(original);
    shell.appendChild(inner);

    section.prepend(header);
    section.appendChild(shell);

    section.classList.add('adaptive-section');
    section.dataset.open = 'true';

    headers.push(header);

    button.addEventListener('click', () => {
      const current = sections.indexOf(section);
      const isOpen = section.dataset.open === 'true';

      if (!initialized) initialized = true;

      if (isOpen) {
        // L'utilisateur peut refermer manuellement
        // une zone, même lorsqu'elle est active.
        manualClosed = current;
        setPanel(current, false);
        lockUntil = performance.now() + 850;
      } else {
        manualClosed = -1;
        activate(current);
      }
    });
  });

  // Supprimer les anciennes commandes de repli
  // éventuellement héritées de v0.2.
  document.querySelectorAll('.section-disclosure').forEach(
    panel => {
      panel.open = true;
      const summary = panel.querySelector(':scope > summary');
      if (summary) summary.hidden = true;
    }
  );

  function setPanel(index, open) {
    const section = sections[index];
    const button = section.querySelector('.adaptive-toggle');
    const panel = section.querySelector('.adaptive-inner');

    section.dataset.open = String(open);
    button.setAttribute('aria-expanded', String(open));

    // Un panneau fermé ne doit pas recevoir
    // de focus clavier dans son contenu invisible.
    panel.inert = !open;
  }

  let initialized = false;
  let activeIndex = 0;
  let manualClosed = -1;
  let lockUntil = 0;
  let lastY = window.scrollY;
  let cumulative = 0;
  let direction = 0;
  let pending = false;
  let compensationToken = 0;

  // Préserver le repère visuel de la zone activée
  // pendant la transition de hauteur.
  function preserveAnchor(index) {
    if (reducedMotion.matches) return;

    const anchor = headers[index];
    const initialTop = anchor.getBoundingClientRect().top;

    if (initialTop < -100 ||
        initialTop > window.innerHeight) return;

    const token = ++compensationToken;
    const start = performance.now();

    const follow = now => {
      if (token !== compensationToken) return;

      const currentTop = anchor.getBoundingClientRect().top;
      const delta = currentTop - initialTop;

      if (Math.abs(delta) > 0.5) {
        window.scrollBy(0, delta);
      }

      if (now - start < 440) {
        requestAnimationFrame(follow);
      }
    };

    requestAnimationFrame(follow);
  }

  function activate(index) {
    if (index < 0 || index >= sections.length) return;

    if (initialized &&
        index === activeIndex &&
        manualClosed !== index) return;

    initialized = true;
    activeIndex = index;
    manualClosed = -1;

    const shouldPreserve = window.scrollY > 50;

    sections.forEach((section, i) => {
      setPanel(i, i === index);
    });

    if (shouldPreserve) preserveAnchor(index);

    lockUntil = performance.now() + 540;
  }

  // La première activation se produit quand Research
  // entre dans la partie basse de la fenêtre.
  function maybeInitialize() {
    if (initialized) return;

    if (headers[0].getBoundingClientRect().top <
        window.innerHeight * 0.72) {
      activate(0);
    }
  }

  // Navigation automatique suivant la progression.
  function update() {
    const y = window.scrollY;
    const delta = y - lastY;

    if (Math.abs(delta) > 1) {
      const nextDirection = Math.sign(delta);

      if (direction !== nextDirection) {
        direction = nextDirection;
        cumulative = 0;
      }

      cumulative += Math.abs(delta);
    }

    lastY = y;
    maybeInitialize();

    if (!initialized ||
        performance.now() < lockUntil ||
        cumulative < 14) {
      pending = false;
      return;
    }

    const threshold = window.innerHeight * 0.63;

    if (direction > 0 && activeIndex < sections.length - 1) {
      const next = headers[activeIndex + 1]
        .getBoundingClientRect();

      if (next.top <= threshold) {
        activate(activeIndex + 1);
        cumulative = 0;
      }
    }

    if (direction < 0 && activeIndex > 0) {
      const previous = headers[activeIndex - 1]
        .getBoundingClientRect();

      if (previous.bottom >= 100) {
        activate(activeIndex - 1);
        cumulative = 0;
      }
    }

    pending = false;
  }

  window.addEventListener('scroll', () => {
    if (pending) return;
    pending = true;
    requestAnimationFrame(update);
  }, { passive: true });

  window.addEventListener('wheel', () => {
    // Ne pas contrarier un nouveau geste de défilement.
    compensationToken++;
  }, { passive: true });

  window.addEventListener('touchstart', () => {
    compensationToken++;
  }, { passive: true });

  // Focus clavier et liens d'ancrage.
  document.addEventListener('focusin', event => {
    const section = event.target.closest('.adaptive-section');
    const index = sections.indexOf(section);
    if (index >= 0 && index !== activeIndex) activate(index);
  });

  document.addEventListener('click', event => {
    const anchor = event.target.closest('a[href^="#"]');
    if (!anchor) return;

    const index = ids.indexOf(anchor.getAttribute('href').slice(1));

    if (index >= 0) {
      activate(index);
    }
  });

  // Accès direct à une section depuis une URL.
  const hashIndex = ids.indexOf(
    window.location.hash.replace('#', '')
  );

  if (hashIndex >= 0) {
    activate(hashIndex);
  } else {
    maybeInitialize();
  }

  document.documentElement.classList.add('adaptive-ready');

  console.info(
    'Beyond Babel v0.4 : 5 sections adaptatives initialisées'
  );
})();

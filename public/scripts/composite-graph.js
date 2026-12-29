(() => {
  const container = document.getElementById('bb-composite-canvas');
  const panel = document.getElementById('bb-composite-detail');
  const feedback = document.getElementById('bb-composite-feedback');
  const lang = container?.dataset.lang === 'en' ? 'en' : 'fr';
  const fr = lang === 'fr';

  const words = {
    unavailable: fr
      ? 'Cytoscape indisponible.'
      : 'Cytoscape unavailable.',
    extension: fr
      ? 'Extension expand-collapse indisponible.'
      : 'Expand-collapse extension unavailable.',
    groupDescription: fr
      ? 'Espace de navigation. Développez-le pour consulter les ressources.'
      : 'Navigation group. Expand it to explore resources.',
    resource: fr ? 'Consulter la ressource ↗' : 'Open resource ↗',
    expand: fr ? 'Développer le composite' : 'Expand group',
    collapse: fr ? 'Réduire le composite' : 'Collapse group',
    navigation: fr ? 'Relation de navigation' : 'Navigation link',
    edgeDescription: fr
      ? 'Ce lien propose un parcours documentaire complémentaire. Il ne constitue pas une assertion scientifique.'
      : 'This link suggests another navigation path. It does not assert a scientific relationship.',
    reorganized: fr
      ? 'Nouvelle disposition calculée avec fCoSE.'
      : 'New layout calculated with fCoSE.',
    ready: fr
      ? 'Sélectionnez un composite pour l’explorer.'
      : 'Select a group to explore it.'
  };

  if (!container || !panel) return;

  if (typeof cytoscape !== 'function') {
    feedback.textContent = words.unavailable;
    return;
  }

  const nodes = [
    { data: { id: 'continuity', label: 'Interopérabilité continue',
      kind: 'group' } },
    { data: { id: 'cartography', label: 'Cartographie sémantique',
      kind: 'group' } },
    { data: { id: 'meaning', label: 'Ingénierie du sens',
      kind: 'group' } },
    { data: { id: 'experiments', label: 'Expérimentations',
      kind: 'group' } },

    { data: { id: 'hdr', parent: 'continuity',
      label: 'Mémoire HDR', kind: 'resource',
      description: 'Continuous Operational Interoperability',
      url: 'https://theses.hal.science/tel-04413469' } },

    { data: { id: 'articles', parent: 'continuity',
      label: 'Articles et réflexions', kind: 'resource',
      description: 'Catalogue Beyond Babel',
      url: '/fr/articles/' } },

    { data: { id: 'medium', parent: 'cartography',
      label: 'Article Semantic Cartography', kind: 'resource',
      description: 'Continuité entre domaines et dans le temps',
      url: 'https://medium.com/@nfigay/semantic-cartography-a-new-way-to-maintain-enterprise-continuity-across-domains-and-time-ee4efa8a3770' } },

    { data: { id: 'publications', parent: 'cartography',
      label: 'Publications scientifiques', kind: 'resource',
      description: 'Catalogue bibliographique',
      url: '/fr/publications/' } },

    { data: { id: 'manifesto', parent: 'meaning',
      label: 'Inhabiting Babel', kind: 'resource',
      description: 'Manifeste sur l’ingénierie responsable du sens',
      url: 'https://nfigay.gumroad.com/l/InhabitingBabel' } },

    { data: { id: 'archicg', parent: 'experiments',
      label: 'ArchiCG', kind: 'resource',
      description: 'Graphes composites et navigation',
      url: 'https://beyondbabel.net/ArchiCG/' } },

    { data: { id: 'bpmn', parent: 'experiments',
      label: 'Médiation BPMN', kind: 'resource',
      description: 'Démonstrateur de modélisation de processus',
      url: 'https://beyondbabel.net/bpmn-editor/' } }
  ];

  // Arête de navigation documentaire, sans assertion
  // de dépendance scientifique.

  const englishNodes = {
    continuity: {
      label: 'Continuous interoperability'
    },
    cartography: {
      label: 'Semantic cartography'
    },
    meaning: {
      label: 'Meaning engineering'
    },
    experiments: {
      label: 'Experiments'
    },
    hdr: {
      label: 'HDR thesis'
    },
    articles: {
      label: 'Articles and reflections',
      description: 'Beyond Babel article catalogue'
    },
    medium: {
      label: 'Semantic Cartography article',
      description: 'Continuity across domains and time'
    },
    publications: {
      label: 'Scientific publications',
      description: 'Bibliographic catalogue'
    },
    manifesto: {
      description: 'Manifesto on responsible meaning engineering'
    },
    archicg: {
      description: 'Composite graphs and navigation'
    },
    bpmn: {
      label: 'BPMN mediation',
      description: 'Process modelling demonstrator'
    }
  };

  const extraResources = [
  {
    "id": "concept-map",
    "parent": "cartography",
    "fr": "/fr/concept-map/",
    "en": "/concept-map/",
    "labelFr": "Carte des concepts",
    "labelEn": "Concept map",
    "descriptionFr": "Explorer les concepts du portail",
    "descriptionEn": "Explore the portal concepts"
  },
  {
    "id": "search",
    "parent": "continuity",
    "fr": "/fr/search/",
    "en": "/search/",
    "labelFr": "Rechercher",
    "labelEn": "Search",
    "descriptionFr": "Recherche dans les contenus Beyond Babel",
    "descriptionEn": "Search Beyond Babel content"
  }
];

  for (const resource of extraResources) {
    nodes.push({
      data: {
        id: resource.id,
        parent: resource.parent,
        kind: 'resource',
        label: fr ? resource.labelFr : resource.labelEn,
        description: fr
          ? resource.descriptionFr
          : resource.descriptionEn,
        url: fr ? resource.fr : resource.en
      }
    });
  }

  if (!fr) {
    for (const node of nodes) {
      const translation = englishNodes[node.data.id];

      if (translation) {
        Object.assign(node.data, translation);
      }

      if (node.data.url?.startsWith('/fr/')) {
        node.data.url = node.data.url.slice(3);
      }
    }
  }

  const edges = [
    { data: {
      id: 'related-medium-archicg',
      source: 'medium',
      target: 'archicg',
      label: fr ? 'Explorer également' : 'Explore also',
      kind: 'navigation'
    } }
  ];

  const cy = cytoscape({
    container,
    elements: [...nodes, ...edges],
    layout: {
      name: 'fcose',
      quality: 'default',
      randomize: true,
      animate: false,
      fit: true,
      padding: 65,
      nodeRepulsion: 12000,
      idealEdgeLength: 170,
      nodeSeparation: 100,
      nestingFactor: 0.8,
      nodeDimensionsIncludeLabels: true
    },
    minZoom: 0.35,
    maxZoom: 2.5,
    style: [
      {
        selector: 'node',
        style: {
          'label': 'data(label)',
          'font-size': 12,
          'color': '#17365d',
          'background-color': '#eaf1fc',
          'border-width': 1.5,
          'border-color': '#2457a7',
          'text-wrap': 'wrap',
          'text-max-width': 125,
          'text-valign': 'center',
          'text-halign': 'center',
          'width': 140,
          'height': 54,
          'shape': 'round-rectangle'
        }
      },
      {
        selector: ':parent',
        style: {
          'background-color': '#d9e3f0',
          'background-opacity': 0.42,
          'border-width': 2,
          'border-color': '#2457a7',
          'padding': 48,
          'compound-sizing-wrt-labels': 'include',
          'text-valign': 'top',
          'text-halign': 'center',
          'font-size': 15,
          'font-weight': 600
        }
      },
      {
        selector: 'node:selected',
        style: {
          'border-color': '#17365d',
          'border-width': 4
        }
      },
      {
        selector: 'edge',
        style: {
          'width': 2,
          'line-color': '#7895b6',
          'target-arrow-color': '#7895b6',
          'target-arrow-shape': 'triangle',
          'curve-style': 'bezier',
          'line-style': 'dashed'
        }
      }
    ]
  });

  if (typeof cy.expandCollapse !== 'function') {
    feedback.textContent =
      words.extension;
    return;
  }

  const api = cy.expandCollapse({
    cueEnabled: true,
    expandCollapseCuePosition: 'top-left',
    expandCollapseCueSize: 16,
    expandCollapseCueLineSize: 3,
    undoable: false,
    animate: false,
    fisheye: false,
    layoutBy: null
  });

  const opts = {
    layoutBy: null,
    animate: false,
    fisheye: false
  };

  let layoutScheduled = false;

  function runLayout() {
    if (layoutScheduled) return;

    layoutScheduled = true;

    requestAnimationFrame(() => {
      layoutScheduled = false;

      cy.resize();

      cy.layout({
        name: 'fcose',
        quality: 'default',
        randomize: true,
        animate: 'end',
        animationDuration: 1200,
        animationEasing: 'ease-in-out-cubic',
        fit: true,
        padding: 65,
        nodeRepulsion: 12000,
        idealEdgeLength: 170,
        nodeSeparation: 100,
        nestingFactor: 0.8,
        nodeDimensionsIncludeLabels: true
      }).run();

      // Le layout gere le cadrage sans recentrage brusque.
    });
  }

  // Les commandes + / - de l'extension n'appellent pas
  // les gestionnaires de nos boutons.
  // Ecouter donc les evenements de l'extension elle-meme.
  cy.on(
    'expandcollapse.afterexpand expandcollapse.aftercollapse',
    'node',
    () => runLayout()
  );

  function show(node) {
    const data = node.data();
    panel.replaceChildren();

    const title = document.createElement('h2');
    title.textContent = data.label;
    panel.append(title);

    const description = document.createElement('p');
    description.textContent = data.description ||
      words.groupDescription;
    panel.append(description);

    if (data.url) {
      const link = document.createElement('a');
      link.href = data.url;
      link.textContent = words.resource;
      link.rel = 'noopener noreferrer';
      panel.append(link);
    }

    const composite =
      api.isExpandable(node) || api.isCollapsible(node);

    if (composite) {
      const button = document.createElement('button');
      button.type = 'button';

      const expand = api.isExpandable(node);
      button.textContent = expand
        ? words.expand
        : words.collapse;

      button.addEventListener('click', () => {
        if (expand) api.expand(node, opts);
        else api.collapse(node, opts);

        show(node);
        runLayout();
      });

      panel.append(button);
    }
  }

  cy.on('tap', 'node', event => show(event.target));

  // BB_SELECTION_ZOOM_FIX_V1
  // Maintenir les coordonnées de sélection synchronisées
  // lorsque les dimensions du panneau évoluent.

  let selectionResizePending = false;

  function syncSelectionDimensions() {
    if (selectionResizePending) return;

    selectionResizePending = true;

    requestAnimationFrame(() => {
      selectionResizePending = false;
      cy.resize();
    });
  }

  if (typeof ResizeObserver !== 'undefined') {
    const selectionObserver = new ResizeObserver(
      syncSelectionDimensions
    );
    selectionObserver.observe(container);
  }

  // La capture précède les gestionnaires du canvas Cytoscape.
  // Cela corrige aussi les dimensions restées en cache
  // lorsque le conteneur s'est déplacé sans redimensionnement.
  container.addEventListener(
    'pointerdown',
    () => cy.resize(),
    { capture: true, passive: true }
  );

  window.addEventListener(
    'pageshow',
    syncSelectionDimensions
  );

  window.addEventListener(
    'resize',
    syncSelectionDimensions,
    { passive: true }
  );

  // Sur un graphe réduit, une sélection très proche du contour
  // d'un nœud peut manquer sa petite zone cliquable.
  // On ne corrige QUE les taps sur le fond du graphe.
  // Les clics Cytoscape normaux gardent leur priorité.

  cy.on('tap', event => {
    if (event.target !== cy) return;

    const point = event.renderedPosition;

    if (
      !point ||
      !Number.isFinite(point.x) ||
      !Number.isFinite(point.y)
    ) {
      return;
    }

    const tolerance = cy.zoom() < 0.85 ? 12 : 6;

    let nearest = null;
    let nearestDistance = Infinity;
    let nearestArea = Infinity;

    cy.nodes().forEach(node => {
      if (!node.visible()) return;

      const box = node.renderedBoundingBox({
        includeLabels: false,
        includeOverlays: false
      });

      if (
        !Number.isFinite(box.x1) ||
        !Number.isFinite(box.y1) ||
        !Number.isFinite(box.x2) ||
        !Number.isFinite(box.y2)
      ) {
        return;
      }

      // Distance minimale au rectangle visible du nœud.
      const dx = Math.max(
        box.x1 - point.x,
        0,
        point.x - box.x2
      );

      const dy = Math.max(
        box.y1 - point.y,
        0,
        point.y - box.y2
      );

      const distance = Math.hypot(dx, dy);

      if (distance > tolerance) return;

      const area =
        (box.x2 - box.x1) *
        (box.y2 - box.y1);

      // Priorité au nœud le plus proche ; à égalité,
      // préférer le plus petit (ressource plutôt que groupe).
      if (
        distance < nearestDistance - 0.01 ||
        (
          Math.abs(distance - nearestDistance) <= 0.01 &&
          area < nearestArea
        )
      ) {
        nearest = node;
        nearestDistance = distance;
        nearestArea = area;
      }
    });

    if (nearest) {
      nearest.select();
      show(nearest);
    }
  });



  cy.on('dbltap', 'node', event => {
    const node = event.target;

    if (api.isExpandable(node)) api.expand(node, opts);
    else if (api.isCollapsible(node)) api.collapse(node, opts);

    show(node);
    runLayout();
  });

  cy.on('tap', 'edge', event => {
    const edge = event.target;
    panel.replaceChildren();

    const title = document.createElement('h2');
    title.textContent = edge.data('label') ||
      words.navigation;
    panel.append(title);

    const p = document.createElement('p');
    p.textContent = words.edgeDescription;
    panel.append(p);
  });

  const collapseAll = () => {
    api.collapse(cy.nodes(':parent'), opts);
    runLayout();
  };

  document.getElementById('bb-collapse-all')
    .addEventListener('click', collapseAll);

  document.getElementById('bb-expand-all')
    .addEventListener('click', () => {
      api.expandAll(opts);
      runLayout();
    });

  document.getElementById('bb-fit')
    .addEventListener('click', () => cy.fit(undefined, 45));

  document.getElementById('bb-shuffle')
    .addEventListener('click', () => {
      runLayout();
      feedback.textContent =
        words.reorganized;
    });


  collapseAll();

  feedback.textContent =
    words.ready;
})();

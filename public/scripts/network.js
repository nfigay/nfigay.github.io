(() => {
  const svg = document.querySelector('#knowledge-network');
  const status = document.querySelector('#graph-status');
  if (!svg || !status) return;

  const nodes = [...svg.querySelectorAll('.graph-node')];
  const edges = [...svg.querySelectorAll('.graph-links line')];

  let selected = null;

  function update() {
    const neighbors = new Set();

    if (selected) {
      neighbors.add(selected);

      edges.forEach(edge => {
        const a = edge.dataset.a;
        const b = edge.dataset.b;

        if (a === selected) neighbors.add(b);
        if (b === selected) neighbors.add(a);
      });
    }

    nodes.forEach(node => {
      const id = node.dataset.id;
      const active = !selected || neighbors.has(id);

      node.style.opacity = active ? '1' : '.22';
      node.classList.toggle('selected', id === selected);
      node.setAttribute('aria-pressed', String(id === selected));
    });

    edges.forEach(edge => {
      const active = !selected ||
        edge.dataset.a === selected ||
        edge.dataset.b === selected;

      edge.style.opacity = active ? '1' : '.1';
      edge.style.stroke = selected && active
        ? '#bdeee9'
        : '#65839b';
    });

    if (!selected) {
      status.textContent = status.dataset.help;
    } else {
      status.textContent =
        selected.toUpperCase() + ' · ' +
        status.dataset.related + ': ' +
        (neighbors.size - 1);
    }
  }

  nodes.forEach(node => {
    const toggle = () => {
      selected = selected === node.dataset.id
        ? null
        : node.dataset.id;
      update();
    };

    node.addEventListener('click', toggle);

    node.addEventListener('keydown', event => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        toggle();
      }
    });
  });

  update();
})();

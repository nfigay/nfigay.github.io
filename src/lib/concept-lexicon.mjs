export const concepts = [
  {
    key: 'ontology',
    en: 'Ontology',
    fr: 'Ontologie',
    aliases: ['ontology', 'ontologies', 'ontologie']
  },
  {
    key: 'interoperability',
    en: 'Interoperability',
    fr: 'Interopérabilité',
    aliases: ['interoperability', 'interoperabilite']
  },
  {
    key: 'semantic',
    en: 'Semantics',
    fr: 'Sémantique',
    aliases: ['semantic', 'semantics', 'semantique']
  },
  {
    key: 'architecture',
    en: 'Architecture',
    fr: 'Architecture',
    aliases: ['architecture', 'architectures']
  },
  {
    key: 'archimate',
    en: 'ArchiMate',
    fr: 'ArchiMate',
    aliases: ['archimate']
  },
  {
    key: 'plm',
    en: 'PLM',
    fr: 'PLM',
    aliases: ['plm', 'product lifecycle management']
  },
  {
    key: 'mbse',
    en: 'MBSE',
    fr: 'MBSE',
    aliases: ['mbse', 'model based systems engineering']
  },
  {
    key: 'bpmn',
    en: 'BPMN',
    fr: 'BPMN',
    aliases: ['bpmn']
  },
  {
    key: 'knowledge graph',
    en: 'Knowledge graph',
    fr: 'Graphe de connaissances',
    aliases: [
      'knowledge graph', 'knowledge graphs',
      'graphe de connaissances', 'graphes de connaissances'
    ]
  },
  {
    key: 'sysml',
    en: 'SysML',
    fr: 'SysML',
    aliases: ['sysml']
  },
  {
    key: 'owl',
    en: 'OWL',
    fr: 'OWL',
    aliases: ['owl']
  },
  {
    key: 'rdf',
    en: 'RDF',
    fr: 'RDF',
    aliases: ['rdf']
  },
  {
    key: 'standards',
    en: 'Standards',
    fr: 'Normes et standards',
    aliases: ['standard', 'standards', 'norme', 'normes']
  },
  {
    key: 'complexity',
    en: 'Complexity',
    fr: 'Complexité',
    aliases: ['complexity', 'complexite']
  },
  {
    key: 'artificial intelligence',
    en: 'Artificial intelligence',
    fr: 'Intelligence artificielle',
    aliases: [
      'artificial intelligence',
      'intelligence artificielle'
    ]
  },
  {
    key: 'digital twin',
    en: 'Digital twin',
    fr: 'Jumeau numérique',
    aliases: [
      'digital twin', 'digital twins',
      'jumeau numerique', 'jumeaux numeriques'
    ]
  },
  {
    key: 'modeling',
    en: 'Modeling',
    fr: 'Modélisation',
    aliases: [
      'modeling', 'modelling',
      'modelisation', 'modelisation'
    ]
  },
  {
    key: 'enterprise',
    en: 'Enterprise',
    fr: 'Entreprise',
    aliases: ['enterprise', 'enterprises', 'entreprise', 'entreprises']
  }
];

export function normalizeText(value) {
  return String(value || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase();
}

export function aliasesFor(term) {
  const normalized = normalizeText(term).trim();
  const concept = concepts.find(item =>
    item.key === normalized ||
    normalizeText(item.fr) === normalized ||
    normalizeText(item.en) === normalized ||
    item.aliases.some(alias => normalizeText(alias) === normalized)
  );

  return concept
    ? [...new Set(concept.aliases.map(normalizeText))]
    : [normalized];
}

function escapeRegex(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function expression(alias) {
  return new RegExp(
    `(^|[^a-z0-9])(${escapeRegex(alias)})(?=$|[^a-z0-9])`,
    'g'
  );
}

export function containsQuery(text, term) {
  const source = normalizeText(text);
  const normalized = normalizeText(term).trim();

  if (!normalized) return false;

  const aliases = aliasesFor(normalized);

  if (aliases.length === 1 && aliases[0] === normalized &&
      !concepts.some(c =>
        c.key === normalized ||
        c.aliases.some(a => normalizeText(a) === normalized)
      )) {
    return source.includes(normalized);
  }

  return aliases.some(alias => expression(alias).test(source));
}

export function occurrences(text, term) {
  const source = normalizeText(text);
  const normalized = normalizeText(term).trim();

  if (!normalized) return 0;

  const aliases = aliasesFor(normalized);
  let count = 0;

  for (const alias of aliases) {
    const matches = source.match(expression(alias));
    count += matches ? matches.length : 0;
  }

  return count;
}

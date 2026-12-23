export function articleSlug(article) {
  const title = String(article.title || '');

  const prefix = title
    .normalize('NFKD')
    .replace(/\p{M}/gu, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
    .slice(0, 75)
    .replace(/-$/g, '') || 'article';

  let hash = 2166136261;

  for (let i = 0; i < title.length; i++) {
    hash ^= title.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }

  return prefix + '-' + (hash >>> 0).toString(16).padStart(8, '0');
}

export function articlePath(article, lang = 'en') {
  return (lang === 'fr' ? '/fr' : '') +
    '/articles/' + articleSlug(article) + '/';
}

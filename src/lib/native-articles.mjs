import matter from 'gray-matter';
import { marked } from 'marked';
import sanitizeHtml from 'sanitize-html';

const files = import.meta.glob(
  '../content/articles/*.md',
  {
    query: '?raw',
    import: 'default',
    eager: true
  }
);

export const nativeArticles = {};

for (const [path, raw] of Object.entries(files)) {
  const slug = path.split('/').pop().replace(/\.md$/, '');
  const parsed = matter(raw);

  const unsafeHtml = marked.parse(parsed.content);

  const html = sanitizeHtml(unsafeHtml, {
    allowedTags: [
      ...sanitizeHtml.defaults.allowedTags,
      'h1', 'h2', 'img', 'figure', 'figcaption',
      'table', 'thead', 'tbody', 'tr', 'th', 'td'
    ],
    allowedAttributes: {
      a: ['href', 'title', 'target', 'rel'],
      img: ['src', 'alt', 'title', 'width', 'height']
    },
    allowedSchemes: ['https', 'http']
  });

  const text = parsed.content
    .replace(/^#{1,6}\s+/gm, '')
    .replace(/!\[([^\]]*)\]\([^)]+\)/g, '$1')
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replace(/[*_`>#]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

  nativeArticles[slug] = {
    title: parsed.data.title,
    sourceUrl: parsed.data.sourceUrl,
    source: parsed.data.source,
    status: parsed.data.status,
    html,
    intro: text.slice(0, 900) + (text.length > 900 ? '…' : '')
  };
}

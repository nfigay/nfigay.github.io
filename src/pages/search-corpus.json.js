import catalogue from '../data/linkedin-articles.json';
import rich from '../data/rich-articles.json';
import { articleSlug, articlePath } from '../lib/article-urls.mjs';
import { load } from 'cheerio';

export const prerender = true;

function clean(value) {
  return String(value || '').replace(/\s+/g, ' ').trim();
}

export function GET() {
  const articles = catalogue.map(article => {
    const slug = articleSlug(article);
    const body = rich[slug]?.html;
    let paragraphs = [];

    if (typeof body === 'string') {
      const $ = load(body);

      $('script,style,noscript,iframe').remove();

      paragraphs = $('p,li,blockquote,pre,h2,h3,h4,figcaption')
        .toArray()
        .filter(el => !$(el).parents('li,blockquote').length)
        .map(el => clean($(el).text()))
        .filter(Boolean);

      if (!paragraphs.length) {
        paragraphs = [clean($('body').text())];
      }
    }

    return {
      title: article.title,
      excerpt: clean(article.excerpt),
      url: articlePath(article, 'en'),
      urlFr: articlePath(article, 'fr'),
      full: typeof body === 'string',
      paragraphs
    };
  });

  return new Response(JSON.stringify(articles), {
    headers: {
      'Content-Type': 'application/json; charset=utf-8'
    }
  });
}

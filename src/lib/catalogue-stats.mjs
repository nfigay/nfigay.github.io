import articles from '../data/linkedin-articles.json' with { type: 'json' };
import projects from '../data/selected-projects.json' with { type: 'json' };
import { scientificPublications } from '../data/scientific-publications.mjs';
import { productions } from '../data/productions.mjs';
import { applications } from '../data/online-applications.mjs';

export const catalogueCounts = Object.freeze({
  articles: articles.length,
  publications: scientificPublications.length + productions.length,
  projects: projects.length,
  applications: applications.length
});

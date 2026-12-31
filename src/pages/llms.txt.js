import { getCollection } from 'astro:content';

export async function GET({ site }) {
  const base = (site ?? new URL('https://mayank.foo')).toString().replace(/\/$/, '');
  const articles = await getCollection('articles');

  const sorted = [...articles].sort((a, b) => {
    const dateA = a.data.date ? new Date(a.data.date).getTime() : 0;
    const dateB = b.data.date ? new Date(b.data.date).getTime() : 0;
    return dateB - dateA;
  });

  const articleLines = sorted.map((article) => {
    const title = article.data.title ?? 'Note';
    const description = article.data.summary ?? article.data.subtitle ?? article.data.quote ?? '';
    const suffix = description ? `: ${description}` : '';
    return `- [${title}](${base}/articles/${article.id})${suffix}`;
  });

  const body = `# Mayank Chauhan

> Personal website and writing by Mayank Chauhan, a software engineer with a background in product management. Essays on engineering, product, curiosity, and learning in public, plus weekly notes.

## Main pages

- [Writing](${base}/): Home page with all articles and notes.
- [Articles](${base}/articles): Full archive of writing.
- [Weekly Notes](${base}/weekly-notes): Short weekly notes and reflections.
- [About](${base}/about): Background, experience, and timeline.
- [Path](${base}/path): Personal path and interests.
- [RSS Feed](${base}/api/rss.json): JSON feed of external Substack writing.

## Articles

${articleLines.join('\n')}

## Optional

- [Sitemap](${base}/sitemap.xml): Machine-readable list of all pages.
`;

  return new Response(body, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
}

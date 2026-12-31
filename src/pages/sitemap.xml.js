import { getCollection } from 'astro:content';

const staticPages = [
  { path: '/', changefreq: 'weekly', priority: '1.0' },
  { path: '/articles', changefreq: 'weekly', priority: '0.9' },
  { path: '/weekly-notes', changefreq: 'weekly', priority: '0.8' },
  { path: '/about', changefreq: 'monthly', priority: '0.7' },
  { path: '/path', changefreq: 'monthly', priority: '0.5' },
  { path: '/consistency', changefreq: 'monthly', priority: '0.3' },
  { path: '/district-ai-ready-schools', changefreq: 'monthly', priority: '0.3' },
];

const escapeXml = (value) =>
  String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');

const toLastmod = (date) => {
  if (!date) return null;
  const parsed = date instanceof Date ? date : new Date(date);
  return Number.isNaN(parsed.getTime()) ? null : parsed.toISOString();
};

export async function GET({ site }) {
  const base = (site ?? new URL('https://mayank.foo')).toString().replace(/\/$/, '');
  const articles = await getCollection('articles');

  const urls = [
    ...staticPages.map((page) => ({
      loc: `${base}${page.path}`,
      changefreq: page.changefreq,
      priority: page.priority,
      lastmod: null,
    })),
    ...articles.map((article) => ({
      loc: `${base}/articles/${article.id}`,
      changefreq: 'monthly',
      priority: '0.7',
      lastmod: toLastmod(article.data.date),
    })),
  ];

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map(
    (url) => `  <url>
    <loc>${escapeXml(url.loc)}</loc>${url.lastmod ? `\n    <lastmod>${escapeXml(url.lastmod)}</lastmod>` : ''}
    <changefreq>${url.changefreq}</changefreq>
    <priority>${url.priority}</priority>
  </url>`
  )
  .join('\n')}
</urlset>
`;

  return new Response(xml, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
}

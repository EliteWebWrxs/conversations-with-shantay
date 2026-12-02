import { siteOrigin } from '#lib/site.js';
import type { RequestHandler } from './$types';

/** Public pages to list. Add new routes here as the site grows. */
const pages = ['/'];

export const GET: RequestHandler = ({ url }) => {
  const origin = siteOrigin(url.origin);
  const urls = pages.map((path) => `  <url><loc>${origin}${path}</loc></url>`).join('\n');
  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`;
  return new Response(body, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
      'Cache-Control': 'public, max-age=3600'
    }
  });
};

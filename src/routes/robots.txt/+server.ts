import { siteOrigin } from '#lib/site.js';
import type { RequestHandler } from './$types';

export const GET: RequestHandler = ({ url }) => {
  const body = [
    'User-agent: *',
    'Allow: /',
    '',
    `Sitemap: ${siteOrigin(url.origin)}/sitemap.xml`,
    ''
  ];
  return new Response(body.join('\n'), {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=3600'
    }
  });
};

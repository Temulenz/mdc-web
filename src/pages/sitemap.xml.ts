// GET /sitemap.xml — Google-д зориулсан хуудасны жагсаалт (build үед үүснэ)
import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';

export const GET: APIRoute = async ({ site }) => {
  const base = (site?.href ?? '/').replace(/\/$/, '');
  const projects = await getCollection('projects');
  const paths = ['/', '/projects/', '/meetups/', '/about/', '/contact/',
    ...projects.filter((p) => !p.data.soon).map((p) => `/projects/${p.id}/`)];
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${paths.map((p) => `  <url><loc>${base}${p}</loc></url>`).join('\n')}
</urlset>
`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};

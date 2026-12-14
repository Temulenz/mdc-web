// GET /api/projects.json — төслүүдийн жагсаалт (гадны хэрэглээ, англи хувилбарт ашиглана)
import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';

export const GET: APIRoute = async () => {
  const all = (await getCollection('projects')).sort((a, b) => a.data.order - b.data.order);
  const list = all.map(({ id, data }) => ({
    id, url: `/projects/${id}/`, title: data.title, short: data.short, tag: data.tag, category: data.cat,
    period: data.period, summary: data.summary,
    datasets: data.media.filter((m) => m.kind === 'chart').map((m: any) => m.dataset),
  }));
  return new Response(JSON.stringify(list, null, 2), { headers: { 'Content-Type': 'application/json; charset=utf-8' } });
};

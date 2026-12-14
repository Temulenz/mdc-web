// GET /api/datasets/index.json — бүх өгөгдлийн багцын жагсаалт
import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';

export const GET: APIRoute = async () => {
  const all = await getCollection('datasets');
  const list = all.map((d) => ({
    id: d.id, title: d.data.title, project: d.data.project ?? null, type: d.data.chart.type,
    rows: d.data.rows.length, json: `/api/datasets/${d.id}.json`, csv: `/api/datasets/${d.id}.csv`,
  }));
  return new Response(JSON.stringify(list, null, 2), { headers: { 'Content-Type': 'application/json; charset=utf-8' } });
};

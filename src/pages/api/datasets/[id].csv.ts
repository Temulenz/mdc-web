// GET /api/datasets/<id>.csv — Excel-д нээгдэх CSV (UTF-8 BOM-той)
import type { APIRoute, GetStaticPaths } from 'astro';
import { getCollection } from 'astro:content';

export const getStaticPaths: GetStaticPaths = async () =>
  (await getCollection('datasets')).map((d) => ({ params: { id: d.id }, props: { d } }));

const cell = (v: unknown) => {
  const s = v == null ? '' : String(v);
  return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
};

export const GET: APIRoute = ({ props }) => {
  const rows = props.d.data.rows;
  const lines = [['label', 'value', 'display', 'note'].join(','),
    ...rows.map((r: any) => [r.label, r.value, r.display, r.note].map(cell).join(','))];
  return new Response('﻿' + lines.join('\n') + '\n', { headers: { 'Content-Type': 'text/csv; charset=utf-8' } });
};

// GET /api/datasets/<id>.json — нэг өгөгдлийн багц
import type { APIRoute, GetStaticPaths } from 'astro';
import { getCollection } from 'astro:content';

export const getStaticPaths: GetStaticPaths = async () =>
  (await getCollection('datasets')).map((d) => ({ params: { id: d.id }, props: { d } }));

export const GET: APIRoute = ({ props }) =>
  new Response(JSON.stringify({ id: props.d.id, ...props.d.data }, null, 2), {
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });

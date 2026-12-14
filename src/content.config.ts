import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

/* ==========================================================
   ӨГӨГДЛИЙН САН — бүх агуулга энд тодорхойлогдоно.
   Бодит сервер/DB биш: файлууд нь өөрөө өгөгдлийн сан бөгөөд
   build хийхэд шалгагдаж (schema), API болон хуудас руу орно.
   ========================================================== */

// ---------- Зураг / инфографик (төслийн media жагсаалт) ----------
// src байхгүй бол "зураг удахгүй" хоосон хайрцаг харагдана — файлгүйгээр ажиллана.
const imageItem = z.object({
  kind: z.enum(['image', 'infographic']),
  src: z.string().optional(),            // '/media/tok-1/hero.jpg' эсвэл бүтэн URL
  alt: z.string(),                        // заавал — хараа муу хүмүүст зориулсан тайлбар
  caption: z.string().optional(),
  credit: z.string().optional(),
  ratio: z.string().default('16/10'),     // '16/10', '4/5', '1/1' ...
  wide: z.boolean().default(false),       // бүтэн өргөнөөр
});

// ---------- Өгөгдлөөс зурах график ----------
const chartItem = z.object({
  kind: z.literal('chart'),
  dataset: z.string(),                    // src/data/datasets/<id>.json
  wide: z.boolean().default(false),
});

export const mediaItem = z.discriminatedUnion('kind', [
  imageItem.extend({ kind: z.literal('image') }),
  imageItem.extend({ kind: z.literal('infographic') }),
  chartItem,
]);

// ---------- Төслүүд ----------
const projects = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    short: z.string(),
    tag: z.string(),
    cat: z.enum(['city', 'gov', 'edu']),
    period: z.string(),
    order: z.number(),
    cover: z.enum(['route', 'network', 'network2', 'gradient', 'gradient2']),
    coverImage: z.string().optional(),    // жинхэнэ зураг ирвэл cover-ийг орлоно
    summary: z.string(),
    soon: z.boolean().optional(),
    media: z.array(mediaItem).default([]),
  }),
});

// ---------- Өгөгдлийн багцууд (инфографикийн эх) ----------
const datasets = defineCollection({
  loader: glob({ pattern: '*.json', base: './src/data/datasets' }),
  schema: z.object({
    title: z.string(),
    description: z.string().optional(),
    source: z.string(),
    project: z.string().optional(),       // аль төсөлд хамаарах
    chart: z.object({
      type: z.enum(['bar', 'line', 'donut', 'stats']),
      unit: z.string().optional(),
    }),
    rows: z.array(z.object({
      label: z.string(),
      value: z.number(),
      display: z.string().optional(),     // '300,000+' гэх мэт харагдах хэлбэр
      note: z.string().optional(),
    })).min(1),
  }),
});

export const collections = { projects, datasets };

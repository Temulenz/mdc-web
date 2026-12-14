import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

// Төслүүд: src/content/projects/*.md — шинэ төсөл нэмэхдээ энд нэг .md файл нэмнэ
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
    summary: z.string(),
    soon: z.boolean().optional(),
  }),
});

export const collections = { projects };

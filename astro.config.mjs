import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import tailwindcss from '@tailwindcss/vite';

// Статик сайт — Vercel дээр шууд байршина.
// site: жинхэнэ домэйн тохирох үед SITE_URL орчны хувьсагчаар солино (sitemap, хуваалцах зурагт хэрэгтэй).
// React нь зөвхөн shadcn/ui компонентыг build үед HTML болгоход ашиглагдана (хөтөч рүү JS очихгүй).
export default defineConfig({
  output: 'static',
  site: process.env.SITE_URL || 'https://mdc-web.vercel.app',
  trailingSlash: 'always',
  integrations: [react()],
  vite: { plugins: [tailwindcss()] },
  build: { inlineStylesheets: 'always' }, // CSS-ийг HTML дотор шахаж оруулна — эхний дэлгэц хурдан
});

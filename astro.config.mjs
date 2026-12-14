import { defineConfig } from 'astro/config';

// Статик сайт — Vercel дээр шууд байршина.
// site: жинхэнэ домэйн тохирох үед SITE_URL орчны хувьсагчаар солино (sitemap, хуваалцах зурагт хэрэгтэй).
export default defineConfig({
  output: 'static',
  site: process.env.SITE_URL || 'https://mdc-web.vercel.app',
  trailingSlash: 'always',
  build: { inlineStylesheets: 'always' }, // CSS-ийг HTML дотор шахаж оруулна — эхний дэлгэц хурдан
});

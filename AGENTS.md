# AGENTS.md — AI туслахуудын хамтын дүрэм

Энэ төсөл дээр **Claude (Claude Code)** ба **ChatGPT (Codex)** ээлжлэн ажилладаг.
Ажил эхлэхээсээ өмнө энэ файл болон `HANDOFF.md`-ийн сүүлийн бичлэгийг заавал унш.

## Төсөл
- "Хөгжлийн төлөө өгөгдөл" ТББ ба Монголын Дата Клубын вэб сайт. Astro (статик), зөвхөн монгол хэл (англи хувилбар дараа).
- Ажиллуулах: `npm install` → `npm run dev` → http://localhost:4321 · Бүтээх: `npm run build`
- Байршуулалт: сайт бүрэн дууссаны дараа, **хамгийн сүүлд** Vercel руу deploy хийнэ (хэрэглэгчийн шийдвэр). Түүнээс өмнө deploy бүү санал болго. Домэйн түүний дараа.

## Бүтэц
- `src/layouts/Base.astro` — толгой, цэс, хөл
- `src/pages/` — index, projects/, projects/[slug], meetups, about, contact
- `src/content/projects/*.md` — төсөл бүр нэг Markdown файл (талбарууд: `src/content.config.ts`)
- Загвар: `src/styles/tailwind.css` (Tailwind v4 + shadcn токен, `global.css`-ийг `legacy` давхаргад оруулна) → `src/styles/global.css` (хуучин үндсэн загвар) → `src/styles/ui.css` (v8: карт, bento, дэд хуудсууд — хамгийн хүчтэй). `public/app.js` (хөдөлгөөн)
- **shadcn/ui**: `src/components/ui/` (card, badge, button — React, build үед HTML болно, хөтөч рүү JS очихгүй; `client:` directive бүү нэм). `@/` = `src/`. Шинэ компонент: `npx shadcn@latest add <нэр>` (`components.json`). Tailwind-ийн preflight оруулаагүй.
- `src/components/SectionHead.astro` — хэсгийн гарчиг (Badge + гарчиг + холбоос). Хуудасны толгойд `as="h1"`.
- `content/` — Drive-аас татсан эх бичвэр (лавлагаа), `backup/` — хуучин хувилбарууд

## Өгөгдлийн сан (back-end)
Тусдаа сервер/DB байхгүй — **repo доторх файлууд нь өөрөө өгөгдлийн сан**. `npm run build` үед схемээр (`src/content.config.ts`) шалгагдана; алдаатай талбар байвал build унана.
- **Өгөгдлийн багц** (инфографикийн эх): `src/data/datasets/<id>.json` — `title, description?, source, project?, chart.type (bar|line|donut|stats), chart.unit?, rows[{label, value, display?, note?}]`.
  **Зөвхөн эх сурвалжид байгаа бодит тоо оруулна. Тоо зохиож болохгүй.**
- **Төслийн media** (`src/content/projects/<id>.md` frontmatter `media:`) — дарааллаар нь харагдана:
  - `{ kind: chart, dataset: <id>, wide?: true }` — өгөгдлөөс график зурна (`src/components/Chart.astro`)
  - `{ kind: image | infographic, alt: "...", src?: "/media/<төсөл>/x.jpg", caption?, credit?, ratio?: "4/5", wide? }` — `src` байхгүй бол "удахгүй" хоосон хайрцаг (`Figure.astro`)
  - `coverImage: "/media/<төсөл>/cover.jpg"` — картын нүүр зургийг орлоно
- Зургийн файл: `public/media/<төсөл>/` (одоогоор файл оруулахгүй — хэрэглэгчийн шийдвэр).
- **API** (статик, build үед үүснэ): `/api/projects.json`, `/api/datasets/index.json`, `/api/datasets/<id>.json`, `/api/datasets/<id>.csv`. График бүрийн доор JSON/CSV татах холбоос автоматаар гарна.

## Дизайны тогтсон шийдвэр (хэрэглэгч баталсан — бүү өөрчил)
- Дэвсгэр бараан хар-хөх `#0F1420`. Цагаан/цайвар загвар **хэрэггүй**.
- Бичвэр: гарчиг цагаан, тайлбар саарал `#A6AEC0`, шошго `#C9CEDB`. **Өнгөт бичвэр хэрэглэхгүй** (шар, ногоон гэх мэт).
- Логоны 5 өнгө (`#FFD040 #00F0B4 #00E0F0 #6090FF #FF00FF`) зөвхөн график, цэг, шугамд.
- Нүүрний гол дүрс: цэгүүдээс бүтэх "mdc" лого + сүлжээ (`initLogoField` in `public/app.js`).
- Гарчгийн доор солонгон зураас хэрэггүй. Картууд жижиг, цэвэрхэн (pinecone.mn маягийн).
- Хөдөлгөөн их байх дуртай, гэхдээ `prefers-reduced-motion`-ыг хүндэл.

## Ээлжлэн ажиллах журам
1. Эхлэхдээ: `git pull` (GitHub: https://github.com/Temulenz/mdc-web), дараа нь `git status` — commit хийгдээгүй өөрчлөлт байвал өмнөх туслах дуусгаагүй байж магадгүй; хэрэглэгчээс асуу.
2. Ажлаа жижиг алхмаар хийж, алхам бүрийн дараа commit хий. Commit мессежийн эхэнд өөрийгөө заа:
   `[Claude] Төслийн картыг жижигрүүлэв` / `[ChatGPT] Холбогдох хуудсанд и-мэйл нэмэв`
3. Дуусахдаа: `npm run build` алдаагүй эсэхийг шалга, `HANDOFF.md`-д огноо + юу хийсэн + юу үлдсэнээ бич, commit хийгээд `git push`.
4. Нөгөө туслахын ажлыг устгах/дахин бичих бол эхлээд хэрэглэгчээс асуу.
5. Хэрэглэгчтэй монголоор харилц.

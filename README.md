# Bocskai Állategészségügyi Centrum – weboldal (Next.js)

A [bocskaiallatorvos.hu](https://bocskaiallatorvos.hu) Next.js (App Router) változata.
Az előző Vite + React SPA helyét veszi át: az oldalak szerveroldalon renderelődnek, a tartalom
a WordPress REST API-ból (`api.bocskaiallatorvos.hu`) érkezik.

## Indítás

```bash
npm install
cp .env.example .env.local   # szükség esetén módosítsd
npm run dev                  # http://localhost:3000
npm run build && npm start   # éles futtatás
```

## Felépítés

```
src/
  app/                  útvonalak (App Router)
    page.tsx            főoldal
    rolunk/ arlista/ galeria/ gyik/ kapcsolat/ karrier/ adatvedelmi-tajekoztato/
    szolgaltatasok/     lista (?page=) + [slug] részletező
    blog/               lista (?page=) + [slug] részletező
    palyazatok/[slug]/
    api/contact/        kapcsolati űrlap végpontja (a WordPress send-mail-nek továbbít)
    sitemap.ts robots.ts not-found.tsx layout.tsx
  components/           UI-komponensek (a kliensoldaliak 'use client'-tel)
  lib/
    cms/                AZ EGYETLEN HELY, ahol a WordPress API-t hívjuk
      config.ts         URL-ek, kategória-azonosítók, lapméretek
      client.ts         fetch + újrapróbálkozás + gyorsítótár (ISR)
      queries.ts        getPages, getPosts, getServices, getPrices, sendContactMail …
      transform.ts      nézetmodellek, olvasási idő
      types.ts          típusok
    seo.ts              metaadatok (title, description, Open Graph, canonical)
  data/
    cms-cache.fallback.json   tartalék tartalom, ha a WordPress nem elérhető
    jobs.ts                   álláshirdetések (statikus)
```

### Hogyan jut el az adat az oldalig?

Az oldalak **Server Component**-ek, amelyek közvetlenül a `@/lib/cms` függvényeit hívják
(pl. `getBlogPostBySlug`). A válaszokat a Next.js adat-gyorsítótára tárolja, és
`CMS_REVALIDATE_SECONDS` (alapból 10 perc) után frissíti – új WordPress-tartalomhoz
tehát nem kell újra buildelni. A böngésző soha nem hívja közvetlenül a WordPress API-t;
az egyetlen kivétel a kapcsolati űrlap, ami a saját `/api/contact` végponton megy át.

**Azonnali frissítés:** a WordPress mentéskor meghívhatja a `POST /api/revalidate` végpontot
(`Authorization: Bearer <REVALIDATE_SECRET>` fejléccel), ami azonnal érvényteleníti a CMS-gyorsítótárat –
így nem kell megvárni a 10 percet, és build hook sem szükséges. A titkos kulcsot a `REVALIDATE_SECRET`
környezeti változóban kell megadni. Opcionális törzs: `{"tags":["posts"]}` (érvényes: `cms`, `pages`,
`posts`, `partners`, `galleries`, `prices`, `media`).

Ha a WordPress a build vagy a frissítés pillanatában nem érhető el, a rendszer a
`src/data/cms-cache.fallback.json` tartalmát használja. Frissítése:

```bash
npm run cms:fallback
```

### Környezeti változók

Lásd a `.env.example` fájlt. Mindegyiknek van ésszerű alapértéke, így a projekt
konfiguráció nélkül is elindul.

## Mi változott a régi Vite-os oldalhoz képest?

- Valódi, szerveroldali renderelés → a keresők és közösségi megosztások is látják a tartalmat.
- `fetch-cms.js`, `generate-sitemap.js`, `CmsContext`, `MetaFetcher`, `MetaTags` megszűnt:
  helyüket a `lib/cms`, a `generateMetadata`, a `sitemap.ts` és a `robots.ts` vette át.
- Lapozás (`/blog?page=2`, `/szolgaltatasok?page=2`) URL-alapú, megosztható és indexelhető.
- A beágyazott base64 képek (logó, 404-es macska, pályázati kép) a `public/images` mappába kerültek;
  a CSS 500 KB-ról ~5 KB-ra csökkent.
- Az `<html lang>` `hu`.

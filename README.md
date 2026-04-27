# s-news-web

Spanish-language news portal frontend. Consumes the [s-news backend](https://github.com/joseallona/s-news) and renders a 4-tier newspaper-style layout (hero / featured / standard / brief). Supports editorial-bias toggling (left / center / neutral / right) on the article detail view.

## Stack

- **Next.js 16** (App Router)
- **React 19** + **TypeScript**
- **Tailwind CSS 4**
- **Playfair Display** + **Source Serif 4** (Google Fonts)

## Layout

```
app/                Next.js App Router pages
  page.tsx          Homepage with 4-tier newspaper grid + bias filter
  article/[id]/     Article detail with side-by-side original vs. rewritten
components/         ArticleCard variants, RewrittenColumn (bias toggle), TopicFilter, Pagination, ArticleImage
lib/                API client, env-driven config
```

## Getting started

Prerequisites: the [s-news backend](https://github.com/joseallona/s-news) running on `http://localhost:8001`.

```bash
cp .env.local.example .env.local   # fill in API URL + key
npm install
npm run dev
```

Visit <http://localhost:3000>.

## Configuration (`.env.local`)

```
NEXT_PUBLIC_API_URL=http://localhost:8001
NEXT_PUBLIC_API_KEY=<from-backend-admin>

# Optional: scope the frontend to a single topic (by ID or name).
# Leave blank to show all topics with a filter nav.
NEXT_PUBLIC_TOPIC_NAME=Energía

# Editorial bias: neutral | left | center | right
NEXT_PUBLIC_BIAS=neutral
```

## Key features

- **4-tier newspaper layout** — Hero (1 main + 3 secondary with thumbnails + 4 text-only), Featured (3-column), Standard (4-column with summaries), Brief (compact list with thumbnails)
- **Bias toggle on article detail** — switch between Izquierda / Centro / Neutral / Derecha without reloading
- **All articles forced to have an image** — falls back through `main_image` → `images[0]` → placeholder; pinned articles bypass the image filter
- **Automatic non-news filtering** — articles without images are hidden from the home page (unless pinned)

## License

TBD.

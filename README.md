# Garden Gnome Plant Store

A unified Next.js app with API routes + MongoDB backend.

## Features

- Plant catalog grid with name, price, categories, stock status
- Search by name and keyword (also matches categories)
- Filter by category, sort (new/new, price, name), pagination
- “In stock only” toggle and quick category chips
- Admin page to add plants with validation

## Getting Started

1. Set env:

```bash
MONGODB_URI=your_mongodb_connection_string
```

2. Install and seed:

```bash
npm install
npm run seed
```

3. Run dev:

```bash
npm run dev
```

Open <http://localhost:3000>

Admin add: <http://localhost:3000/admin>

## API

GET `/api/plants`

Query: `search, category, page, limit, sort, inStock`
Returns: `{ data, page, limit, total, totalPages, hasPrev, hasNext, sort }`

POST `/api/plants`

Body: `{ name, price, categories: string[], inStock?: boolean, imageUrl?: string }`

## Deployment (Vercel)

1. Push repo to GitHub
2. Import to Vercel
3. Set Environment Variable in Vercel Project: `MONGODB_URI`
4. Deploy

Optional: run the seeder locally against the same cluster to prefill data.

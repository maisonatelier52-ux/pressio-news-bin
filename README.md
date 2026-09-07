# Pressio (Foxiz) News — Next.js

A responsive Next.js news site with a live "Latest News" wire roundup and
SEO wired up for Google indexing.

## Run

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## What's new in this update

- **New "Latest News" category** (`/category/latest-news`) with 10 real,
  dated stories summarized in original wording from AP, NBC, NPR,
  Bloomberg and NASA — each links out to the original outlet via a
  "Read full coverage at ..." button. See `lib/articles.ts` for the
  `sourceName` / `sourceUrl` fields on each entry.
- **Homepage** now leads with the live Latest News item as the hero,
  a scrolling "Live" breaking-news ticker, and a dedicated Latest News
  grid section — everything else (Business, Politics, Fashion, Tech,
  Science, Blog) is unchanged below it.
- **Fixed a real bug**: the article detail page was importing author
  data from the wrong file, so most bylines (Pressio News, Pressio
  Style, etc.) silently failed to resolve. Now consistent across the
  site.
- **SEO**:
  - `app/sitemap.ts` and `app/robots.ts` auto-generate `/sitemap.xml`
    and `/robots.txt` from your articles, categories and authors.
  - Full metadata (title templates, canonical URLs, Open Graph, Twitter
    cards) on the homepage, every category page, every article and
    every author profile.
  - JSON-LD structured data: `NewsArticle` on articles, `ProfilePage`/
    `Person` on authors, `ItemList` for the Latest News roundup, and
    site-wide `WebSite` / `NewsMediaOrganization` schema.
  - Lazy-loaded/async-decoded images everywhere except the above-the-fold
    hero image (which loads eagerly for better LCP).

## Before you deploy

- Set `NEXT_PUBLIC_SITE_URL` to your real production domain (used by the
  sitemap, robots.txt and canonical/OG URLs). It currently falls back to
  a placeholder.
- Add a real `app/favicon.ico` — the metadata references `/favicon.ico`.
- The Latest News items are a manually curated snapshot from Sept 2026.
  Swap in your CMS/API feed in `lib/articles.ts` (`getLatestNews()`) when
  you're ready to make it fully live.
- Replace the Unsplash stand-in images with your own CDN assets for
  production, as before.

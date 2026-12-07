# SEO decisions & priority checklist — NexAIpla

Reference file for humans and agents: what is done, what is next, and how to choose the next SEO step.

**Site:** https://www.nexaipla.com  
**Property:** Google Search Console — `nexaipla.com`  
**Last updated:** 2026-06-24

---

## Goal

Rank as high as possible for **specific, realistic keywords** — not generic terms like “online booking” globally.

| Search type | Realistic target |
|-------------|------------------|
| `NexAIpla` (brand) | #1 after indexing |
| Niche + Cyprus/Greece (e.g. salon SMS booking) | Top 3–10 with content + backlinks (months) |
| Generic global terms | Unlikely without major authority spend |

**Formula:** specific keyword + clear page + useful content + real backlinks + time.

---

## Priority checklist

### Phase 1 — Foundation (technical)

| # | Step | Status | Notes |
|---|------|--------|-------|
| 1 | `robots.txt` + `sitemap.xml` in `public/` | ✅ Done | Live at `/robots.txt`, `/sitemap.xml` |
| 2 | Meta tags, canonical, OG, Twitter per page | ✅ Done | All 6 `index.html` files |
| 3 | JSON-LD (Organization / SoftwareApplication) | ✅ Done | Static in HTML |
| 4 | FAQ sections + FAQPage schema | ✅ Done | `FaqSection` on all landing pages |
| 5 | Google Search Console verified | ✅ Done | Domain property |
| 6 | Sitemap submitted & read successfully | ✅ Done | Re-submit after deploy — now 6 pages |

### Phase 2 — Indexing (do now)

| # | Step | Status | Action |
|---|------|--------|--------|
| 7 | Request indexing for all 6 URLs | ⬜ Next | Search Console → URL inspection → Request indexing for each URL below |
| 8 | Confirm pages indexed | ⬜ Pending | Weekly: **Indexing → Pages**; Google: `site:nexaipla.com` |

**URLs to inspect:**

- https://www.nexaipla.com/
- https://www.nexaipla.com/onlinebooking
- https://www.nexaipla.com/foodorder
- https://www.nexaipla.com/shoptraffic
- https://www.nexaipla.com/custom
- https://www.nexaipla.com/docsapp

### Phase 3 — Keyword focus (high impact)

| # | Step | Status | Action |
|---|------|--------|--------|
| 9 | Pick one primary keyword per page | ✅ Done | See table below |
| 10 | Tune titles & meta descriptions | ✅ Done | Cyprus & Greece; locale `el` (no country split) |
| 11 | Internal links with descriptive anchors | ✅ Done | `RelatedApps` on all product pages + home app cards |

**Suggested keyword map (edit when you choose final targets):**

| Page | Primary keyword (EN) | Primary keyword (EL) |
|------|----------------------|----------------------|
| Home | business software Cyprus & Greece | εφαρμογές επιχειρήσεις Κύπρος Ελλάδα |
| Online booking | online appointment booking Cyprus & Greece | online ραντεβού επιχειρήσεις Κύπρος Ελλάδα |
| Food order | restaurant online ordering Cyprus & Greece | παραγγελίες φαγητού online εστιατόρια |
| Shop traffic | live shop traffic Cyprus & Greece | ζωντανή κίνηση καταστήματος |
| Custom apps | custom business apps Cyprus & Greece | προσαρμοσμένες εφαρμογές επιχειρήσεις |
| DocsApp | local document AI offline Windows | τοπική τεχνητή νοημοσύνη εγγράφων offline |

### Phase 4 — Measurement

| # | Step | Status | Action |
|---|------|--------|--------|
| 12 | Vercel Web Analytics | ✅ Done (setup) | Enable Analytics on the Vercel project; `@vercel/analytics` on all apps — see `docs/privacy-analytics.md` |
| 13 | Weekly Search Console review | ⬜ Ongoing | Performance (queries), Indexing (errors), Core Web Vitals |

### Phase 5 — Authority & content (ranking lift)

| # | Step | Status | Action |
|---|------|--------|--------|
| 14 | 5–10 quality backlinks | ⬜ Pending | LinkedIn, directories, partners, email signature |
| 15 | 2–4 blog / guide articles | ✅ Done | Markdown at `content/articles/{slug}.{el\|en}.md` → `/articles` & `/en/articles`; 2 sample posts; Home + Footer links |
| 16 | Optional industry landing pages | ⬜ Later | e.g. `/for-salons`, `/for-restaurants` |
| 17 | PNG `og-image` (1200×630) | ⬜ Optional | Replace `public/og-image.svg` for better social previews |

### Phase 6 — Ongoing

| # | Step | Status | Action |
|---|------|--------|--------|
| 18 | Monthly content + links | ⬜ Recurring | 1 article and/or 1–2 backlinks per month |
| 19 | Monthly SERP & GSC review | ⬜ Recurring | Impressions, clicks, indexed count, tune titles |

---

## Decision: what to do next

Use this order when picking the next task:

```
IF sitemap Success BUT pages not indexed
  → Do step 7 (request indexing per URL), then step 8

ELSE IF indexed BUT no impressions in Performance
  → Do steps 9–11 (keywords + on-page tuning)

ELSE IF impressions but low clicks
  → Improve titles/descriptions (step 10); add FAQ/content (step 15)

ELSE IF clicks but not ranking top 10 for target keywords
  → Backlinks (step 14) + content (steps 15–16)

ALWAYS
  → Weekly step 8 + 13; monthly steps 18–19
```

**Current recommendation:** Deploy → request re-indexing for updated pages (titles changed).

**Markets:** Cyprus & Greece (equal). **Locale:** `el` without `el_CY` / `el_GR` split.

---

## Key files in this repo

| File | Purpose |
|------|---------|
| `public/robots.txt` | Crawl rules + sitemap pointer |
| `public/sitemap.xml` | URL list for Google (6 pages) |
| `public/og-image.svg` | Social preview image |
| `index.html`, `*/index.html` | Static SEO meta + JSON-LD |
| `src/i18n/en.json`, `el.json` | Dynamic titles/descriptions + FAQ copy |
| `src/i18n/useLang.ts` | Updates title, description, OG on language switch |
| `src/components/FaqSection.tsx` | FAQ UI + FAQPage schema |
| `src/constants/site-routes.json` | Sitemap URL list (product pages) |
| `content/articles/*.md` | Article source (frontmatter = native SEO fields) |
| `scripts/generate-articles.mjs` | Markdown → static HTML + manifest + vite inputs |
| `src/articles/generated/manifest.json` | Article metadata for React listing/home |
| `scripts/generate-sitemap.mjs` | Regenerates `public/sitemap.xml` on build (products + articles) |
| `scripts/seo-check.mjs` | Validates meta tags + sitemap in CI |
| `src/components/RelatedApps.tsx` | Internal links between product pages |
| `src/components/MarketingAnalytics.tsx` | Vercel Web Analytics (page views) |
| `src/lib/marketing/*` | First-touch `mkt_cid` attribution + server lead events |
| `docs/privacy-analytics.md` | Privacy / analytics notes (no GA4) |
| `src/constants/faq.ts` | FAQ item definitions per page |

---

## Timeline expectations

| Milestone | Typical time |
|-----------|----------------|
| `site:nexaipla.com` shows pages | 1–2 weeks after indexing requests |
| #1 for `NexAIpla` | Days–weeks after indexed |
| Top 10 for niche Cyprus/Greece keywords | 2–6 months |
| Top 3 for niche keywords | 6–12 months + content & backlinks |

---

## Out of scope (for now)

- Migrating to SSR/Next.js (only if indexing stalls)
- Paid Google Ads (separate from organic SEO)
- Generic global keywords without local/niche intent

---

## Changelog

| Date | Change |
|------|--------|
| 2026-10-05 | Articles system: markdown content, path-based el/en URLs, BlogPosting schema, sitemap + 2 sample guides |
| 2026-06-27 | SEO automation: related links, build-time sitemap, GA4 hook, CI seo:check |
| 2026-06-24 | DocsApp landing page added at `/docsapp`; sitemap → 6 URLs |
| 2026-06-20 | Markets expanded to Cyprus & Greece (equal); locale `el`; JSON-LD areaServed both countries |
| 2026-06-20 | Booking titles broadened (appointment businesses); `/custom` page added; sitemap → 5 URLs |
| 2026-06-20 | Phase 1 complete; sitemap Success (4 pages); checklist created |

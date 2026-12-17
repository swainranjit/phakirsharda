# SEO Implementation Report: Phakir Sarada Private Limited

**Site:** https://www.phakirsarada.com (preferred canonical: `https://www.phakirsarada.com`, no trailing slash)
**Date:** 17 December 2026
**Scope:** technical SEO, metadata, structured data, content, images, performance. Visual design, branding and business content were not changed.

---

## 1. Initial audit findings

**Stack:** React 19.3, React Router 7.18 (`BrowserRouter`, routes in `src/App.jsx`), Vite 8.3 (Rolldown), Tailwind CSS 4.3, Motion 14. Hosted as a static SPA on Hostinger (Apache/LiteSpeed via `public/.htaccess`). Configs for Vercel (`vercel.json`) and Netlify (`public/_redirects`) also exist.

**Public routes (verified in `src/App.jsx` and `src/data/businesses.js`):** `/`, `/about`, `/businesses`, `/businesses/{mining, construction, manufacturing, transportation, industrial-training}`, `/projects`, `/community`, `/locations`, `/careers`, `/contact`, `/privacy`, plus a catch-all 404.

| # | Finding | Severity |
|---|---|---|
| 1 | **Every URL served identical `<head>` HTML.** Titles and descriptions were set only by JavaScript, so social previews (WhatsApp, LinkedIn, Facebook, X) and non-rendering crawlers saw the home metadata on every page. | High |
| 2 | **Soft 404s.** The `.htaccess` SPA fallback returned HTTP 200 `index.html` for *any* URL, so `/anything` and `/businesses/unknown` were indexable duplicates of the home page. | High |
| 3 | No canonical URLs on any page. | High |
| 4 | No sitemap. `robots.txt` had the Sitemap line commented out. | High |
| 5 | No non-www → www redirect. `/about/` and `/about` both served content (duplicate URLs). | Medium |
| 6 | Structured data used the **non-www** URL (`https://phakirsarada.com/`), was a single static Organization block, and had no WebSite, WebPage or BreadcrumbList. | Medium |
| 7 | `og:image` was a **relative** URL (`/images/og-image.jpg`), which social platforms ignore. No `og:url`, no per-page OG/Twitter tags. (The file itself exists: 1200×630 JPEG.) | Medium |
| 8 | Titles were assembled at runtime as `Name \| Phakir Sarada Private Limited`. Home had no keyword context. Business descriptions reused the short on-page summary. | Low |
| 9 | Main JS bundle 496 kB in one file (React, Router, Motion and app code together). `gsap` was a dependency but never imported. | Low |
| 10 | The home hero photo (the LCP element) was discovered only after JavaScript ran. | Low |
| 11 | `<img>` elements rendered by `Picture` had no `width`/`height`. | Low |
| 12 | Business pages: the "Overview" label was a `<p>`, so the main copy had no H2. | Low |

**Checked and fine:** exactly one `<h1>` per page (confirmed in a headless browser, see §9). All meaningful images have alt text: decorative ones use `alt=""` inside links that already carry the business name as text. All literal internal links resolve. `lang="en-IN"` is set. The viewport meta is present.

**Content observations (not changed, see §9 Remaining issues):** many pages show "Details to be published" (`ContentPending`) blocks by design, because the company has not supplied the facts. These pages are thin until that content arrives.

---

## 2. Files created

| File | Purpose |
|---|---|
| `src/data/seo.js` | Single source of truth: canonical domain, per-route titles/descriptions, JSON-LD builder, and `headTags()` used by both the browser and the build. |
| `scripts/seo.mjs` | `generate` (sitemap, robots.txt, `.htaccess` routes, `_redirects`, `vercel.json`), `prerender` (writes each route's `<head>` into `dist/`) and `check` (validation). No new npm packages. |
| `public/sitemap.xml` | Generated, 14 URLs. |
| `SEO_IMPLEMENTATION_REPORT.md` | This report. |

## 3. Files modified

| File | Change |
|---|---|
| `src/hooks/usePageMeta.js` | Rewritten: applies the full tag set (title, description, robots, canonical, OG, Twitter, JSON-LD). Updates existing tags in place and removes stale ones (e.g. canonical on 404). |
| `src/pages/*.jsx`, `src/pages/businesses/*.jsx` (11 files) | Call `usePageMeta(pages.<route>)`. An unknown `/businesses/:slug` uses the 404 metadata. |
| `index.html` | Static OG tags and JSON-LD replaced by a `<!-- seo:start --> … <!-- seo:end -->` block that the build fills per route. |
| `public/.htaccess` | www + HTTPS canonical redirects, trailing-slash and `/index.html` normalisation, per-route prerendered HTML, **real HTTP 404** via `ErrorDocument`, `-Indexes`, AVIF MIME type, `no-cache` for all HTML. HTTPS enforcement and SPA routing are preserved. |
| `public/robots.txt` | Allows everything and references the sitemap. |
| `public/_redirects`, `vercel.json` | Regenerated with the same routes and real 404s (kept consistent in case those hosts are used). |
| `package.json` / `package-lock.json` | `build` now runs generate → vite build → prerender → check. Added `seo:generate` and `seo:check`. Removed the unused `gsap`. |
| `vite.config.js` | Vendor code splitting (React/Router and Motion in separate long-cacheable chunks). |
| `src/data/businesses.js` | Explicit `./site.js` import (so Node can load the data). Added image `height` values. |
| `src/components/common/Photo.jsx` | `<img>` gets intrinsic `width`/`height` when known. |
| `src/pages/businesses/BusinessPage.jsx` | "Overview" is now an `<h2>` (looks the same) with a screen-reader suffix naming the business. Added a contextual "See all our offices and locations" link. |

## 4. Metadata implemented

All titles and descriptions are defined in `src/data/seo.js`. Every page also gets `robots`, `canonical`, `og:type/site_name/locale/title/description/url/image(+width/height/alt)` and `twitter:card/title/description/image(+alt)`.

| Route | Title |
|---|---|
| `/` | Phakir Sarada Private Limited \| Mining, Construction & Manufacturing |
| `/about` | About Us \| Phakir Sarada Private Limited |
| `/businesses` | Our Businesses \| Phakir Sarada Private Limited |
| `/businesses/mining` | Mining Operations in Odisha \| Phakir Sarada Private Limited |
| `/businesses/construction` | Construction in Paradip, Odisha \| Phakir Sarada Private Limited |
| `/businesses/manufacturing` | Manufacturing \| Phakir Sarada Private Limited |
| `/businesses/transportation` | Transportation & Logistics \| Phakir Sarada Private Limited |
| `/businesses/industrial-training` | Industrial Training in Data, Cloud & IT \| Phakir Sarada Private Limited |
| `/projects` | Projects & Operations \| Phakir Sarada Private Limited |
| `/community` | Maakalarai Charitable Trust \| Community \| Phakir Sarada Private Limited |
| `/locations` | Office Locations in Odisha & Bengaluru \| Phakir Sarada Private Limited |
| `/careers` | Careers \| Phakir Sarada Private Limited |
| `/contact` | Contact & Business Enquiry \| Phakir Sarada Private Limited |
| `/privacy` | Privacy Notice \| Phakir Sarada Private Limited |
| 404 | Page Not Found \| Phakir Sarada Private Limited (`noindex, follow`, no canonical) |

Descriptions are unique (enforced by `seo:check`) and only state facts already on the site: districts, Paradip/Suntech, the training subjects and centres, office cities, and enquiry types.

**How it reaches crawlers:** at build time each route gets its own HTML file (`dist/_pages/<route>.html`; home is `dist/index.html`) with the correct `<head>`, so crawlers and link previews see the right tags without running JavaScript. In the browser, `usePageMeta` keeps the same tags correct during client-side navigation. Only the `<head>` is prerendered. The page body is still rendered by React, as before.

## 5. Sitemap URLs

`https://www.phakirsarada.com/sitemap.xml` (namespace `http://www.sitemaps.org/schemas/sitemap/0.9`):

```
https://www.phakirsarada.com/
https://www.phakirsarada.com/about
https://www.phakirsarada.com/businesses
https://www.phakirsarada.com/businesses/mining
https://www.phakirsarada.com/businesses/construction
https://www.phakirsarada.com/businesses/manufacturing
https://www.phakirsarada.com/businesses/transportation
https://www.phakirsarada.com/businesses/industrial-training
https://www.phakirsarada.com/projects
https://www.phakirsarada.com/community
https://www.phakirsarada.com/locations
https://www.phakirsarada.com/careers
https://www.phakirsarada.com/contact
https://www.phakirsarada.com/privacy
```

`<lastmod>` is deliberately omitted: there is no reliable per-page modification date, and a wrong date is worse than none. Business URLs are generated from `businesses.js`, so adding a business adds its route, sitemap entry and `.htaccess` rule on the next build.

## 6. Schema types implemented

One JSON-LD `@graph` per page (`<script id="structured-data">`), with entities linked by stable `@id`s:

| Type | `@id` | Where | Data used |
|---|---|---|---|
| Organization | `/#organization` | every page (once) | legal name, short name, URL, logo (`/icons/icon-512.png`, 512×512), image, email, telephone, Bengaluru corporate address, Bhubaneswar and Jagatsinghpur offices as `location` |
| Organization (subsidiary) | `/#suntech` | every page | Suntech Infra Consultancy Private Limited, Paradip address, `parentOrganization` → company |
| WebSite | `/#website` | every page | name, URL, `publisher` → company, `inLanguage: en-IN` |
| WebPage / AboutPage / ContactPage / CollectionPage | `<url>#webpage` | per page | title, description, `isPartOf` → website, `breadcrumb` |
| BreadcrumbList | `<url>#breadcrumb` | all except home | Home › Section (› Business) |
| Service | `<url>#service` | five business pages | name, summary, provider (company, or Suntech for construction), `areaServed` only where locations are confirmed (mining districts, Paradip) |

The Community page's WebPage has `about` set to the Maakalarai Charitable Trust (name and website). It deliberately does **not** claim a legal parent/child relationship, because that is unconfirmed.

**Not added, on purpose:** LocalBusiness (the offices are corporate offices, and the training-centre addresses lack postcodes), ratings/reviews, founding date, employee count, `sameAs` social profiles (none are verified), SearchAction (the site has no search), and Course (Google's course rich results need durations and fees, which are not yet confirmed).

## 7. Technical SEO improvements

- **Canonical host:** `phakirsarada.com` (http or https) → `https://www.phakirsarada.com` in **one** 301. Other http requests → https. Other hostnames (such as Hostinger preview domains) are not forced to www.
- **One URL per page:** `/about/` → `/about` (301). `/index.html` → `/` (301). Direct requests to `/_pages/...` → 404. Query strings are excluded from canonicals (e.g. `/contact?category=Careers` → canonical `/contact`).
- **Real 404s:** only known routes are served. Everything else gets **HTTP 404** with the React "Page not found" page (`noindex, follow`) via `ErrorDocument 404 /_pages/404.html`. This fixes soft 404s at the HTTP level, not just with a JavaScript `noindex`.
- **Directory listing** disabled (`Options -Indexes`).
- `robots.txt` allows all crawling, blocks no assets, and references the sitemap.

## 8. Performance improvements

| Change | Effect |
|---|---|
| Vendor code splitting | Before: one 496 kB JS file. After: app 73 kB + React/Router 257 kB + Motion 173 kB (gzip 22 + 82 + 59 kB). Total bytes are about the same, but library chunks stay cached across deploys and Vite's 500 kB warning is gone. |
| Hero image preload (home only) | `<link rel="preload" as="image" type="image/avif" imagesrcset=… fetchpriority="high">` so the LCP image downloads in parallel with the JavaScript. |
| `width`/`height` on photos | Intrinsic dimensions for layout stability (CLS). |
| Removed `gsap` | Unused dependency. |
| `.htaccess` caching | AVIF added to long-cache types. All HTML (including prerendered pages) is `no-cache`. |

Already in place before this work: AVIF/WebP `<picture>` with `srcset`, lazy loading below the fold, eager `fetchpriority="high"` hero, route-level code splitting, and `font-display: swap`.

**No Core Web Vitals score is claimed.** No Lighthouse/PageSpeed measurement was run against production. Measure after deployment (§10).

## 9. Validation results (all run on 17 Dec 2026)

| Check | Result |
|---|---|
| `npm ci` | Passed (0 vulnerabilities). |
| `npm run lint` (oxlint) | Passed, no warnings. |
| `npm run build` | Passed. Includes `seo.mjs check`. |
| Sitemap XML | Parsed with Python `xml.etree`: valid, correct namespace, 14 URLs, all `https://www.` with no trailing slash, query or duplicate. |
| robots.txt | Allows `/`, does not block the site, references the sitemap. |
| Sitemap URL ↔ routes | Every URL has a known route, a matching `.htaccess` rule (regex tested) and a prerendered file. |
| Canonicals | One per page, self-referencing, equal to `og:url`. None on 404. |
| Duplicate titles/descriptions | None. All descriptions are under 170 characters. |
| JSON-LD | Parses on all 14 pages. Exactly one company Organization node. Every `@id` reference resolves within the graph. |
| Internal links | All 29 literal `to="/…"` links resolve to known routes. |
| Runtime (headless Microsoft Edge, `vite preview`) | `/`, `/about`, `/businesses/mining`, `/businesses/industrial-training`, `/community`, `/contact?category=Careers`, `/does-not-exist`, `/businesses/unknown`: correct title, canonical and robots after hydration; exactly one description, JSON-LD, `og:title`, `twitter:title` and `<h1>` each; 404s have `noindex` and no canonical. |

**Not tested here:**
- The Apache/LiteSpeed rewrite rules on a real server. There is no Apache locally, and `vite preview` uses its own SPA fallback, not `.htaccess`. Verify after deploying (§10).
- Google Rich Results Test / Schema.org validator. These are online tools, so run them after deployment.
- Click-through client-side navigation in a browser (the same hook was verified on direct loads of each route).
- Lighthouse / Core Web Vitals.

## 10. Remaining issues and recommendations

1. **DNS/SSL prerequisite:** `www.phakirsarada.com` must resolve to the Hostinger site and have a valid SSL certificate **before** deploying, or the non-www → www redirect will send visitors to a broken host. If you would rather use the bare domain, change `SITE_URL` in `src/data/seo.js` and the host rule in `public/.htaccess`.
2. **Thin content:** many pages show "Details to be published". Manufacturing, Transportation and Careers in particular have little unique text. The biggest SEO gain now is real content: commodities and sites, the Paradip project scope, products, transport services, training duration and eligibility, and job openings.
3. **Home H1** is the tagline "Empowering Lives. Igniting Futures.". The company name sits just above it as an eyebrow. Consider including the company name or its business focus in the H1 wording, with the company's approval.
4. **Industrial Training** has a visually hidden H1 ("Industrial Training") because the visible headline is the tagline. This is acceptable, but a visible H1 would be stronger.
5. **Representative stock photos:** replace them with the company's own photography, using descriptive file names, e.g. `keonjhar-mine-operations.avif`.
6. **Logo:** an SVG or larger square PNG of the official logo would be a better Organization logo than the 512 px icon.
7. **Social profiles:** add verified LinkedIn and other URLs to `sameAs` in `seo.js` once they exist.
8. **Phone/email per office** are still TBC. Add them to `site.js` and they will flow into the pages, but update the structured data only if appropriate.
9. **Images in `public/images/` are not content-hashed** but are cached for a year. When you replace an image, give it a new file name.
10. **Analytics** have not been added (pending privacy review, per the README).
11. **Privacy notice** is marked DRAFT in the code. It is indexable, so finalise it with a legal adviser.

## 11. Manual Google Search Console actions

None of these have been done. They require your Google account.

1. Add a **Domain property** for `phakirsarada.com` (DNS TXT verification in Hostinger DNS). This covers www and non-www, http and https.
2. **Sitemaps** → submit `https://www.phakirsarada.com/sitemap.xml`.
3. **URL Inspection** → test the live URL for `/`, `/about` and one business page. Check that "User-declared canonical" equals "Google-selected canonical", then **Request indexing** for the key pages.
4. Run the **Rich Results Test** (https://search.google.com/test/rich-results) on `/` and `/businesses/mining`, and the Schema Markup Validator (https://validator.schema.org).
5. After 1–2 weeks, review **Pages** (indexing) for "Duplicate without user-selected canonical" or "Soft 404", and **Core Web Vitals** once there is enough traffic.
6. Optionally add the site to **Bing Webmaster Tools** (it can import from Search Console).

## 12. Hostinger deployment instructions

1. `npm ci && npm run build`. The build fails if any SEO check fails.
2. Upload the **contents** of `dist/` to `public_html/`, including the hidden `.htaccess` and the `_pages/` folder. Replace the old files and delete any stale old `assets/`.
3. Make sure Hostinger's own "Force HTTPS" or redirect settings do not conflict. One set of redirects in `.htaccess` is enough.
4. Verify with `curl` (or https://httpstatus.io):
   ```
   curl -sI http://phakirsarada.com/about            # 301 -> https://www.phakirsarada.com/about
   curl -sI https://www.phakirsarada.com/about/      # 301 -> https://www.phakirsarada.com/about
   curl -sI https://www.phakirsarada.com/about       # 200
   curl -sI https://www.phakirsarada.com/no-such-page   # 404
   curl -s  https://www.phakirsarada.com/businesses/mining | grep canonical
   curl -sI https://www.phakirsarada.com/sitemap.xml # 200
   ```
5. Open a few pages in the browser, click through the navigation and submit nothing through the form unless the endpoint is configured.
6. Paste a page URL into the LinkedIn Post Inspector or Facebook Sharing Debugger to confirm the preview.

**Maintenance:** add or rename pages in `src/data/seo.js` (and `App.jsx`). Business pages come from `businesses.js` automatically. Then run `npm run build`, which regenerates the sitemap and the `.htaccess` routes and re-checks everything. Commit the regenerated `public/` files.

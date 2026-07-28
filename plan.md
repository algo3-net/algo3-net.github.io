# algo3.net — WordPress → Static Site Migration Plan

## Context

This repo is an HTTrack mirror of the live WordPress site (Elementor + AIOSEO), captured under `www.algo3.net/`. The goal is to turn it into a clean, dependency-free static site deployable on GitHub Pages at the apex domain `algo3.net`, while preserving the existing visual design, page markup, and all working SEO metadata (title/description/OG/Twitter/JSON-LD/favicons).

Decisions already made:
1. **Keep the existing page-builder-generated HTML/CSS structure as-is** — no markup rewrite, no visual redesign. "Clean" means a clean *repo, file naming, and deployment*, not hand-authored semantic HTML.
2. **Full asset reorg** — flatten `wp-content/{themes,plugins,uploads}/...` into a generic `assets/{css,js,images,fonts}/` structure at repo root, with no WordPress- or Elementor-identifying **folder or file names** anywhere.
3. **Contact form → plain `mailto:info@algo3.net` link** (the old AJAX form posted to `admin-ajax.php`, which won't exist).
4. **Target domain: `algo3.net`** (apex, no `www`) — canonical/OG/JSON-LD all rewritten to `https://algo3.net/...`.
5. **Only one real legacy redirect**: `/contact/` → `/contact-us/`. The old `?p=NN`-style numeric-permalink stubs are dropped entirely (see section 2, step 6).
6. **Naming boundary — read this carefully**: "Elementor"/"WordPress" branding is scrubbed from everything *visible in the repo*: folder names, file names, comments, README, etc. It is **not** scrubbed from the CSS class names and `data-*` attributes baked into the HTML/CSS themselves (e.g. `elementor-element-70926366`, `elementor-widget-image`, `wp-singular`, `ekit-nav-menu`). Those class names are load-bearing — the stylesheets select on those exact strings to produce the current layout. Renaming them would mean rewriting every CSS selector and every matching HTML class consistently across all 6 pages and every stylesheet, which is real re-authoring work indistinguishable from the "hand-rebuild" approach that was explicitly rejected earlier to keep the UI/design pixel-identical. So: **file and folder names get scrubbed; the CSS/HTML class hooks that make the page render correctly stay exactly as they are.** This is the only way to guarantee the UI stays identical.
7. **Google Maps iframe on the contact page: keep as-is.** It's a static embed (`output=embed`), has no backend dependency, and needs no changes.
8. **`www.algo3.net` redirects to `algo3.net`.** GitHub Pages does this automatically, at no extra code cost — see section 3.

---

## 1. Final repo structure

```
algo3.net/                          (repo root = GitHub Pages source)
├── CNAME                           # "algo3.net"
├── README.md
├── .gitignore
├── robots.txt                      # new — AIOSEO no longer generates this
├── sitemap.xml                     # new — hand-written, 6 URLs
├── 404.html                        # GitHub Pages' native not-found page
├── index.html                      # home
├── about/index.html
├── contact-us/index.html
├── pricing/index.html
├── services/index.html
├── staff-augmentation/index.html
├── contact/index.html              # redirect stub → /contact-us/
└── assets/
    ├── css/
    │   ├── theme.css                # site theme base styles
    │   ├── style.css                # site theme main styles
    │   ├── header-footer.css        # header/footer layout styles
    │   ├── layout-core.css          # page-builder generated layout/grid CSS
    │   ├── layout-widgets.css       # page-builder generated widget styles (buttons, forms, etc.)
    │   ├── nav-kit.css              # nav menu + icon-pack plugin CSS
    │   └── ...                      # remaining plugin CSS, one file per current plugin CSS file, renamed for clarity
    ├── js/
    │   ├── theme.js                 # site theme frontend JS
    │   ├── layout-core.js           # page-builder core frontend JS
    │   ├── nav-kit.js               # nav menu + icon-pack plugin JS
    │   └── ...                      # remaining plugin JS, same rename convention
    ├── images/
    │   ├── logo/
    │   │   ├── algo3-logo.png               # was Algo3.png
    │   │   ├── algo3-logo-300x138.png
    │   │   ├── favicon-32.png
    │   │   ├── favicon-180.png
    │   │   ├── favicon-192.png
    │   │   └── favicon-270.png
    │   ├── icons/                   # 18 tech-stack icons: react.png, vue.png, nextjs.png, nodejs.png, ...
    │   └── photos/                  # hyb2.jpg, hyb3.jpg, ... incl. all existing responsive sizes (hyb12-1536x608.jpg etc.) and the two Unsplash photos
    └── fonts/
        └── icon-font.woff            # nav-kit's bundled icon font
```

**Naming source table** (so the migration script's mapping is traceable, per file):

| New file | Old source |
|---|---|
| `assets/css/theme.css` | `wp-content/themes/hello-elementor/theme.minb12b.css` |
| `assets/css/style.css` | `wp-content/themes/hello-elementor/style.minb12b.css` |
| `assets/css/header-footer.css` | `wp-content/themes/hello-elementor/header-footer.minb12b.css` |
| `assets/css/layout-core.css` | `wp-content/uploads/elementor/css/custom-frontend.min8b46.css` |
| `assets/css/layout-widgets.css` | `wp-content/uploads/elementor/css/custom-pro-frontend.min8b46.css` |
| `assets/css/nav-kit.css` | `wp-content/plugins/elementskit-lite/.../*.css` |
| `assets/js/theme.js` | `wp-content/themes/hello-elementor/assets/js/hello-frontend.minb12b.js` |
| `assets/js/layout-core.js` | page-builder core plugin JS |
| `assets/js/nav-kit.js` | `elementskit-lite` plugin JS |
| `assets/fonts/icon-font.woff` | `wp-content/plugins/elementskit-lite/modules/elementskit-icon-pack/assets/fonts/elementskit97ac.woff` |

The remaining plugin CSS/JS files (from `elementor`, `pro-elements`, `header-footer-elementor`) get the same treatment: renamed to describe *function* (e.g. `forms.css`, `carousel.js`) rather than *plugin brand*, added to this table as they're inventoried in step 1 of the migration procedure below.

**Deleted entirely** (WordPress/HTTrack artifacts with no static equivalent, and the numeric-permalink stubs — see step 6): `www.algo3.net/feed/`, `www.algo3.net/comments/`, `www.algo3.net/wp-json/`, `www.algo3.net/xmlrpc.php`, `www.algo3.net/xmlrpc0db0.php`, `www.algo3.net/index3f5a.html`, `index4837.html`, `index6213.html`, `indexcb30.html`, `indexe856.html`, and once migrated: `www.algo3.net/` itself, plus root-level `backblue.gif`, `fade.gif`, `hts-cache/`, `hts-log.txt`, and the root HTTrack `index.html`.

**Kept as-is**: `.claude/`, `skills-lock.json` (unrelated Claude Code tooling).

---

## 2. Migration procedure

1. **Build the asset mapping table first.** Enumerate every file under `wp-content/{themes,plugins,uploads}/` and assign it a final path under `assets/`. This table is the single source of truth for both the file moves and the HTML rewrites — do not rename ad hoc.

2. **Write a one-off migration script** (Python or Node, deleted after use) that:
   - Copies/renames every asset file per the mapping table into `assets/`.
   - For each of the 6 content pages, rewrites every `href`, `src`, `srcset` entry, and any `url()` in inline `<style>` blocks from its old `wp-content/...` path to the new `assets/...` path, using the same mapping table.
   - Moves each page from `www.algo3.net/<page>/index.html` to `<page>/index.html` at repo root (and `www.algo3.net/index.html` → `index.html`).
   - Verifies relative internal nav links (`about/index.html`, `../index.html`, etc.) still resolve correctly after the extra `www.algo3.net/` nesting level is removed — these are currently relative, so most should keep working, but this needs a check pass, not an assumption.

3. **Fix SEO tags on each of the 6 pages** — apply this exact substitution pattern per page (verify per-page, don't batch-blind):
   - `<link rel="canonical" href="...">` → `https://algo3.net/<page-path>/` (root page: `https://algo3.net/`)
   - `og:url` → same absolute URL
   - `og:image`, `og:image:secure_url`, `twitter:image` → `https://algo3.net/assets/images/logo/algo3-logo.png`
   - JSON-LD `@graph` (`BreadcrumbList`, `Organization`, `WebPage`, `WebSite`): replace every `https://www.algo3.net/...` with `https://algo3.net/...`, matching each page's new path in `WebPage`/`BreadcrumbList` entries.
   - **Delete** (dead references to a backend that no longer exists): RSS feed `<link rel="alternate">`, `<link rel="https://api.w.org/">` (wp-json), `<link rel="EditURI">` (xmlrpc), and the inline `<script>` blocks that configure the old admin-ajax endpoint, the emoji loader, and the nav-menu plugin's REST endpoint.
   - **Keep unchanged**: `<title>`, meta description, meta robots, `google-site-verification`, `twitter:card`, favicon `<link>` tags (just repoint to `assets/images/logo/`).

4. **Delete WordPress/HTTrack cruft** listed in section 1, after step 6's redirect is in place (so nothing is lost before its replacement exists).

5. **Contact form → mailto.** In `contact-us/index.html`, find the existing form block (currently `<form class="elementor-form">...</form>` — that class name is what's already in the page today, not something being introduced) and replace it with a simple link/button using `mailto:info@algo3.net`, styled with an existing button class from the same page so it fits the current design. Check whether the page-builder's form JS/validation script is used by any *other* widget on the page before deleting it wholesale — if isolated to the form, remove it.

6. **Redirects — only one.** Regenerate a single redirect page at `contact/index.html`:
   ```html
   <!DOCTYPE html>
   <html><head>
     <meta charset="utf-8">
     <meta http-equiv="refresh" content="0; url=https://algo3.net/contact-us/">
     <link rel="canonical" href="https://algo3.net/contact-us/">
     <title>Redirecting…</title>
   </head><body><p>This page has moved to <a href="https://algo3.net/contact-us/">https://algo3.net/contact-us/</a>.</p></body></html>
   ```
   The old `?p=37/47/86/100/121` numeric-permalink stubs (`index3f5a.html`, `index4837.html`, `index6213.html`, `indexcb30.html`, `indexe856.html`) are deleted with no replacement — they were WordPress's internal fallback URLs, already 301-redirected to the pretty permalinks before this mirror was taken, so they carry no real inbound-link value.

7. **Author `robots.txt`** (allow all, point to sitemap) **and `sitemap.xml`** (6 real URLs + lastmod) — AIOSEO generated these dynamically before; nothing produces them now.

8. **Add `404.html`** at repo root (GitHub Pages serves this automatically for unmatched paths).

9. **Add `CNAME`** file at repo root containing exactly `algo3.net`.

10. **Add `.gitignore`** (`.DS_Store`, etc.) and a **`README.md`** documenting the structure, the deploy mechanism, and a note that a markdown-based CMS (e.g. Eleventy or Jekyll) is a possible later phase — not committed to now.

---

## 3. GitHub Pages / DNS setup

- No build step required (plain HTML/CSS/JS) — set **Settings → Pages → Source = `main` branch, root**.
- Apex domains cannot use a DNS `CNAME` record — point your registrar's **A records** at GitHub Pages' 4 IPs (`185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`), plus `AAAA` records if you want IPv6. The `CNAME` *file* in the repo is a separate, GitHub-specific mechanism (tells GitHub which custom domain to serve) — unrelated to the DNS record type of the same name.
- **`www` → apex redirect**: also add a DNS `CNAME` record for `www.algo3.net` pointing at `<your-github-username>.github.io`. Once GitHub verifies both the apex A records and the `www` CNAME, it automatically 301-redirects `www.algo3.net` → `algo3.net` — no redirect page or extra code needed on our side, since the repo's `CNAME` file already declares `algo3.net` as the primary domain.
- GitHub auto-provisions the HTTPS certificate for the custom domain once DNS is verified — don't consider the migration done until that's active.

---

## 4. Verification checklist

- [ ] Serve locally (`python -m http.server`) and click through every internal nav link on all 6 pages.
- [ ] Confirm zero 404s in devtools Network tab for CSS/JS/image requests on each page.
- [ ] View-source each page: canonical/og:url match its real path; JSON-LD uses `algo3.net`.
- [ ] Validate JSON-LD with Google's Rich Results Test.
- [ ] Visit `/contact/`, confirm it redirects to `/contact-us/`.
- [ ] Click the contact page's mailto link, confirm it opens addressed to `info@algo3.net`.
- [ ] Confirm `robots.txt` and `sitemap.xml` are reachable at their root paths.
- [ ] After DNS propagates: confirm HTTPS is active and the live site renders identically to the current one.


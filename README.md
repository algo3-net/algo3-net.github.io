# algo3.net

Website for algo3.net, built with [Eleventy (11ty)](https://www.11ty.dev/) and deployed via GitHub Pages at the apex domain `algo3.net`.

Page content lives in Markdown files; Eleventy combines them with shared Nunjucks layouts/partials and writes a static site to `_site/`.

## Requirements

- [Bun](https://bun.sh) (package manager / script runner)
- Node.js 18+ (Eleventy's CLI runs on Node; CI uses Node 22)

## Commands

```bash
bun install        # install Eleventy
bun start          # dev server with live reload at http://localhost:8080
bun run build      # build the site into _site/
bun run clean      # delete _site/
```

## Structure

```
eleventy.config.js            Eleventy config (input: src/, output: _site/)
package.json
bun.lock                      Bun lockfile (commit it; CI installs with --frozen-lockfile)
.github/workflows/deploy.yml  builds the site and deploys it to GitHub Pages on push to main
src/
  index.md                    home                 -> /
  about.md                                         -> /about/
  services.md                                      -> /services/
  staff-augmentation.md                            -> /staff-augmentation/
  pricing.md                                       -> /pricing/
  contact-us.md               includes a mailto:info@algo3.net contact link -> /contact-us/
  _data/
    nav.json                  main menu items (active item is highlighted per page)
  _includes/
    layouts/base.njk          page shell: <head> + header + page content + footer
    partials/header.njk       site header / main navigation
    partials/footer.njk       site footer + shared scripts
    heads/*.html              per-page <head> (SEO meta, JSON-LD, page styles)
  assets/
    css/       stylesheets (theme + page-builder-generated layout/widget CSS)
    js/        frontend scripts
    images/    logo, favicons, tech-stack icons, photos
    fonts/     icon font
  contact/index.html          redirect -> /contact-us/ (old WordPress URL), copied as-is
  404.html                    copied as-is
  robots.txt, sitemap.xml, favicon.ico, CNAME ("algo3.net")   copied as-is
```

## Editing pages

Each page is a Markdown file in `src/` with front matter at the top:

| Field            | Purpose                                                         |
| ---------------- | --------------------------------------------------------------- |
| `layout`         | always `layouts/base.njk`                                       |
| `permalink`      | output URL of the page                                          |
| `title`          | page title (the `<title>` tag itself is in the page's head file) |
| `head`           | which file in `_includes/heads/` provides the page's `<head>`   |
| `bodyClass`      | classes on `<body>` used by the theme CSS                       |
| `postId`, `elementorTitle` | values the page-builder scripts expect                |
| `rel`            | relative path prefix to the site root (`""` or `"../"`)         |
| `progressBars`   | `true` to load the progress-bar script (About page)             |
| `showAddress`, `showMap` | contact-us page only: `true` shows the office address / Google map (both currently `false`, i.e. hidden) |

The body of each page is the original page-builder HTML. Markdown allows raw HTML, so it can be edited directly, and new plain-Markdown sections can be added alongside it.

**Rule for page bodies:** keep the HTML free of blank lines. In Markdown a blank line ends an HTML block, and the text after it gets wrapped in `<p>` tags, which breaks the layout. Indented code blocks are disabled in `eleventy.config.js`, so indentation is safe.

SEO metadata (title, description, Open Graph/Twitter tags, JSON-LD, canonical URL) for each page is in `src/_includes/heads/<page>.html`. The main menu is in `src/_data/nav.json`.

## Deployment

Pushing to `main` (or running the workflow manually from the Actions tab) runs `.github/workflows/deploy.yml`, which installs dependencies with Bun, builds the site with Eleventy and publishes only the generated `_site/` folder to GitHub Pages.

One-time setup: in the GitHub repo go to **Settings → Pages → Build and deployment → Source** and select **GitHub Actions** (instead of "Deploy from a branch"). Keep the custom domain set to `algo3.net`.

## History

The site was migrated off WordPress (Elementor) to static HTML, keeping the original page markup and styling (no visual redesign). It was then converted to Eleventy with Markdown page sources. The generated HTML renders the same as the previous static pages.

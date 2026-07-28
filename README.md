# algo3.net

Static site for algo3.net, deployed via GitHub Pages at the apex domain `algo3.net`.

## Structure

```
index.html                  home
about/index.html
contact-us/index.html       includes a mailto:info@algo3.net contact link
pricing/index.html
services/index.html
staff-augmentation/index.html
contact/index.html          redirect -> /contact-us/ (old WordPress URL)
assets/
  css/       stylesheets (theme + page-builder-generated layout/widget CSS)
  js/        frontend scripts
  images/    logo, favicons, tech-stack icons, photos
  fonts/     icon font
robots.txt
sitemap.xml
404.html
CNAME                        "algo3.net"
```

Page markup and styling were kept as-is from the original build (no visual redesign) — only file/folder naming, asset paths, and SEO metadata were cleaned up during the migration off WordPress.

## Future

A markdown-based CMS (e.g. Eleventy or Jekyll) is a possible later phase, not part of this build.

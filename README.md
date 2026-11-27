# jesusbejarano.com (static version)

A plain HTML/CSS/JavaScript copy of the portfolio site. It needs no WordPress, build
step, or framework, so it can be hosted on GitHub Pages as is.

## Folder layout

```
index.html                  Home: intro + project cards
about/index.html            About page
contact/index.html          Contact page
sample/index.html           All projects (same cards as the home page)
sample/<project>/index.html One page per project
404.html                    "Page not found" (GitHub Pages serves it automatically)

assets/css/fonts.css        Inter font (self-hosted, assets/fonts/)
assets/css/main.css         Base styles: grid, menus, cards, intro block
assets/css/custom.css       Overrides: colors, typography, accessibility, gallery, lightbox
assets/js/main.js           Scrolling menu, mobile menu, gallery lightbox, footer year
assets/img/                 Favicon, logo, and project screenshots (assets/img/samples/)
assets/svg/sprite.svg       Social icons (GitHub, LinkedIn, ...) used via <use href="...#github">
```

Each page is self-contained: the header (menu) and footer are repeated in every
HTML file. If you change the menu or the footer, update it in all 9 HTML files.

## Common edits

- **Add a project:** copy one of the `sample/<project>/` folders, change its text and
  screenshot, then add a card for it to `index.html` and `sample/index.html` (copy an
  existing `<article class="sample column">` block). Update the "Next project" links
  so they still form a loop.
- **Card screenshots** are 364px wide (`*-card.png`); **project page screenshots** are
  738px wide (`*-detail.png`), with a 1440px version (`*-full.png`) for high-density screens.
- **Colors** are CSS variables at the top of `assets/css/custom.css`.

## Preview locally

Links point to folders (`about/`), so open the site through a local web server
rather than double-clicking the files:

```
cd static-site
python -m http.server 8000
```

Then visit http://localhost:8000.

## Publish on GitHub Pages

1. Push the contents of this folder to a GitHub repository.
2. In the repository, go to **Settings > Pages**, choose **Deploy from a branch**,
   and pick the branch and the `/ (root)` folder.

The site is published from the `main` branch of github.com/jbeja/jesusbejarano, at
https://jbeja.github.io/jesusbejarano/. (The `gh-pages` branch holds the original
2016–2017 site, kept as a backup.)

All pages use relative links, so they work at any address. The one exception is
`404.html`: GitHub Pages shows it for missing URLs at any depth, so its links start
from the site root and include the repo name (`/jesusbejarano/assets/...`). If the site
moves to a custom domain such as jesusbejarano.com, remove `/jesusbejarano` from
those paths.

`.nojekyll` tells GitHub Pages to serve the files as they are, without running Jekyll.

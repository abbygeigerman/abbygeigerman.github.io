# Abby Geigerman author website

Jekyll site on GitHub Pages (classic build, so only GitHub-Pages-supported plugins: jekyll-seo-tag, jekyll-sitemap, jekyll-redirect-from). No CSS or JS frameworks.

Before changing any design, read `brand/README.md`, then `brand/playbook.md` and `brand/platforms.md`. Use only the colour roles and fonts in `brand/tokens.css` (Light A always the default; Evening only via the toggle). Pinyon Script only for the wordmark, monogram and footer signature. Do not invent the tagline or Substack name: they live as blank values in `_config.yml` (`brand_tagline`, `newsletter_name`) and are hidden until filled.

- Styles: `assets/css/site.css` (mobile first). Script: `assets/js/site.js` (colour mode, phone menu, announcement bar, book-spine shelves).
- Books: `_data/books.yml` feeds the homepage, `/books/` and each book page (`_layouts/book.html`, which also emits Book structured data).
- Handwriting font: Abby's own (Handwriting 2), self-hosted at `assets/fonts/abby-handwriting.woff2` as "Abby Hand" via `--font-hand`. It has letters, digits and basic punctuation only (no em dash, middle dot or arrows).
- Keep it mobile friendly: 44px tap targets, 16px+ inputs, no horizontal scroll at 360px.
- Preview locally: `bundle exec jekyll serve`.

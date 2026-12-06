# Playbook for Claude

How to use this system to generate assets and rebuild the website. Read the README first; this section is the recipe.

## Website CSS (GitHub Pages)

```css
:root, [data-theme="light-a"] {
  --ground:#eee8d1; --nav:#eee8d1; --depth:#29100c; --on-depth:#eee8d1;
  --field:#b3c1ac; --on-field:#3f1922; --ink:#3f1922; --accent:#464c49;
  --spine-1:#3f1922; --spine-2:#b3c1ac; --spine-3:#b39b88; --spine-4:#464c49;
  --font-script:'Pinyon Script',cursive;
  --font-serif:'EB Garamond',Garamond,Georgia,serif;
  --font-hand:'Abby Hand',cursive;
}
[data-theme="evening"] {
  --ground:#3f1922; --nav:#29100c; --ink:#eee8d1; --accent:#b3c1ac;
  --spine-1:#b3c1ac; --spine-2:#eee8d1;
}
@media (prefers-color-scheme: dark) {
  :root:not([data-theme]) { --ground:#3f1922; --nav:#29100c; --ink:#eee8d1; --accent:#b3c1ac; --spine-1:#b3c1ac; --spine-2:#eee8d1; }
}
body { background:var(--ground); color:var(--ink); font:18px/1.6 var(--font-serif); }
.btn { background:var(--accent); color:var(--ground); border-radius:4px; padding:12px 24px; }
```

Load Pinyon Script and EB Garamond (400, 500, italic) with one Google Fonts link; self-host Abby's handwriting woff2 with @font-face.

## Building a banner or thumbnail

1. Pick the mode (Light A default). Look up the layout in Platforms.
2. Use only role tokens and the type styles. Script only for the wordmark.
3. Check each text pair against the README table; do not use sage as text on cream.
4. Export YouTube art at the sizes in Platforms. Do not invent a tagline: use `[tagline]` and flag it.

## Easy YouTube editing system

- Pixelmator Pro: save one thumbnail template per variant (field, depth) with named layers: Headline, Accent word, Annotation, Chip, Face. Swap text and photo; never restyle.
- Video editor: save a title preset (EB Garamond cream), a lower-third preset (depth bar, field underline) and an end-card preset. Reuse them for every video.
- Keep the installed fonts identical on every machine: Pinyon Script, EB Garamond, Georgia.

## Prompt templates

- Banner: "Using the Abby Geigerman brand book, make a YouTube banner in Light A at 2560 x 1440 with the wordmark centred in the safe area and book spines at both edges. Leave the tagline as a placeholder."
- Thumbnail: "Make a variant B (depth) thumbnail for a video titled [title]. Headline of three to five lowercase words with one italic accent word in sage."
- Website: "Rebuild abbygeigerman's site as static HTML and CSS for GitHub Pages using the Playbook variables. Sections: nav, hero, books, newsletter band, footer signature. No frameworks."

## Do and don't

- Do keep both modes working; test Evening before shipping.
- Do keep the maroon and sage pairing as the lead.
- Don't use blackletter, dark green, orange with chartreuse, rhubarb or rusk.
- Don't add stock photos, gradients, shadows or emoji.
- Don't write the tagline, Substack name or handwriting font on Abby's behalf.

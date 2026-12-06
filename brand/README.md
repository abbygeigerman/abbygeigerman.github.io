Abby Geigerman is a fantasy author who documents her own process and creative life alongside a 9-to-5. One personal, face-forward brand runs across her author website, YouTube channel and Substack. YouTube draws mostly writers, Substack mostly readers; the visual brand is the same on both, only the content differs. Handles stay `@abbygeigerman` everywhere.

## Voice and feeling

- Mood: warm, scholarly, playful, inspiring. Classic and literary, never medieval, never techy.
- Think libraries, colourful book spines, handwriting, journals. Friend to friend, learning alongside the audience, not an authority handing down rules.
- Do not position Abby as a creator who "helps writers". Do not use tech or ML imagery, FIRE or finance angles, or dark green (too common).
- Lowercase is welcome in thumbnail headlines (`how i draft`). Site and Substack copy is sentence case.

## Two modes, one palette

Light A is the default; Evening is the dark companion. Both use the same six source colours, assigned to roles. Always style with role tokens, never raw palette names, so a mode switch is one attribute: `data-theme="light-a"` or `data-theme="evening"`.

| Role | Light A | Evening |
|---|---|---|
| `ground` | `#EEE8D1` cream | `#3F1922` bordeaux |
| `nav` | `#EEE8D1` | `#29100C` black fig |
| `depth` / `on-depth` | `#29100C` / `#EEE8D1` | `#29100C` / `#EEE8D1` |
| `field` / `on-field` | `#B3C1AC` sage / `#3F1922` | `#B3C1AC` / `#3F1922` |
| `ink` (main text) | `#3F1922` | `#EEE8D1` |
| `accent` (links, buttons) | `#464C49` slate | `#B3C1AC` |
| spines 1-4 | `#3F1922` `#B3C1AC` `#B39B88` `#464C49` | `#B3C1AC` `#EEE8D1` `#B39B88` `#464C49` |

The star of the brand is the maroon and sage pairing: bordeaux with sage fields. Rules that keep it legible:

- Body and headline text is `ink` on `ground` or `nav`; text on sage is `on-field`; text on `depth` is `on-depth`. Each pair is at least 7:1.
- Sage (`field`) is never text on cream: it is 1.5:1 in Light A. In Evening it is the accent text colour (8.1:1 on bordeaux).
- Buttons: fill `accent`, label `ground` (cream on slate in Light A, bordeaux on sage in Evening). Both are 7:1 or better.
- Spine colours are decoration only. Tan `#B39B88` and slate `#464C49` are never text; slate spines need a lighter neighbour on Evening ground (1.7:1 alone).
- Whimsy `#707567` and Mrs. Darcy `#432728` were considered and left out. Do not add them without asking.

## Type

- Wordmark and monogram: Pinyon Script (`wordmark`, `monogram`). Script is for the wordmark, the AG monogram and the site footer signature, and nowhere else. Never script body text or headings.
- Everything else: EB Garamond (`h1`, `h2`, `body`, `caption`, `video-text`). It is the workhorse and also the alternative wordmark face if script feels too much.
- Thumbnail headlines: Georgia bold, lowercase (`thumb-headline`), with one italic accent word (`thumb-accent`).
- Handwriting: Abby's own font, Handwriting 2 (`hand-note`, CSS family "Abby Hand"), made with Calligraphr. The site self-hosts it as `assets/fonts/abby-handwriting.woff2`; install the .otf for Pixelmator Pro and the video editor. Use handwriting for annotations, subtitles and taglines only.
- No blackletter or old English: tried and rejected as too medieval.
- Fonts to install for Pixelmator Pro and the video editor: Pinyon Script and EB Garamond (open-licensed, from Google Fonts). Georgia ships with macOS. On the website load the same two from Google Fonts, or self-host the woff2 files from GitHub Pages.

## Shape and spacing

Edges stay crisp like paper: `radius-sm` 2px for spines and chips, `radius-md` 4px for buttons and cards, 50% only for the face circle on thumbnails. Spacing steps are `space-1` to `space-8` (4, 8, 12, 16, 24, 32, 48, 64px). No gradients, no drop shadows, no emoji as decoration.

## Motifs

The book spine is the signature shape: tall rectangles of different heights and widths in the four spine colours, each with two thin bands cut out in the ground colour, sitting on a hairline shelf. Use it on banners, Substack headers and the site hero. A face-forward photo of Abby sits on thumbnails and the About page; no stock imagery.

## Open placeholders

Mark these in any asset you make and do not invent them: the on-channel tagline (Abby is brainstorming it), the Substack publication name (candidates still being brainstormed). The per-platform layouts are in the Platforms section; build rules and prompt templates are in the Playbook section.

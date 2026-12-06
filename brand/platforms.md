# Platforms

Layout specs for each surface. Every layout takes its colours from role tokens, so it works in Light A and Evening. Live mockups are in the components list: Wordmark, YouTubeBanner, Thumbnails, SubstackHeader, WebsiteHero.

## YouTube banner

- Canvas 2560 x 1440 px. Keep all text and the face inside the central safe area, about 1546 x 423 px (YouTube's published guidance; confirm against the channel customization preview before export).
- Default: `ground` background, book-spine strips at the far left and right, centred Pinyon wordmark "Abby Geigerman" in `ink`, one line of handwriting tagline below it in `accent` (tagline is a placeholder until Abby chooses it), and a 6px `field` rule along the bottom edge.
- Evening variant swaps the mode only; layout is identical.

## YouTube thumbnails

- Canvas 1280 x 720 px, made in Pixelmator Pro. Georgia bold lowercase headline, 3 to 5 words, one handwriting annotation (Abby's Handwriting 2), one highlight chip, and Abby's face in a circle.
- Variant A, field: `field` background, headline in `on-field`, chip in `ground`.
- Variant B, depth: `depth` background, headline in `on-depth`, the accent word italic in `field`.
- Keep the face on one side and the headline on the other; text never overlaps the face. Test legibility at about 168 x 94 px.

## YouTube videos

- On-screen text: EB Garamond, `video-text`, cream (`darcy-cream`) on dark footage or bordeaux (`night-bordeaux`) on cream cards. Lower thirds: `depth` bar with `on-depth` text and a 2px `field` underline.
- The channel catchphrase goes at the end of the intro; it is a placeholder until chosen.

## Substack

- Publication name: not decided. Use the literal text `[Publication name]` in any mockup. Monogram AG in Pinyon.
- Header: `ground` background, monogram, name in EB Garamond, handwriting subtitle, a Subscribe button (fill `accent`, label `ground`), and a post strip on `depth` with `on-depth` titles.
- Audience is readers: lead with life and story, then process. Substack's current image sizes were not verified here; check Substack's help pages before exporting.

## Author website

Custom code on GitHub Pages. Jobs of the site: landing page, sell the book, tease upcoming books, collect Substack signups.

- Nav on `nav` with the A.G. monogram at left and Garamond caption links.
- Hero on `ground`: Pinyon wordmark, italic Garamond "fantasy author" line, one `accent` button.
- Book covers row on `field` blocks, newsletter band on `depth`, footer on `nav` with the script signature.
- Use the CSS variables from the Playbook section; Light A is always the default; Evening is turned on only with the manual toggle (`data-theme`), and the choice is remembered.

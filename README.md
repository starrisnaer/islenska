# Íslenska with Queen

A little Duolingo-style Icelandic course, made as a gift.

Open the app: https://starrisnaer.github.io/islenska/

On iPhone: open in Safari → Share → Add to Home Screen.
On Android: open in Chrome → Install app.

## Files
- `index.html` — the whole app (lessons, vocabulary, styles, logic)
- `audio/` — one MP3 per Icelandic word or sentence, named by a hash of the text
- `sw.js` — offline support; bump `VERSION` when audio or icons change
- `manifest.webmanifest`, `icon-*.png` — what makes it installable as an app

Progress is stored in the browser on the device (localStorage key `isl-v1`).

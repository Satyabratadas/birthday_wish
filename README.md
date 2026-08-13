# birthday_wish

A single-page birthday site — a scrolling letter that starts at midnight and ends at sunrise.

The background gradient moves from night through dawn as you scroll, so the page physically travels through the hours of the birthday. It ends with candles you tap to blow out, which sets off confetti.

No build step, no npm, no dependencies to install. Four files and a photo.

---

## Run it locally

Open the folder and double-click `index.html`, or:

```bash
open index.html
```

Optionally, to serve it over `http://` instead of `file://` (useful for testing on your phone over the same wifi):

```bash
python3 -m http.server 8000
# then visit http://localhost:8000
```

There is **no** `npm install` step. Running any `npm` command in this folder will fail with `Could not read package.json` — that's expected, since this isn't an npm project.

An internet connection is needed the first time so the fonts and animation library load from their CDNs.

---

## Files

| File | What it does |
|------|--------------|
| `content.js` | **The only file you need to edit.** Name, age, photo, caption, and every line of the letter. |
| `app.js` | Builds the page from `content.js` and runs the animations. |
| `style.css` | All styling — the gradient, the photo frame, the candles. |
| `index.html` | Page shell. Loads the fonts, the stylesheet, and the scripts. |
| `our-photo.jpg` | The photo. Lives in this folder, next to the others. |

---

## Editing the content

Open `content.js`. Everything is in one object with comments above each section:

```js
const CONTENT = {
  tabTitle: "Happy 25th Birthday, Subhechha",
  herName:  "Subhechha",
  age:      25,
  yourName: "Satyabrata",

  photo:        "our-photo.jpg",
  photoCaption: "us — and every year after this one",
  ...
};
```

Change the text between the quotes. Keep the quotes, commas and brackets where they are — a missing comma will stop the page from rendering.

The letter paragraphs are a list. Add or remove as many as you like:

```js
paragraphs: [
  "First paragraph.",
  "Second paragraph.",
  "Third paragraph."
],
```

`age` drives the candles automatically — set it to `26` and you get a 2 and a 6, no other changes needed.

### Swapping the photo

1. Put your image in this folder and name it `our-photo.jpg`.
2. Make sure `photo:` in `content.js` matches that filename exactly, extension included.
3. Hard-refresh the browser (**Cmd+Shift+R**) so it doesn't serve the cached image.

The frame is 4:5, so portrait/vertical photos fit best. Wider images get cropped from the sides.

---

## Deploying

### Netlify Drop — easiest

Drag the whole folder onto [app.netlify.com/drop](https://app.netlify.com/drop). Live in about ten seconds.

Unclaimed sites are deleted after an hour, so click **Claim this site** to keep it — free, no card needed. Then rename it under Site configuration → Change site name.

### GitHub Pages

Push all files to the repo root (not a subfolder), then Settings → Pages → Deploy from a branch → `main` → `/ (root)`.

Note that a public repo means the letter is publicly readable by anyone who finds it.

---

## Built with

- Plain HTML, CSS, and JavaScript — no framework, no bundler
- [anime.js v4](https://animejs.com) for the entrance sequence and the confetti burst
- [Fraunces](https://fonts.google.com/specimen/Fraunces), [Instrument Sans](https://fonts.google.com/specimen/Instrument+Sans), and [Caveat](https://fonts.google.com/specimen/Caveat) via Google Fonts

The ambient motion — stars, drifting petals, the moon, the candle flames — is CSS. anime.js handles the orchestrated moments.

Both CDNs degrade gracefully: if anime.js can't load, the page detects it and falls back to a plain CSS version rather than breaking. `prefers-reduced-motion` is respected throughout, so the animations are skipped for anyone who has Reduce Motion enabled.
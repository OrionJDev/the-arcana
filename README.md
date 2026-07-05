# The Arcana — Tarot

A Hermetic tarot reader for the web. All 78 authentic Rider–Waite–Smith cards, single draws and three-card spreads, with upright and reversed meanings written in a serious esoteric voice.

**Live demo:** https://orionjdev.github.io/the-arcana/  <!-- update if your repo name differs -->

![The Arcana](cards/major_00.jpg)

## Features

- **All 78 cards** — the complete Major and Minor Arcana, using the public-domain 1909 Rider–Waite–Smith artwork.
- **Single Card** — draw one card with a 3D flip animation and its full meaning.
- **Three-Card Spread** — Past / Present / Future, drawn *without replacement* (no repeats in a reading — as real tarot works), each card flipping up in sequence with its own interpretation.
- **Reversals** — optional toggle; when on, each card has a 50% chance of landing reversed (art rotates, shadow meaning shown).
- **Persistent draw counter** — remembers your total across sessions via `localStorage`.
- **Mobile-first, dark aesthetic** — built for night use: a deep void, gold and mystic-purple accents, a twinkling starfield.

## How it works

Pure static site — no build step, no dependencies, no backend.

| File | Role |
|------|------|
| `index.html` | Page structure |
| `style.css`  | All styling and animations |
| `app.js`     | Draw logic, spread logic, flip/reveal, event wiring |
| `deck.js`    | The 78-card dataset (name, arcana, keywords, upright + reversed meanings) |
| `cards/`     | 78 card images, named by id (e.g. `major_00.jpg`, `Cups_01.jpg`) |

A card's `id` maps directly to its image file, so `deck.js` and `cards/` stay in sync by naming convention alone.

## Run it locally

Because it loads `deck.js` and image files, open it through a local server (not `file://`):

```bash
# Python 3
python3 -m http.server 8000
# then visit http://localhost:8000
```

## Deploy

Any static host works. For **GitHub Pages**: push this repo, then in **Settings → Pages** set the source to your `main` branch, root folder. Your app goes live at `https://<username>.github.io/<repo>/`.

## Card art

The Rider–Waite–Smith deck (illustrated by Pamela Colman Smith, published 1909) is in the **public domain**. Images sourced from Wikimedia Commons.

## License

Code released under the MIT License — see [LICENSE](LICENSE).

---

Built by [Orion](https://github.com/OrionJDev) · *Casperhead*
As above, so below.

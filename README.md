# The Oil Shelf 🌿

Elaine's essential-oil companion — every oil on the shelf, cataloged from photos of the bottles, organized by what it's traditionally good for.

- **Ailments** — 14 everyday complaints (headache, sleep, stress, sore muscles, immune season…), each listing which oils *on hand* may help and how to use them.
- **My Oils** — the shelf itself: 21 oils (12 singles, 9 blends) with brand, size, a one-line character sketch, and tap-able chips linking to the ailments each helps.
- **Safety** — dilution, hot oils, bergamot photosensitivity, pregnancy/kids/pets cautions.
- Search filters both views.

Buildless static PWA (vanilla JS) — same architecture as the Naples Guide. No backend, no accounts; the data lives in `app.js` (`OILS` and `AILMENTS`).

Uses are drawn from general/traditional aromatherapy practice (Young Living-style usage). To align entries with the **Essential Oil Desk Reference**, photograph the relevant pages and have Claude fold them into `app.js`.

Run locally: `python3 -m http.server 8792` → http://localhost:8792
Deploy: push to GitHub and import into Vercel (static, zero config), like the other apps.

*Not medical advice — traditional uses only.*

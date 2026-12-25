# demo.missaquarius.org

Working pages for missaquarius.org, on GitHub Pages (public by necessity; every page is `noindex`). Created 2026-11-24 for one page: `khmer/missaquarius.org/`, the native readers' review of missaquarius.org's Khmer (`/khmer-review`; a site's review page lives on its own root's demo site, `/build` Default 7). The founder, 2026-11-24: *"translate all English texts to khmer"*, then *"add to my father's group"*.

`khmer/missaquarius.org/` is GENERATED: by `.claude/skills/khmer-review/review.mjs sheet` from missaquarius.org's `node scripts/khmer-strings.mjs`, with screenshots from its `node scripts/khmer-capture.mjs` (stamped, media register M-0025). Edit those, never the files here.

## The front page and the wall (2026-12-25)

The shared demo template, one for every `demo.*` site (founder 2026-12-24: *"Should we create one template for all the demo sites to inherit?"*; 2026-12-25: *"no preview necessary; just launch each one in turn while i sleep"*).

- `kit/` is a COPY of `brand.333.eco/demo/`. ⛔ Never edit it here: `python3 demo/sync.py <this repo>` from brand.333.eco brings a new one, `python3 kit/check.py` proves it untouched.
- `demo.json` is this site's own part: the words, the card, the accent. `node kit/shots.mjs` retakes the small pictures and builds `index.html`, `km/index.html` and `wall.html`.
- The six boards are missaquarius.org's front page exactly as served on 2026-12-25, held still by `node freeze.mjs` from `page/*.gz`. ⛔ A dated record: never edited, and not redrawn when the live page moves on. Its scripts, links and visit counter are taken out; every word is kept (the script checks).
- The scene waits for the reader's tap to move (`"motion": "waits"`), and this site counts no visits.

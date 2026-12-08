# Brief: build the gingerbread village

You are the orchestrator of a Factory workstream. Split this brief across
agents so they build the village in parallel, then review and land their work.

## Goal

A single web page that shows a gingerbread village: houses of gingerbread with
icing-trimmed roofs, candy decorations, a snowy ground and a road. It must look
hand-made and festive, and it must be readable by anyone who opens the link.

## What exists already

The repository is scaffolded and ready. Read these before you start:

- `README.md` - what the page is and how the pieces fit together
- `index.html`, `css/village.css`, `js/village.js` - the shell that draws the
  village and reads `houses/manifest.json`
- `houses/gingerbread-cottage.json` - the reference house, copy its shape
- `tools/build_village.py`, `tools/check_village.py` - the generator and the
  validator you must run at the end

## Ground rules

1. **One house per agent.** Each agent creates exactly one new file,
   `houses/<slug>.json`, and nothing else. Never edit another agent's house
   file, never edit `houses/manifest.json` (it is generated), and never edit
   `js/village.js` or `css/village.css`.
2. **If the shell needs a change**, you (the orchestrator) make it yourself,
   after the agents are done, so two agents never edit the same file.
3. **Every house must be different.** Different proportions, different colours,
   different candy. A row of identical houses is a failed village.
4. **No new dependencies.** Plain HTML, CSS and JavaScript. No framework, no
   npm, no build step. The page has to work from a static file server.
5. **Every house carries a `note`**: one short English sentence about what
   happens in that house. It is shown in the page caption.

## House schema

```json
{
  "slug": "cocoa-chalet",
  "name": "Cocoa Chalet",
  "note": "Warm cocoa on the stove, always.",
  "x": 62,
  "y": 52,
  "width": 200,
  "height": 165,
  "wall": "#c98a4b",
  "roof": "#7b3f2a",
  "icing": "#fdf6e8",
  "candy": "#5cc8d8",
  "smoke": true
}
```

- `slug`: lowercase, dashes only, unique across the village
- `name`: display name, English
- `note`: one sentence, English
- `x`, `y`: position in percent of the village field, `x` 0-100, `y` 20-85
- `width`, `height`: pixels, width 140-260, height 120-220
- `wall`, `roof`, `icing`, `candy`: hex colours, `icing` must be light
- `smoke`: true or false

## Suggested split

Ask each agent for one house, and give it the schema plus one theme:

| Agent | House | Theme |
| --- | --- | --- |
| 1 | `cocoa-chalet` | chocolate walls, mint candy, tall chimney |
| 2 | `sugar-mill` | pale sugar walls, pink candy, round roof |
| 3 | `peppermint-silo` | red-and-white stripes via two-tone walls, tall and narrow |
| 4 | `candy-cane-cottage` | small and wide, candy canes on the roof |
| 5 | `gingerbread-bakery` | big and warm, the only one with smoke |
| 6 | `frosting-factory` | wide and low, candy-heavy |
| 7 | `cocoa-pavilion` | small, for the town square |
| 8 | `snowman-sweet-shop` | tiny, playful |

Adjust the count and the names to taste, but keep one file per agent.

## Acceptance criteria

The village is done when:

1. `python3 tools/build_village.py` regenerates `houses/manifest.json` and
   reports every house.
2. `python3 tools/check_village.py` passes with no errors.
3. The page renders every house: open `index.html` through a local server
   (`python3 -m http.server 8000`) and look at it. A house missing from the
   page is a bug, not a style choice.
4. No two houses look alike in shape and colour.
5. Every agent's work is in `main` as its own commit, with a message that names
   the house.

## Finish

- Merge every agent's work to `main`.
- Run the generator and the validator one last time.
- Push `main`. The page goes live through GitHub Pages at
  <https://ukjent7.github.io/gingerbread-village/>.
- Write the submission line for Guildmas: one sentence on how the village was
  built, and the link to the live page.

# Gingerbread Village

A gingerbread village, built by a Factory workstream with parallel agents.

Every agent owns exactly one house. A house is a single data file, so no two
agents ever touch the same file and the work merges without conflicts. A small
generator turns the house files into the manifest the page reads, and the page
itself is plain HTML, CSS and JavaScript with no build step and no dependencies.

## Look at it

- Live page: <https://ukjent7.github.io/gingerbread-village/>
- Source: <https://github.com/ukjent7/gingerbread-village>

Locally:

```bash
python3 -m http.server 8000
# open http://localhost:8000/
```

`file://` also works, except that `fetch()` of the manifest is blocked by the
browser, so use the local server.

## How it is put together

```
index.html              the village page
css/village.css         sky, snow, road, caption styling
js/village.js           reads houses/manifest.json, draws the houses as SVG
houses/<slug>.json      one house each, owned by one agent
houses/manifest.json    generated, do not edit by hand
tools/build_village.py  regenerates houses/manifest.json from houses/*.json
tools/check_village.py  validates every house file
.github/workflows/pages.yml  publishes the page to GitHub Pages
```

A house file looks like this:

```json
{
  "slug": "gingerbread-cottage",
  "name": "Gingerbread Cottage",
  "note": "The bakery of the village, warm ovens at all night.",
  "x": 6,
  "y": 46,
  "width": 180,
  "height": 150,
  "wall": "#d59a5f",
  "roof": "#8c3b2a",
  "icing": "#fdf6e8",
  "candy": "#e0559a",
  "smoke": true
}
```

`x` and `y` are percentages of the village field, `width` and `height` are
pixels at the default scale. `wall`, `roof`, `icing` and `candy` are the four
colours of the house. `smoke` adds a chimney plume.

## Rebuilding the village

```bash
python3 tools/build_village.py     # houses/*.json -> houses/manifest.json
python3 tools/check_village.py     # validate every house
```

Both run in CI as well, so a house that breaks the schema fails the build
instead of silently disappearing from the page.

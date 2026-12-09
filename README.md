# Gingerbread Village

A gingerbread village, built by parallel Droid agents: one agent per house,
nine houses in all.

Every agent owns exactly one house. A house is a single data file, so no two
agents ever touch the same file and the work merges without conflicts. A small
generator turns the house files into the manifest the page reads, and the page
itself is plain HTML, CSS and JavaScript with no build step and no dependencies.

## How it was built

The village is a direct application of the workstream pattern, minus the App:
one brief (`BRIEF.md`), then eight agents working in parallel, each owning a
single file, then a generator, a validator and a reviewer pass that fixed the
layout and the overlaps.

The scaffold in this repository was written first, so the agents only had to
produce data, not code. That is what kept the parallel work conflict-free:
file ownership was decided before anyone started.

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
## Contributing

Contributions are welcome! Please read [CONTRIBUTING.md](CONTRIBUTING.md) for the branch and pull-request workflow, commit message conventions, and local preview instructions. By participating in this project, you agree to follow our [Code of Conduct](CODE_OF_CONDUCT.md).

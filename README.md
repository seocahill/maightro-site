# maightró

Static site for "Maytró" project. Suíomh socair le haghaidh an togra "Maightreo".

The home page is a journey planner: pick two Mayo towns and it shows today's
trains next to each Maytró option. It runs entirely in the browser from
`source/data/timetables.json`, so there is no server or API key.

## Using

- [Middleman](https://middlemanapp.com/) and Tailwind, no JavaScript framework
- `bundle exec middleman build` builds the site into `build/`

## Timetable data

`source/data/timetables.json` is exported from the timetable engine in
[seocahill/maightro](https://github.com/seocahill/maightro) (`engine/`):

```sh
cd ../maightro/engine
python -m maytro_engine fetch     # today's Irish Rail GTFS feed
PYTHONPATH=. python ../../maightro-site/scripts/export_timetables.py \
  --out ../../maightro-site/source/data/timetables.json
```

The "Refresh timetables" GitHub workflow does this every Monday and commits the
file if it changed. Run it by hand from the Actions tab, giving the engine
branch if the engine isn't on `main` yet.

## Reports and PDFs

The reports in `source/reports/` are web versions of the project documents. After
editing one, rebuild its PDF:

```sh
bundle exec middleman build
python3 -m http.server 8765 -d build &
node scripts/make_pdfs.js
```

## Design

One schematic style for every map: 8px lines, white capsule stations with an ink
outline, yellow for anything new or selected. Line colours: Nephin green
`#00a05a`, Covey red `#e4002b`, Costello blue `#2f6fdf`. Type is Archivo
(self-hosted, SIL Open Font License), wide and heavy for headings.

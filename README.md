# maightró

Static site for "Maytró" project. Suíomh socair le haghaidh an togra "Maightreo".

The home page is a journey planner: pick two Mayo towns and it shows today's
trains next to each Maytró option. It runs entirely in the browser from
`source/data/timetables.json`, so there is no server or API key.

## Using

- [Middleman](https://middlemanapp.com/) and Tailwind, no JavaScript framework
- `bundle exec middleman build` builds the site into `build/`

## Scope

This version of the site covers Ballina, Foxford, Castlebar and Westport: a re-timed Ballina railcar (Option 1a) and through running once there is a loop at Manulla (Option 2). The original Maytró study also looked at a second railcar between Claremorris and Westport and an extension to Ballyhaunis. Those were left out to keep the proposal narrow. They are still in the engine's `scenarios.yaml` (`claremorris`, `ballyhaunis`) and can be added back to `scripts/export_timetables.py`. Claremorris and Ballyhaunis stay in the journey planner, because the Dublin–Westport trains serve them. They are also likely to gain from wider Dublin–Westport improvements, such as the All-Island Strategic Rail Review's aim of at least a train every two hours between regional centres.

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

Plain public-information style, like a council or community notice: one sans-serif font (Arial), near-black text on white, Mayo green for links and the header rule, and red only for new trains. Single 680px reading column, no stat callouts or decorative type. Works on phones and has a dark mode.

- Front page: what the proposal is, a simple line map, and a Ballina–Castlebar example table worked out from the live data (`home.js`).
- Journey times: compare any two towns (`planner.js`). Timetable: every train station by station (`timetable.js`).
- How it works: the time-distance charts (`charts.js`) with a plain explanation of how to read them.
- Journey logic for all three lives in `maytro.js`.

## Open data

`/data.html` lists every timetable with CSV downloads (`source/data/csv/`,
written by `scripts/timetables_csv.py`) and the full JSON. The weekly workflow
rewrites both.

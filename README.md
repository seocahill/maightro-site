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

Reads like a newspaper data story: white and ink, Spectral for headings and
long reading, Inter for everything else (both self-hosted, SIL Open Font
License), and Mayo red for emphasis and anything new. No logo: the name
"Maytró" with the subheading "Ballina · Castlebar · Westport railway".

The home page leads with the finding and two time-distance charts of every
train between Ballina and Westport (today and Option 1a), then key figures and
the journey planner. Reports and articles have a contents list and notes in
the margin. `/timetable.html` shows every Ballina–Westport journey station by
station.

Colours are CSS variables in `source/stylesheets/site.css` (RGB triplets used
by Tailwind as `bg`, `field`, `fg`, `mute`, `rule`, `accent`, `green`, `blue`,
`today`), with a `.dark` set. The page follows the system theme until someone
uses the moon button, which is remembered in localStorage.

Journey logic lives in `source/javascripts/maytro.js`, shared by the planner
and the timetable page.

## Open data

`/data.html` lists every timetable with CSV downloads (`source/data/csv/`,
written by `scripts/timetables_csv.py`) and the full JSON. The weekly workflow
rewrites both.

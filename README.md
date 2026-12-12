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

A plain public-information site in Mayo green and red: a white header with the
name "Maytró" and the subheading "Ballina · Castlebar · Westport railway" (no
logo), a green navigation bar with a red marker on the current page, and a red
stripe along the top. Timetables are real tables, long documents have a
contents sidebar, and reports and data are listed like publications. Type is
Public Sans (self-hosted, SIL Open Font License).

Colours are CSS variables in `source/stylesheets/site.css` (RGB triplets used
by Tailwind as `bg`, `band`, `card`, `field`, `fg`, `mute`, `rule`, `accent`,
`hoop`, `newbg`/`newfg`), with a `.dark` set. The page follows the system
theme until someone uses the moon button, which is remembered in localStorage.

Every map uses the same schematic style through the `.schematic` classes:
round stations, Nephin green, Covey red and Costello blue lines. The towns
picked in the journey planner turn red. They recolour for dark mode on their own.

## Open data

`/data.html` lists every timetable with CSV downloads (`source/data/csv/`,
written by `scripts/timetables_csv.py`) and the full JSON. The weekly workflow
rewrites both.

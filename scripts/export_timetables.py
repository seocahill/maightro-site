"""Export today's timetable and each Maytró option to JSON for the journey planner.

Run from the maightro repo's engine/ folder:

    PYTHONPATH=. python /path/to/maightro-site/scripts/export_timetables.py \
        --out /path/to/maightro-site/data/timetables.json

It uses the newest GTFS feed in engine/data/gtfs (``python -m maytro_engine fetch``),
or the 2023 test copy when none has been downloaded.
"""
from __future__ import annotations

import argparse
import datetime as dt
import json
import os
import sys

from maytro_engine.cli import DATA, run_one
from maytro_engine.scenario import load_scenarios

# Shown on the site, in this order. "today" is the published timetable.
OPTIONS = [
    ("status_quo", "today", "Today", "The published Irish Rail timetable."),
    ("option_1a_5min_turns", "1a", "Better connections",
     "Option 1a. The same Ballina railcar, re-timed with four extra short trips a day so it meets every "
     "Dublin–Westport train at Manulla in both directions. No new trains or track."),
    ("through", "2", "Direct to Westport",
     "Option 2. The Ballina railcar may also run through to Castlebar and Westport, so there's no "
     "change at Manulla."),
    ("claremorris", "3", "Second railcar",
     "Option 3. As Option 2, plus a second railcar shuttling between Claremorris and Westport."),
    ("ballyhaunis", "3b", "Second railcar to Ballyhaunis",
     "Option 3b. As Option 3, with the second railcar extended to Ballyhaunis."),
]


def main(argv=None):
    p = argparse.ArgumentParser()
    p.add_argument("--out", required=True)
    p.add_argument("--gtfs")
    p.add_argument("--date")
    p.add_argument("--time-limit", type=float, default=90)
    p.add_argument("--workers", type=int, default=4)
    p.add_argument("--only", default="", help="comma separated engine scenario names")
    a = p.parse_args(argv)
    args = argparse.Namespace(gtfs=a.gtfs, date=a.date, time_limit=a.time_limit, workers=a.workers,
                              step=1, warm_start=True, out=None,
                              railway=os.path.join(DATA, "railway.yaml"))
    allsc = load_scenarios(os.path.join(DATA, "scenarios.yaml"))
    only = {x for x in a.only.split(",") if x}
    out = {"generated": dt.datetime.now(dt.timezone.utc).isoformat(timespec="minutes"),
           "places": {}, "options": []}
    for engine_name, key, label, desc in OPTIONS:
        if only and engine_name not in only:
            continue
        print(f"... {engine_name}", file=sys.stderr, flush=True)
        sc, net, ev, trains, meta, info = run_one(engine_name, allsc[engine_name], args, [])
        out["gtfs"], out["date"] = meta["gtfs"], meta["date"]
        for s in net.stations.values():
            out["places"].setdefault(s.place, net.stations[s.place].name if s.place in net.stations else s.name)
        rows = []
        for t in sorted(trains, key=lambda t: t.first.dep if t.first.dep is not None else t.first.arr):
            if t.kind == "freight":
                continue
            rows.append({
                "id": t.id,
                "kind": "main" if t.kind == "main" else "railcar",
                "stops": [[net.stations[s.station].place, s.arr, s.dep] for s in t.stops],
            })
        out["options"].append({
            "key": key, "engine": engine_name, "label": label, "description": desc,
            "moved": [{"from": m["from"], "published": m["published"], "shift": m["shift"]}
                      for m in (meta.get("moved") or [])],
            "status": (info or {}).get("status", "published"),
            "railcar_minutes": sum(v["running_minutes"] for v in ev.vehicles),
            "trains": rows,
        })
    today = next((o for o in out["options"] if o["key"] == "today"), None)
    if today and not any(t["kind"] == "main" for t in today["trains"]):
        sys.exit(f"no main line trains on {out.get('date')} in {out.get('gtfs')}: is the date inside the feed?")
    os.makedirs(os.path.dirname(os.path.abspath(a.out)), exist_ok=True)
    with open(a.out, "w") as fh:
        json.dump(out, fh, separators=(",", ":"))
    print(f"wrote {a.out}: {out['gtfs']} {out['date']}, {len(out['options'])} options", file=sys.stderr)
    return 0


if __name__ == "__main__":
    sys.exit(main())

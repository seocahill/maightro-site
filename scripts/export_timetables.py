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

# Shown on the site, in this order: (engine scenario, loops, key, label, description).
# "today" is the published timetable.
OPTIONS = [
    ("status_quo", [], "today", "Today", "The published Irish Rail timetable."),
    ("do_minimum", [], "do-min", "Re-time only",
     "Do-minimum. The same Ballina railcar doing the same number of trips as today, re-timed to meet "
     "more Dublin–Westport trains at Manulla. No main line train moves, no extra trips, no new trains "
     "or track."),
    ("option_1a_5min_turns", [], "1a", "Better connections",
     "Option 1a. The same Ballina railcar, re-timed with four extra short trips a day so it meets "
     "Dublin–Westport trains at Manulla in both directions. Two main line trains move within Mayo. "
     "No new trains or track."),
    ("option_1a_5min_turns", ["manulla"], "1a-loop", "Better connections, with a Manulla loop",
     "Option 1a with a passing loop at Manulla. The loop lets the railcar keep every connection both "
     "ways alongside the Ballina freight trains."),
    ("through_castlebar", ["manulla"], "2", "Direct trains, with a Manulla loop",
     "Option 2. With a passing loop at Manulla, the Ballina railcar also runs through to Castlebar and "
     "Westport with no change, and turns some trips at Castlebar. No main line train moves."),
]

# Through running with the Castlebar turnback is a bigger search; warm start it
# from plain through running.
WARM_FROM = {"through_castlebar": "through"}

FREIGHT = os.path.join(DATA, "freight", "thursday_2026.yaml")


BRANCH = {"ballina", "foxford"}


def join_through(rows):
    """Join a railcar trip that ends at Manulla to the same railcar's next trip when it
    leaves within 10 minutes for the other side of the junction (Ballina branch to
    Castlebar and Westport, or back). The railcar only reverses there, so passengers
    stay on: one train, not a change."""
    out = []
    for r in rows:
        p = out[-1] if out else None
        if (p and r["kind"] == p["kind"] == "railcar"
                and p["id"].rsplit("-", 1)[0] == r["id"].rsplit("-", 1)[0]
                and p["stops"][-1][0] == "manulla" == r["stops"][0][0]
                and p["stops"][-1][1] is not None and r["stops"][0][2] is not None
                and 0 <= r["stops"][0][2] - p["stops"][-1][1] <= 10
                and bool({s[0] for s in p["stops"]} & BRANCH) != bool({s[0] for s in r["stops"]} & BRANCH)):
            p["stops"] = p["stops"][:-1] + [[ "manulla", p["stops"][-1][1], r["stops"][0][2]]] + r["stops"][1:]
        else:
            out.append({**r, "stops": [list(s) for s in r["stops"]]})
    return out


def freight_rows(path):
    """The freight paths the options keep, for the train charts (not for journeys)."""
    import yaml
    with open(path) as fh:
        paths = yaml.safe_load(fh).get("freight_paths") or []
    mins = lambda t: None if t is None else int(t[:2]) * 60 + int(t[3:5])
    place = lambda st: "manulla" if st == "manulla_bay" else st
    return [{"id": f["id"], "stops": [[place(st), mins(a), mins(d)] for st, a, d in f["stops"]]} for f in paths]


def main(argv=None):
    p = argparse.ArgumentParser()
    p.add_argument("--out", required=True)
    p.add_argument("--gtfs")
    p.add_argument("--date")
    p.add_argument("--time-limit", type=float, default=90)
    p.add_argument("--workers", type=int, default=4)
    p.add_argument("--freight", default=FREIGHT, help="freight paths to keep (empty for none)")
    p.add_argument("--merge", help="existing timetables.json whose other options are kept (with --only)")
    p.add_argument("--only", default="", help="comma separated engine scenario names")
    a = p.parse_args(argv)
    args = argparse.Namespace(gtfs=a.gtfs, date=a.date, time_limit=a.time_limit, workers=a.workers,
                              step=1, warm_start=True, out=None,
                              railway=os.path.join(DATA, "railway.yaml"),
                              freight=a.freight)
    allsc = load_scenarios(os.path.join(DATA, "scenarios.yaml"))
    only = {x for x in a.only.split(",") if x}
    out = {"generated": dt.datetime.now(dt.timezone.utc).isoformat(timespec="minutes"),
           "places": {}, "options": []}
    for engine_name, loops, key, label, desc in OPTIONS:
        if only and engine_name not in only:
            continue
        print(f"... {engine_name}", file=sys.stderr, flush=True)
        hint = None
        if engine_name in WARM_FROM:
            # the solver doesn't prove these best in the time allowed, so start
            # from a simpler scenario's answer, which is always a valid timetable here
            w = WARM_FROM[engine_name]
            print(f"... {w} (warm start)", file=sys.stderr, flush=True)
            hint = [t for t in run_one(w, allsc[w], args, loops)[3] if t.kind == "planned"]
        sc, net, ev, trains, meta, info = run_one(engine_name, allsc[engine_name], args, loops, hint)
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
        rows = [r for r in rows if r["kind"] != "railcar"] + join_through(
            sorted((r for r in rows if r["kind"] == "railcar"),
                   key=lambda r: (r["id"].rsplit("-", 1)[0], r["stops"][0][2] if r["stops"][0][2] is not None else r["stops"][0][1])))
        out["options"].append({
            "key": key, "engine": engine_name, "loops": loops, "label": label, "description": desc,
            "moved": [{"from": m["from"], "published": m["published"], "shift": m["shift"]}
                      for m in (meta.get("moved") or [])],
            "status": (info or {}).get("status", "published"),
            "railcar_minutes": sum(v["running_minutes"] for v in ev.vehicles),
            "trains": rows,
        })
    if a.merge:
        with open(a.merge) as fh:
            old = json.load(fh)
        new = {o["key"]: o for o in out["options"]}
        keep = {o["key"]: o for o in old["options"]}
        keep.update(new)
        order = [key for _e, _l, key, _lb, _d in OPTIONS]
        out["options"] = [keep[k] for k in order if k in keep]
        out["places"] = {**old.get("places", {}), **out["places"]}
        out.setdefault("gtfs", old.get("gtfs"))
        out.setdefault("date", old.get("date"))
    # freight is drawn on the train charts only; the journey planner never offers it
    out["freight"] = freight_rows(a.freight) if a.freight else []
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

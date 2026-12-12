"""Write the exported timetables as CSV, one file per option plus one with everything.

    python3 scripts/timetables_csv.py source/data/timetables.json source/data/csv
"""
import csv
import json
import os
import sys


def hhmm(m):
    if m is None:
        return ""
    m %= 1440
    return f"{m // 60:02d}:{m % 60:02d}"


def main(src, out):
    data = json.load(open(src))
    os.makedirs(out, exist_ok=True)
    head = ["option", "option_name", "train", "kind", "stop", "station", "arrive", "depart"]
    every = []
    for opt in data["options"]:
        rows = []
        start = lambda t: next(s[2] if s[2] is not None else s[1] for s in t["stops"])
        for t in sorted(opt["trains"], key=lambda t: (start(t), t["id"])):
            for i, (place, arr, dep) in enumerate(t["stops"], 1):
                rows.append([opt["key"], opt["label"], t["id"], t["kind"], i,
                             data["places"].get(place, place), hhmm(arr), hhmm(dep)])
        with open(os.path.join(out, f"{opt['key']}.csv"), "w", newline="") as f:
            w = csv.writer(f)
            w.writerow(head)
            w.writerows(rows)
        every += rows
    with open(os.path.join(out, "all.csv"), "w", newline="") as f:
        w = csv.writer(f)
        w.writerow(head)
        w.writerows(every)


if __name__ == "__main__":
    main(*sys.argv[1:3])

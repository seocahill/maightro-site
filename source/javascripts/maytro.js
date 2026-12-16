// Maytró timetable helpers: loads data/timetables.json (exported by the engine, see scripts/export_timetables.py)
// and works out journeys between towns, with direct trains and one change of 2 to 30 minutes.
{
  const MIN_CHANGE = 2, MAX_CHANGE = 30;
  const TOWNS = ["ballina", "foxford", "castlebar", "westport", "claremorris", "ballyhaunis"];
  // Ballina–Westport corridor for time-distance charts, km from Ballina (approximate).
  const AXIS = [["ballina", 0], ["foxford", 14], ["manulla", 33], ["castlebar", 41], ["westport", 58]];

  const hhmm = m => { m = ((m % 1440) + 1440) % 1440; return String(Math.floor(m / 60)).padStart(2, "0") + ":" + String(m % 60).padStart(2, "0"); };
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  function leg(t, a, b) {
    const s = t.stops; let i, j;
    for (i = 0; i < s.length; i++) if (s[i][0] === a && s[i][2] != null) break;
    if (i >= s.length) return null;
    for (j = i + 1; j < s.length; j++) if (s[j][0] === b && s[j][1] != null) return { train: t, from: a, to: b, dep: s[i][2], arr: s[j][1], i, j };
    return null;
  }

  function journeys(data, opt, a, b) {
    const trains = opt.trains, out = [];
    trains.forEach(t => { const d = leg(t, a, b); if (d) out.push({ dep: d.dep, arr: d.arr, legs: [d] }); });
    Object.keys(data.places).forEach(x => {
      if (x === a || x === b) return;
      trains.forEach(t1 => {
        const l1 = leg(t1, a, x); if (!l1) return;
        trains.forEach(t2 => {
          if (t2 === t1) return;
          const l2 = leg(t2, x, b); if (!l2) return;
          const w = l2.dep - l1.arr;
          if (w >= MIN_CHANGE && w <= MAX_CHANGE) out.push({ dep: l1.dep, arr: l2.arr, legs: [l1, l2] });
        });
      });
    });
    out.sort((p, q) => p.dep - q.dep || p.arr - q.arr || p.legs.length - q.legs.length);
    return out.filter(j => !out.some(k => k !== j && k.dep >= j.dep && k.arr <= j.arr && (k.dep > j.dep || k.arr < j.arr || k.legs.length < j.legs.length)))
      .filter((j, i, arr) => i === 0 || arr[i - 1].dep !== j.dep || arr[i - 1].arr !== j.arr);
  }

  function compare(data, key, a, b) {
    const today = data.options.find(o => o.key === "today"), opt = data.options.find(o => o.key === key);
    const jt = journeys(data, today, a, b), jo = journeys(data, opt, a, b);
    const isNew = j => !jt.some(k => Math.abs(k.dep - j.dep) <= 15);
    const hours = js => new Set(js.map(j => Math.floor(j.dep / 60)).filter(h => h >= 6 && h <= 22)).size;
    const avg = js => js.length ? Math.round(js.reduce((s, j) => s + j.arr - j.dep, 0) / js.length) : null;
    const first = js => js.length ? Math.min(...js.map(j => j.arr)) : null;
    return { today, opt, jt, jo, isNew,
      stats: { trains: [jt.length, jo.length], hours: [hours(jt), hours(jo)], avg: [avg(jt), avg(jo)], first: [first(jt), first(jo)] } };
  }

  const how = j => j.legs.length > 1 ? "Change at " + j.legs[0].to.replace("manulla", "Manulla").replace(/^./, c => c.toUpperCase()) + ", " + (j.legs[1].dep - j.legs[0].arr) + " min" : "Direct";

  // Corridor segments of every train, for a time-distance (Marey) chart.
  function corridor(opt) {
    const km = Object.fromEntries(AXIS);
    return opt.trains.map(t => {
      const pts = [];
      t.stops.forEach(([p, arr, dep]) => {
        if (!(p in km)) return;
        if (arr != null) pts.push([arr, km[p]]);
        if (dep != null && dep !== arr) pts.push([dep, km[p]]);
        else if (dep != null && arr == null) pts.push([dep, km[p]]);
      });
      return { id: t.id, kind: t.kind, pts };
    }).filter(t => t.pts.length > 1);
  }

  window.Maytro = { load: () => fetch("/data/timetables.json", { cache: "no-cache" }).then(r => r.json()), TOWNS, AXIS, hhmm, esc, journeys, compare, how, corridor, MAX_CHANGE };
}

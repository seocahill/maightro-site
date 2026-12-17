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

  // Time-distance (Marey) chart of every train between Ballina and Westport for one option.
  // Blue: Dublin–Westport trains. Green: the Ballina railcar. Red: railcar trips that are new
  // compared with today. Grey dashed: freight. Grey dots at Manulla mark the loop, where an option has one.
  function marey(svg, D, opt, today) {
    const W = 600, H = 300, L = 92, R = 8, T = 8, B = 26, t0 = 300, t1 = 1410;
    const x = t => L + (t - t0) / (t1 - t0) * (W - L - R), y = km => T + km / 58 * (H - T - B);
    const old = today && today !== opt ? corridor(today).filter(t => t.kind === "railcar").map(t => t.pts[0][0]) : null;
    let s = "";
    AXIS.forEach(([p, km]) => {
      const loop = p === "manulla" && (opt.loops || []).includes("manulla");
      s += `<line x1="${L}" x2="${W - R}" y1="${y(km)}" y2="${y(km)}" stroke="rgb(var(--rule))"${loop ? ' stroke-width="3"' : ""}/>` +
        `<text x="${L - 8}" y="${y(km) + 4}" text-anchor="end">${p === "manulla" ? (loop ? "Manulla loop" : "Manulla") : esc(D.places[p])}</text>`;
    });
    for (let h = 6; h <= 22; h += 4) s += `<text x="${x(h * 60)}" y="${H - 6}" text-anchor="middle">${String(h).padStart(2, "0")}:00</text>`;
    const line = (pts, attrs) => `<polyline fill="none" ${attrs} points="${pts.map(([a, k]) => x(a).toFixed(1) + "," + y(k).toFixed(1)).join(" ")}"/>`;
    corridor({ trains: (D.freight || []).map(f => ({ ...f, kind: "freight" })) })
      .forEach(t => s += line(t.pts, 'stroke="rgb(var(--mute))" stroke-width="1.6" stroke-dasharray="4 3"'));
    corridor(opt).forEach(t => {
      const isNew = old && t.kind === "railcar" && !old.some(o => Math.abs(o - t.pts[0][0]) <= 12);
      const c = t.kind === "main" ? "var(--blue)" : isNew ? "var(--accent)" : "var(--green)";
      s += line(t.pts, `stroke="rgb(${c})" stroke-width="${isNew ? 2.4 : 1.6}"`);
    });
    svg.innerHTML = s;
  }

  window.Maytro = { marey, load: () => fetch("/data/timetables.json", { cache: "no-cache" }).then(r => r.json()), TOWNS, AXIS, hhmm, esc, journeys, compare, how, corridor, MAX_CHANGE };
}

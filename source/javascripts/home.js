// Front page: the Ballina–Castlebar example tables and the data date. Uses window.Maytro from maytro.js.
{
  const M = window.Maytro, $ = id => document.getElementById(id);
  const cell = (j, isNew) => j ? `<td${isNew ? ' class="new"' : ""}>${M.hhmm(j.dep)} → ${M.hhmm(j.arr)}</td>` : "<td>–</td>";

  // Pair today's journeys with the proposed ones that leave within 15 minutes of them.
  function rows(c) {
    const used = new Set(), out = [];
    c.jo.forEach(j => {
      const t = c.jt.find(k => !used.has(k) && Math.abs(k.dep - j.dep) <= 15);
      if (t) used.add(t);
      out.push([j.dep, t, j]);
    });
    c.jt.forEach(t => { if (!used.has(t)) out.push([t.dep, t, null]); });
    return out.sort((a, b) => a[0] - b[0]).map(([, t, j]) => `<tr>${cell(t, false)}${cell(j, j && !t)}</tr>`).join("");
  }

  M.load().then(d => {
    const day = new Date(d.date + "T12:00:00").toLocaleDateString("en-IE", { weekday: "long", day: "numeric", month: "long", year: "numeric" });
    $("home-date").textContent = `Timetables from Irish Rail's published data for ${day}.`;
    const bc = M.compare(d, "1a", "ballina", "castlebar"), cb = M.compare(d, "1a", "castlebar", "ballina");
    $("ex-bc").innerHTML = rows(bc);
    $("ex-cb").innerHTML = rows(cb);
    if (bc.jt.length) $("ex-intro").textContent = `Around 1,100 people commute between Ballina and Castlebar. Today the first train from Ballina that reaches Castlebar leaves at ${M.hhmm(bc.jt[0].dep)}. These are the weekday journeys, with a change at Manulla, today and with the re-timed train.`;
  }).catch(() => { $("ex-bc").innerHTML = '<tr><td colspan="2">Couldn\'t load the timetables.</td></tr>'; });
}

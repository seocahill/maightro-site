// Home page: time-distance charts of every train, key figures, and the journey planner.
// Uses window.Maytro from maytro.js.
{
  const M = window.Maytro, $ = id => document.getElementById(id);
  const S = { from: "ballina", to: "castlebar", option: "1a" };
  let D;

  // Time-distance (Marey) chart of the Ballina–Westport corridor, 05:00 to 23:00.
  function marey(svg, opt, today) {
    const W = 600, H = 300, L = 70, R = 8, T = 8, B = 26, t0 = 300, t1 = 1380;
    const x = t => L + (t - t0) / (t1 - t0) * (W - L - R), y = km => T + km / 58 * (H - T - B);
    const old = today ? M.corridor(today).filter(t => t.kind === "railcar").map(t => t.pts[0][0]) : [];
    let s = "";
    M.AXIS.forEach(([p, km]) => s += `<line x1="${L}" x2="${W - R}" y1="${y(km)}" y2="${y(km)}" stroke="rgb(var(--rule))"/><text x="${L - 8}" y="${y(km) + 4}" text-anchor="end">${p === "manulla" ? "Manulla" : M.esc(D.places[p])}</text>`);
    for (let h = 6; h <= 22; h += 4) s += `<text x="${x(h * 60)}" y="${H - 6}" text-anchor="middle">${String(h).padStart(2, "0")}:00</text>`;
    const tr = M.corridor(opt);
    tr.forEach(t => {
      const isNew = today && t.kind === "railcar" && !old.some(o => Math.abs(o - t.pts[0][0]) <= 12);
      const c = t.kind === "main" ? "var(--blue)" : isNew ? "var(--accent)" : "var(--green)";
      s += `<polyline fill="none" stroke="rgb(${c})" stroke-width="${isNew ? 2.4 : 1.6}" points="${t.pts.map(([a, k]) => x(a).toFixed(1) + "," + y(k).toFixed(1)).join(" ")}"/>`;
    });
    svg.innerHTML = s;
    return tr.length;
  }

  const row = (j, isNew) =>
    `<li class="flex items-baseline justify-between gap-3 border-b border-rule py-2.5 tabular-nums">` +
    `<b class="whitespace-nowrap font-semibold ${isNew ? "text-accent" : ""}">${M.hhmm(j.dep)} – ${M.hhmm(j.arr)}</b>` +
    `<span class="text-right text-sm text-mute">${isNew ? "New · " : ""}${j.arr - j.dep} min · ${M.esc(M.how(j))}</span></li>`;
  const empty = '<li class="border-b border-rule py-3 text-mute">No trains, or no change shorter than ' + M.MAX_CHANGE + " minutes.</li>";

  function render() {
    const a = S.from, b = S.to;
    if (!D.options.some(o => o.key === S.option)) S.option = "1a";
    const c = M.compare(D, S.option, a, b);
    $("option").value = S.option;
    $("option-desc").textContent = c.opt.description;
    $("title-option").textContent = "With Maytró: " + c.opt.label;
    $("tt-link").href = "/timetable.html?option=" + S.option;

    if (a === b) {
      $("route").textContent = "Pick two different towns";
      ["headline", "note-today", "note-option"].forEach(k => $(k).textContent = "");
      $("list-today").innerHTML = $("list-option").innerHTML = $("moved").innerHTML = "";
      return;
    }

    $("route").textContent = D.places[a] + " to " + D.places[b];
    const more = c.jo.length - c.jt.length;
    const fa = v => v == null ? "–" : M.hhmm(v);
    $("headline").textContent = more > 0
      ? `${more} more ${more === 1 ? "train" : "trains"} a day than today. ${c.stats.hours[1]} of 17 hours have a train, against ${c.stats.hours[0]}. First arrival ${fa(c.stats.first[1])}.`
      : more === 0 ? "The same number of trains as today." : "Fewer options than today on this journey.";
    $("note-today").textContent = "· " + c.jt.length + " trains";
    $("note-option").textContent = "· " + c.jo.length + " trains";
    $("list-today").innerHTML = c.jt.map(j => row(j, false)).join("") || empty;
    $("list-option").innerHTML = c.jo.map(j => row(j, c.isNew(j))).join("") || empty;

    const moved = c.opt.moved || [];
    $("moved").innerHTML = moved.length
      ? '<p class="border-l-2 border-accent pl-4 text-[15px] text-mute"><b class="font-semibold text-fg">What this option changes on the main line.</b> ' +
        moved.map(m => `The ${M.hhmm(m.published)} from ${M.esc(D.places[m.from])} runs ${Math.abs(m.shift)} minutes ${m.shift > 0 ? "later" : "earlier"} through Mayo.`).join(" ") +
        " Irish Rail would need to confirm these against the rest of the line.</p>"
      : "";

    const q = `?from=${a}&to=${b}&option=${S.option}`;
    if (location.search !== q) history.replaceState(null, "", q + location.hash);
  }

  M.load().then(d => {
    D = d;
    const p = new URLSearchParams(location.search);
    ["from", "to", "option"].forEach(k => { if (p.get(k)) S[k] = p.get(k); });
    if (!M.TOWNS.includes(S.from)) S.from = "ballina";
    if (!M.TOWNS.includes(S.to)) S.to = "castlebar";

    const today = d.options.find(o => o.key === "today"), base = d.options.find(o => o.key === "1a");
    $("paths-today").textContent = marey($("marey-today"), today) + " train paths";
    $("paths-option").textContent = marey($("marey-option"), base, today) + " train paths";

    const bc = M.compare(d, "1a", "ballina", "castlebar");
    $("figs").innerHTML = [
      [`${bc.stats.trains[0]} <em>→ ${bc.stats.trains[1]}</em>`, "Ballina to Castlebar trains a day"],
      [`${bc.stats.hours[0]} <em>→ ${bc.stats.hours[1]}</em>`, "hours of the day with a Ballina–Castlebar train, of 17"],
      ["<em>11</em> of 11", "main line trains connected at Manulla both ways, against 6 today"],
      ["€0", "capital cost. Running cost about €2.1m a year"],
    ].map(([v, l]) => `<div><b>${v}</b><span>${l}</span></div>`).join("");

    const towns = M.TOWNS.map(t => `<option value="${t}">${M.esc(d.places[t])}</option>`).join("");
    ["from", "to"].forEach(k => { $(k).innerHTML = towns; $(k).value = S[k]; $(k).onchange = e => { S[k] = e.target.value; render(); }; });
    $("swap").onclick = () => { [S.from, S.to] = [S.to, S.from]; $("from").value = S.from; $("to").value = S.to; render(); };
    $("option").innerHTML = d.options.filter(o => o.key !== "today").map(o => `<option value="${o.key}">${M.esc(o.label)}</option>`).join("");
    $("option").onchange = e => { S.option = e.target.value; render(); };

    const day = new Date(d.date + "T12:00:00").toLocaleDateString("en-IE", { weekday: "long", day: "numeric", month: "long", year: "numeric" });
    $("data-note").textContent = `Timetables for ${day}, from Irish Rail's published GTFS data (${d.gtfs}). The Maytró options come from an open-source scheduling model that keeps every Dublin connection Irish Rail guarantees today and the single-track rules. They are proposals, not a real service. A change of train counts if the wait is 2 to ${M.MAX_CHANGE} minutes.`;
    render();
  }).catch(() => { $("list-today").innerHTML = '<li class="py-3 text-accent">Couldn\'t load the timetables.</li>'; });
}

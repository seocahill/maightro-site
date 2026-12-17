// Full timetable page: one column per journey, one row per station, for the chosen timetable.
{
  const M = window.Maytro, $ = id => document.getElementById(id);
  const S = { option: new URLSearchParams(location.search).get("option") || "1a", dir: 0 };
  let D;

  function render() {
    const opt = D.options.find(o => o.key === S.option) || D.options.find(o => o.key === "1a");
    const today = D.options.find(o => o.key === "today");
    const [a, b] = S.dir ? ["westport", "ballina"] : ["ballina", "westport"];
    const at = (j, p, i) => {
      // only the part of each train the passenger rides: a short train calls
      // at Manulla and Foxford twice, out to Castlebar and back
      let leave = null;
      for (const l of j.legs) for (let k = l.i; k <= l.j; k++) {
        const s = l.train.stops[k];
        if (s[0] !== p) continue;
        if (p === "manulla") {
          // the branch and main line platforms are both "manulla": arrive at the
          // first, leave from the last (a through train reverses between them)
          if (i === 2 && l === j.legs[0]) return k === l.i ? s[2] : s[1] ?? s[2];
          if (i === 3 && l === j.legs[j.legs.length - 1] && k < l.j) leave = s[2] ?? s[1];
          continue;
        }
        return k === l.j ? s[1] : s[2] ?? s[1];
      }
      return leave;
    };
    // Ballina-Westport journeys, plus journeys that only go as far as Castlebar
    // (short trains that turn back there), so every train in the option shows.
    const both = o => {
      const main = M.journeys(D, o, a, b);
      const short = S.dir ? M.journeys(D, o, "castlebar", b) : M.journeys(D, o, a, "castlebar");
      const same = (j, k) => S.dir
        ? j.arr === k.arr && j.legs[0].train === k.legs[0].train
        : j.dep === k.dep && j.legs[j.legs.length - 1].train === k.legs[k.legs.length - 1].train;
      const extra = short.filter(k => !main.some(j => same(j, k)) &&
        !(S.dir ? main.some(j => j.arr === k.arr) : main.some(j => j.dep === k.dep)));
      return main.concat(extra);
    };
    const js = both(opt), jt = both(today);
    const key = j => S.dir ? (at(j, "castlebar", 1) ?? j.dep) : j.dep;
    js.sort((p, q) => key(p) - key(q));
    const isNew = j => opt !== today && !jt.some(k => Math.abs(key(k) - key(j)) <= 15);
    const stops = S.dir ? ["westport", "castlebar", "manulla", "manulla", "foxford", "ballina"] : ["ballina", "foxford", "manulla", "manulla", "castlebar", "westport"];
    const label = (p, i) => p === "manulla" ? (i === 2 ? "Manulla Junction, arrive" : "Manulla Junction, leave") : D.places[p];
    const th = "border-b border-fg px-3 py-2 text-right text-[13px] font-semibold text-mute whitespace-nowrap";
    const first = "sticky left-0 bg-bg !pl-0 pr-4 !text-left";
    let h = `<thead><tr><th class="${th} ${first}">Station</th>` + js.map(j => `<th class="${th}">${j.legs.length > 1 ? "Change" : "Direct"}</th>`).join("") + "</tr></thead><tbody>";
    stops.forEach((p, i) => {
      h += `<tr><td class="${first} border-b border-rule py-2 font-semibold whitespace-nowrap">${M.esc(label(p, i))}</td>` + js.map(j => {
        const t = at(j, p, i);
        return `<td class="border-b border-rule px-3 py-2 text-right ${t == null ? "text-rule" : isNew(j) ? "new" : ""}">${t == null ? "|" : M.hhmm(t)}</td>`;
      }).join("") + "</tr>";
    });
    $("tt").innerHTML = h + "</tbody>";
    document.querySelectorAll("#tt-dir button").forEach(x => x.className = "-mb-px min-h-[44px] border-b-2 px-4 font-semibold " + (+x.dataset.d === S.dir ? "border-link text-fg" : "border-transparent text-mute"));
    $("tt-note").textContent = `${js.length} journeys. ${opt.key === "today" ? "Irish Rail's published timetable." : opt.description} Where a column says Change, change trains at Manulla Junction. A column with no Westport time runs only between Ballina and Castlebar.`;
    M.marey($("tt-chart"), D, opt, today);
    history.replaceState(null, "", "?option=" + opt.key);
  }

  M.load().then(d => {
    D = d;
    $("tt-option").innerHTML = d.options.map(o => `<option value="${o.key}">${o.key === "today" ? "Today" : "With Maytró: " + M.esc(o.label)}</option>`).join("");
    $("tt-option").value = d.options.some(o => o.key === S.option) ? S.option : "1a";
    S.option = $("tt-option").value;
    $("tt-option").onchange = e => { S.option = e.target.value; render(); };
    $("tt-dir").onclick = e => { const x = e.target.closest("button"); if (x) { S.dir = +x.dataset.d; render(); } };
    render();
  });
}

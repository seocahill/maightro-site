// Full timetable page: one column per journey, one row per station, for the chosen timetable.
{
  const M = window.Maytro, $ = id => document.getElementById(id);
  const S = { option: new URLSearchParams(location.search).get("option") || "1a", dir: 0 };
  let D;

  function render() {
    const opt = D.options.find(o => o.key === S.option) || D.options.find(o => o.key === "1a");
    const today = D.options.find(o => o.key === "today");
    const [a, b] = S.dir ? ["westport", "ballina"] : ["ballina", "westport"];
    const js = M.journeys(D, opt, a, b), jt = M.journeys(D, today, a, b);
    const isNew = j => opt !== today && !jt.some(k => Math.abs(k.dep - j.dep) <= 15);
    const stops = S.dir ? ["westport", "castlebar", "manulla", "manulla", "foxford", "ballina"] : ["ballina", "foxford", "manulla", "manulla", "castlebar", "westport"];
    const label = (p, i) => p === "manulla" ? (i === 2 ? "Manulla Junction, arrive" : "Manulla Junction, leave") : D.places[p];
    const at = (j, p, i) => {
      for (const l of j.legs) for (const s of l.train.stops) if (s[0] === p) {
        if (p === "manulla") {
          if (i === 2 && l === j.legs[0]) return s[1] ?? s[2];
          if (i === 3 && l === j.legs[j.legs.length - 1]) return s[2] ?? s[1];
          continue;
        }
        return s[2] ?? s[1];
      }
      return null;
    };
    const th = "border-b border-fg px-3 py-2 text-right text-[13px] font-semibold text-mute whitespace-nowrap";
    const first = "sticky left-0 bg-bg !pl-0 pr-4 !text-left";
    let h = `<thead><tr><th class="${th} ${first}">Station</th>` + js.map(j => `<th class="${th}">${j.legs.length > 1 ? "Change" : "Direct"}</th>`).join("") + "</tr></thead><tbody>";
    stops.forEach((p, i) => {
      h += `<tr><td class="${first} border-b border-rule py-2 font-semibold whitespace-nowrap">${M.esc(label(p, i))}</td>` + js.map(j => {
        const t = at(j, p, i);
        return `<td class="border-b border-rule px-3 py-2 text-right ${t == null ? "text-rule" : isNew(j) ? "font-semibold text-accent" : ""}">${t == null ? "|" : M.hhmm(t)}</td>`;
      }).join("") + "</tr>";
    });
    $("tt").innerHTML = h + "</tbody>";
    document.querySelectorAll("#tt-dir button").forEach(x => x.className = "-mb-px min-h-[44px] border-b-2 px-4 font-semibold " + (+x.dataset.d === S.dir ? "border-accent text-fg" : "border-transparent text-mute"));
    $("tt-note").textContent = `${js.length} journeys. ${opt.key === "today" ? "Irish Rail's published timetable." : opt.description} Where a column says Change, change trains at Manulla Junction.`;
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

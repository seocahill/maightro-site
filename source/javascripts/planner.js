// Journey times page: compare today's trains with a Maytró option between two towns.
// Uses window.Maytro from maytro.js.
{
  const M = window.Maytro, $ = id => document.getElementById(id);
  const S = { from: "ballina", to: "castlebar", option: "1a" };
  let D;

  const row = (j, isNew) =>
    `<li class="flex items-baseline justify-between gap-3 border-b border-rule py-2 tabular-nums">` +
    `<b class="whitespace-nowrap ${isNew ? "new" : ""}">${M.hhmm(j.dep)} → ${M.hhmm(j.arr)}</b>` +
    `<span class="text-right text-[15px] text-mute">${isNew ? "New · " : ""}${j.arr - j.dep} min · ${M.esc(M.how(j))}</span></li>`;
  const empty = '<li class="border-b border-rule py-3 text-mute">No trains, or no change shorter than ' + M.MAX_CHANGE + " minutes.</li>";

  function render() {
    const a = S.from, b = S.to;
    if (!D.options.some(o => o.key === S.option)) S.option = "1a";
    const c = M.compare(D, S.option, a, b);
    $("option").value = S.option;
    $("option-desc").textContent = c.opt.description;
    $("title-option").textContent = "Proposed: " + c.opt.label;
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
      ? '<p class="box"><b>Changes to Dublin trains.</b> ' +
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

    const towns = M.TOWNS.map(t => `<option value="${t}">${M.esc(d.places[t])}</option>`).join("");
    ["from", "to"].forEach(k => { $(k).innerHTML = towns; $(k).value = S[k]; $(k).onchange = e => { S[k] = e.target.value; render(); }; });
    $("swap").onclick = () => { [S.from, S.to] = [S.to, S.from]; $("from").value = S.from; $("to").value = S.to; render(); };
    $("option").innerHTML = d.options.filter(o => o.key !== "today").map(o => `<option value="${o.key}">${M.esc(o.label)}</option>`).join("");
    $("option").onchange = e => { S.option = e.target.value; render(); };

    const day = new Date(d.date + "T12:00:00").toLocaleDateString("en-IE", { weekday: "long", day: "numeric", month: "long", year: "numeric" });
    $("data-note").textContent = `Timetables for ${day}, from Irish Rail's published data. The proposed timetables come from an open scheduling model that keeps every Dublin connection Irish Rail guarantees today. They are proposals, not a real service. A change of train counts if the wait is 2 to ${M.MAX_CHANGE} minutes.`;
    render();
  }).catch(() => { $("list-today").innerHTML = '<li class="py-3">Couldn\'t load the timetables.</li>'; });
}

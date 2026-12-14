// How it works: time-distance charts of every train between Ballina and Westport, today and with Option 1a.
// Uses window.Maytro from maytro.js.
{
  const M = window.Maytro, $ = id => document.getElementById(id);

  function marey(svg, D, opt, today) {
    const W = 600, H = 300, L = 70, R = 8, T = 8, B = 26, t0 = 300, t1 = 1380;
    const x = t => L + (t - t0) / (t1 - t0) * (W - L - R), y = km => T + km / 58 * (H - T - B);
    const old = today ? M.corridor(today).filter(t => t.kind === "railcar").map(t => t.pts[0][0]) : [];
    let s = "";
    M.AXIS.forEach(([p, km]) => s += `<line x1="${L}" x2="${W - R}" y1="${y(km)}" y2="${y(km)}" stroke="rgb(var(--rule))"/><text x="${L - 8}" y="${y(km) + 4}" text-anchor="end">${p === "manulla" ? "Manulla" : M.esc(D.places[p])}</text>`);
    for (let h = 6; h <= 22; h += 4) s += `<text x="${x(h * 60)}" y="${H - 6}" text-anchor="middle">${String(h).padStart(2, "0")}:00</text>`;
    M.corridor(opt).forEach(t => {
      const isNew = today && t.kind === "railcar" && !old.some(o => Math.abs(o - t.pts[0][0]) <= 12);
      const c = t.kind === "main" ? "var(--blue)" : isNew ? "var(--accent)" : "var(--green)";
      s += `<polyline fill="none" stroke="rgb(${c})" stroke-width="${isNew ? 2.4 : 1.6}" points="${t.pts.map(([a, k]) => x(a).toFixed(1) + "," + y(k).toFixed(1)).join(" ")}"/>`;
    });
    svg.innerHTML = s;
  }

  M.load().then(D => {
    const today = D.options.find(o => o.key === "today"), base = D.options.find(o => o.key === "1a");
    marey($("marey-today"), D, today);
    marey($("marey-option"), D, base, today);
  });
}

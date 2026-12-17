// How it works: a time-distance chart for every <svg data-marey="option key">. Uses window.Maytro from maytro.js.
{
  const M = window.Maytro;
  M.load().then(D => {
    const today = D.options.find(o => o.key === "today");
    document.querySelectorAll("svg[data-marey]").forEach(svg => {
      const opt = D.options.find(o => o.key === svg.dataset.marey);
      if (opt) M.marey(svg, D, opt, today);
    });
  });
}

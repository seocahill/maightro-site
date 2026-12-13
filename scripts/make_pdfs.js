// Print the report pages to PDF for download. Run after `middleman build`, with the
// build served locally:  python3 -m http.server 8765 -d build &  node scripts/make_pdfs.js
const { chromium } = require("playwright");
const base = process.env.BASE || "http://localhost:8765";
const reports = [
  ["/reports/summary.html", "source/downloads/maytro-summary.pdf"],
  ["/reports/nta-submission.html", "source/downloads/maytro-nta-submission.pdf"],
  ["/reports/appraisal.html", "source/downloads/maytro-screening-appraisal.pdf"],
];
(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  for (const [path, out] of reports) {
    await page.goto(base + path, { waitUntil: "networkidle" });
    await page.evaluate(() => document.fonts.ready);
    await page.pdf({
      path: out, format: "A4", printBackground: true,
      margin: { top: "18mm", bottom: "18mm", left: "16mm", right: "16mm" },
      displayHeaderFooter: true,
      headerTemplate: "<span></span>",
      footerTemplate: '<div style="font-size:8px;width:100%;padding:0 16mm;color:#666;display:flex;justify-content:space-between"><span>Maytró · maytro.info</span><span class="pageNumber"></span></div>',
    });
    console.log("wrote", out);
  }
  await browser.close();
})();

import { readFileSync } from "node:fs";
import { chromium } from "playwright";

const copy = JSON.parse(readFileSync(new URL("../messages/es.json", import.meta.url), "utf8"))
  .propuestaPoliticaAlfabetizacion;

const esc = (value) =>
  String(value).replace(/[&<>"]/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[char]);

const list = (items) => `<ul>${items.map((item) => `<li>${esc(item)}</li>`).join("")}</ul>`;

const stats = copy.stats
  .map(
    (stat) => `<article class="stat">
      <p class="num">${esc(stat.num)}</p>
      <p class="label">${esc(stat.label)}</p>
      <p class="detail">${esc(stat.detail)}</p>
    </article>`,
  )
  .join("");

const column = (col) => `<section class="card">
  <h3>${esc(col.title)}</h3>
  <p class="sub">${esc(col.sub)}</p>
  ${list(col.items)}
  <p class="examples">${esc(col.examplesLabel)}</p>
  ${list(col.examples)}
</section>`;

const rows = copy.tableRows
  .map(
    (row) => `<tr><th>${esc(row.dim)}</th><td>${esc(row.ami)}</td><td>${esc(row.dig)}</td></tr>`,
  )
  .join("");

const ages = copy.ageTabs
  .map((tab) => `<section class="card"><h3>${esc(tab.label)}</h3>${list(tab.items)}</section>`)
  .join("");

const nudos = copy.nudos
  .map((nudo) => `<article class="card"><h3>${esc(nudo.num)}</h3><p>${esc(nudo.text)}</p></article>`)
  .join("");

const scenarios = copy.scenarios2030
  .map((scene) => `<section class="card"><h3>${esc(scene.title)}</h3><p class="sub">${esc(scene.sub)}</p>${list(scene.items)}</section>`)
  .join("");

const vacio = copy.vacioColumns
  .map((col) => `<section class="card"><h3>${esc(col.title)}</h3>${list(col.items)}</section>`)
  .join("");

const ley = copy.leyMarcoBlocks
  .map((block) => `<article class="card"><h3>${esc(block.strong)}</h3><p>${esc(block.body)}</p></article>`)
  .join("");

const phases = copy.phases
  .map((phase) => `<section class="card"><h3>${esc(phase.title)}</h3>${list(phase.items)}</section>`)
  .join("");

const recos = copy.recommendations
  .map((reco) => `<li><strong>${esc(reco.strong)}</strong> ${esc(reco.text)}</li>`)
  .join("");

const ctas = copy.ctaColumns.map((col) => `<li>${esc(col)}</li>`).join("");

const html = `<!doctype html>
<html lang="es">
<head>
  <meta charset="utf-8" />
  <title>${esc(copy.metaTitle)}</title>
  <style>
    @page { size: A4; margin: 16mm 16mm 18mm; }
    * { box-sizing: border-box; }
    body { margin: 0; color: #0a0c12; font-family: "Helvetica Neue", Helvetica, Arial, sans-serif; font-size: 11pt; line-height: 1.45; }
    h1, h2, h3 { font-family: "Helvetica Neue", Helvetica, Arial, sans-serif; line-height: 1.15; letter-spacing: -0.02em; }
    h1 { margin: 0; font-size: 28pt; font-weight: 800; }
    h2 { margin: 0 0 8pt; font-size: 16pt; color: #023661; page-break-after: avoid; }
    h3 { margin: 0 0 4pt; font-size: 12pt; }
    p { margin: 0; }
    ul { margin: 6pt 0 0; padding-left: 16pt; }
    li + li { margin-top: 3pt; }
    .kicker { margin: 0 0 10pt; color: #ff4b0b; font-size: 9pt; font-weight: 700; letter-spacing: 0.14em; text-transform: uppercase; }
    .lead { margin-top: 12pt; max-width: 42em; }
    .rule { height: 3px; width: 42pt; margin: 14pt 0; background: #ff4b0b; }
    section.block { margin-top: 18pt; break-inside: avoid; }
    .grid, .stats, .cards { display: grid; gap: 10pt; }
    .stats { grid-template-columns: 1fr 1fr; margin-top: 16pt; }
    .cards { grid-template-columns: 1fr 1fr; }
    .stat, .card { border: 1px solid #e4ddd2; padding: 10pt 12pt; break-inside: avoid; background: #fff; }
    .num { font-size: 20pt; font-weight: 800; line-height: 1.15; }
    .label { margin-top: 4pt; font-size: 8.5pt; font-weight: 700; letter-spacing: 0.06em; text-transform: uppercase; }
    .detail, .sub, .examples { margin-top: 3pt; color: #3f3834; }
    .examples { font-size: 8.5pt; font-weight: 700; letter-spacing: 0.06em; text-transform: uppercase; color: #023661; }
    table { width: 100%; border-collapse: collapse; margin-top: 8pt; font-size: 10pt; }
    th, td { border: 1px solid #d9d1c6; padding: 6pt 8pt; vertical-align: top; text-align: left; }
    thead th { background: #023661; color: #faf8f5; }
    tbody th { width: 22%; background: #faf8f5; }
    blockquote { margin: 8pt 0 12pt; padding: 8pt 12pt; border-left: 3px solid #ff4b0b; background: #faf8f5; }
    .closing { margin-top: 8pt; }
    .foot { margin-top: 18pt; color: #3f3834; font-size: 9pt; }
  </style>
</head>
<body>
  <p class="kicker">${esc(copy.heroEyebrow)}</p>
  <h1>${esc(copy.heroTitle)}</h1>
  <div class="rule"></div>
  <p class="lead">${esc(copy.heroSub)}</p>
  <div class="stats">${stats}</div>

  <section class="block">
    <h2>${esc(copy.amiVsDigitalTitle)}</h2>
    <p>${esc(copy.amiVsDigitalSubtitle)}</p>
    <div class="cards" style="margin-top:10pt">${column(copy.amiColumn)}${column(copy.digitalColumn)}</div>
    <table>
      <thead><tr><th>${esc(copy.tableHeaders.dimension)}</th><th>${esc(copy.tableHeaders.ami)}</th><th>${esc(copy.tableHeaders.digital)}</th></tr></thead>
      <tbody>${rows}</tbody>
    </table>
  </section>

  <section class="block">
    <h2>${esc(copy.ageGroupsTitle)}</h2>
    <div class="cards">${ages}</div>
  </section>

  <section class="block">
    <h2>${esc(copy.nudosTitle)}</h2>
    <div class="cards">${nudos}</div>
  </section>

  <section class="block">
    <h2>${esc(copy.scenarios2030Title)}</h2>
    <div class="cards">${scenarios}</div>
  </section>

  <section class="block">
    <h2>${esc(copy.vacioTitle)}</h2>
    <div class="cards">${vacio}</div>
  </section>

  <section class="block">
    <h2>${esc(copy.leyMarcoTitle)}</h2>
    <blockquote>${esc(copy.leyMarcoQuote)}</blockquote>
    <div class="cards">${ley}</div>
  </section>

  <section class="block">
    <h2>${esc(copy.roadmapTitle)}</h2>
    <div class="cards">${phases}</div>
  </section>

  <section class="block">
    <h2>${esc(copy.recommendationsTitle)}</h2>
    <ol>${recos}</ol>
  </section>

  <section class="block">
    <h2>${esc(copy.ctaTitle)}</h2>
    <ul>${ctas}</ul>
    <p class="closing">${esc(copy.ctaClosing)}</p>
  </section>

  <section class="block">
    <h2>${esc(copy.aboutTitle)}</h2>
    <p>${esc(copy.aboutBody)}</p>
    <h3 style="margin-top:10pt">${esc(copy.collaborateTitle)}</h3>
    ${list(copy.collaborateItems)}
    <p class="foot">Precisar · Agenda AMI-Chile · precisar.net/educacion-mediatica/propuesta-politica-alfabetizacion</p>
  </section>
</body>
</html>`;

const browser = await chromium.launch({ channel: "chrome" });
const page = await browser.newPage();
await page.setContent(html, { waitUntil: "load" });
await page.pdf({
  path: new URL("../public/propuesta-politica-alfabetizacion-mediatica-digital-precisar.pdf", import.meta.url).pathname,
  format: "A4",
  printBackground: true,
  preferCSSPageSize: true,
});
await browser.close();
console.log("PDF listo");

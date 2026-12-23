// Turns the client-only build into pages that also work before JavaScript runs:
// static directory text, redirects for removed pages and a neutral 404 page.
const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');
const Papa = require('papaparse');
const root = path.join(__dirname, '..');
const build = path.join(root, 'build');
for (const asset of ['data.csv', 'CNAME']) fs.copyFileSync(path.join(root, 'public', asset), path.join(build, asset));

const template = fs.readFileSync(path.join(build, 'index.html'), 'utf8');
const mount = '<div id="root"></div>';
assert.equal(template.split(mount).length, 2, 'Mount point missing in build/index.html');
const csv = fs.readFileSync(path.join(root, 'public/data.csv'), 'utf8');
assert(!/<\/?script|<!--/i.test(csv), 'data.csv cannot be embedded safely');

const escape = value => String(value).replace(/[&<>"]/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[char]));
const known = value => value && value !== 'unknown' ? value : '';
// Same rule as AgencyModal: only a reviewed "url" field counts as the agency's website.
const hasVerifiedWebsite = row => row.checked_at && row.source_urls && row.verified_fields.split(',').map(field => field.trim()).includes('url');
const agencies = Papa.parse(csv, { header: true, skipEmptyLines: 'greedy' }).data.sort((a, b) => a.agency.localeCompare(b.agency, 'de', { numeric: true }));
const rows = agencies.map(row => {
  const name = escape(row.agency);
  const title = hasVerifiedWebsite(row) ? `<a href="${escape(row.url)}" rel="noopener noreferrer">${name}</a>` : name;
  const facts = [known(row.location) || known(row.country), row.focus, row.platforms].filter(Boolean).map(escape).join(' · ');
  return `<li class="static-row"><h3>${title}</h3>${facts ? `<p>${facts}</p>` : ''}${row.description ? `<p>${escape(row.description)}</p>` : ''}</li>`;
}).join('');
const page = `<div class="app-shell"><header class="site-header"><div class="nav-inner"><a class="brand" href="/"><span class="brand-mark" aria-hidden="true">a<span>.</span></span><span>agency<span class="brand-sub">DIRECTORY BY XBOXDEV</span></span></a></div></header>`
  + `<main class="directory-shell"><header class="directory-heading"><div><p class="eyebrow">DACH AGENCY DIRECTORY <span>/ 01</span></p><h1>Creator. Agenturen. Verbindungen.</h1><p class="intro">Agenturen und Netzwerke im DACH-Umfeld – nach Schwerpunkt und Plattform entdecken.</p></div></header>`
  + `<p class="intro">Geprüfte Angaben sind mit Quelle und Datum dokumentiert. Reichweiten, Konditionen und Creator-Zuordnungen ohne belastbare Quelle werden nicht als Fakten angezeigt.</p>`
  + `<h2 class="static-heading">${agencies.length} Einträge</h2><ul class="static-list">${rows}</ul></main>`
  + `<footer class="site-footer"><div><span class="footer-name">DACH AGENCY DIRECTORY</span><p><a href="https://xboxdev.com">XboxDev</a> &amp; <a href="https://huskynarr.de">Huskynarr</a></p></div><nav class="footer-links" aria-label="Rechtliches"><a href="https://xboxdev.com/impressum/">Impressum</a><a href="https://xboxdev.com/datenschutzerklaerung/">Datenschutz</a><a href="https://github.com/XboxDevCom/agencies">GitHub ↗</a></nav></footer></div>`;
// Function replacements keep "$" in the data literal.
fs.writeFileSync(path.join(build, 'index.html'), template.replace(mount, () => `<div id="root">${page}</div><script type="text/csv" id="directory-data">${csv}</script>`));

// GitHub Pages cannot send HTTP redirects, so removed pages forward with a meta refresh.
for (const route of ['investor-tips', 'dividend-calculator']) {
  fs.mkdirSync(path.join(build, route), { recursive: true });
  fs.writeFileSync(path.join(build, route, 'index.html'), '<!doctype html><html lang="de"><head><meta charset="utf-8"><title>DACH Agency Directory · XboxDev</title><meta name="viewport" content="width=device-width, initial-scale=1"><meta http-equiv="refresh" content="0; url=/"><link rel="canonical" href="https://agencies.xboxdev.com/"></head><body><p>Diese Seite gibt es nicht mehr. <a href="/">Zum Agenturverzeichnis</a></p></body></html>\n');
}

const notFound = template.replace(/<link\b[^>]*rel="canonical"[^>]*>/, '').replace('content="index, follow"', 'content="noindex"');
assert(!notFound.includes('rel="canonical"') && notFound.includes('content="noindex"'), '404 page would be indexable');
fs.writeFileSync(path.join(build, '404.html'), notFound);
console.log(`${agencies.length} agencies in static HTML; domain, redirects and 404 page ready.`);

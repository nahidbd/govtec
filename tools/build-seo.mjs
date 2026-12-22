// Builds plain HTML copies of GovTec content so that search engines and social networks can read them.
// The site itself is a single page that draws everything with JavaScript under "#..." addresses, which search
// engines treat as one page and link previews (LinkedIn, Facebook, WhatsApp, X) cannot read.
// This script writes, from data.js, analysis.js, focus.js, events.js, images.js and i18n.js:
//   news/<id>/index.html, analysis/<id>/index.html, countries/<id>/index.html, focus/<month>/index.html,
//   events/<id>/index.html, funding/<id>/index.html, topics/<theme>/index.html, sectors/<sector>/index.html,
//   hub pages (news/, analysis/, countries/, focus/, events/, funding/, topics/, policy-tracker/, glossary/),
//   sitemap.xml (with images), news-sitemap.xml (Google News), feed.xml (RSS), indexnow-urls.txt
//   regions/<region>/, a page for every UN member state in countries/, translated pages in fr/, es/ and ar/ (from i18n.js),
//   llms.txt, and the <noscript> list of latest headlines in index.html.
// Run: node tools/build-seo.mjs   (the "Build static pages" GitHub Actions job runs it after every content change)
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const SITE = 'https://govtec.org';
const NAME = 'GovTec';
const FULL = 'GovTec, the Governance & Technology Centre';

import crypto from 'node:crypto';
// Content fingerprints for cache busting: every asset URL gets ?v=<hash of the file>, so browsers fetch a file again as soon as it changes.
const ASSETS = ['data.js', 'images.js', 'analysis.js', 'events.js', 'focus.js', 'app.js', 'lang.js', 'update-check.js', 'theme.css', 'pages.css'];
const H = Object.fromEntries(ASSETS.filter(f => fs.existsSync(path.join(ROOT, f))).map(f => [f, crypto.createHash('sha256').update(fs.readFileSync(path.join(ROOT, f))).digest('hex').slice(0, 10)]));
const SITE_VERSION = crypto.createHash('sha256').update(JSON.stringify(H)).digest('hex').slice(0, 12);
const stamp = html => html.replace(/((?:src|href)=")(\/?)([a-z0-9-]+\.(?:js|css))(?:\?v=[^"]*)?"/g, (m, a, slash, f) => H[f] ? `${a}${slash}${f}?v=${H[f]}"` : m);

const window = {};
const ctx = vm.createContext({ window, console });
for (const f of ['data.js', 'images.js', 'analysis.js', 'focus.js', 'events.js', 'i18n.js'])
  if (fs.existsSync(path.join(ROOT, f))) vm.runInContext(fs.readFileSync(path.join(ROOT, f), 'utf8'), ctx, { filename: f });
const D = window.DV, IMG = window.DV_IMAGES || {}, AN = window.DV_ANALYSES || [], FOCUS = window.DV_FOCUS || { MONTHS: [] };
const T = Object.fromEntries(D.THEMES.map(t => [t.id, t.label]));
const I18N = window.DV_I18N || { LANGS: [], UI: {}, NEWS: {}, ANALYSES: {} };
const LANGS = (I18N.LANGS || []).filter(l => I18N.UI[l]);
const LANGNAME = { en: 'English', ...Object.fromEntries(LANGS.map(l => [l, I18N.UI[l].name])) };
const OGLOCALE = { en: 'en_GB', ...Object.fromEntries(LANGS.map(l => [l, I18N.UI[l].locale || l])) };
const REGIONS = ['Africa', 'Americas', 'Asia-Pacific', 'Europe', 'Middle East', 'Global'];
const C = Object.fromEntries(D.COUNTRIES.map(c => [c.id, c]));

const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const MON = { Jan: 0, Feb: 1, Mar: 2, Apr: 3, May: 4, Jun: 5, Jul: 6, Aug: 7, Sep: 8, Oct: 9, Nov: 10, Dec: 11 };
// "16–17 Nov 2026" -> 2026-11-17 ; "Mar 2026" -> 2026-03-01
function isoDate(s) {
  const all = [...String(s).matchAll(/(\d{1,2})\s+([A-Z][a-z]{2})[a-z]*\s+(\d{4})/g)];
  if (all.length) { const m = all[all.length - 1]; return ymd(+m[3], MON[m[2]], +m[1]); }
  const r = String(s).match(/(\d{1,2})[–-]\d{1,2}\s+([A-Z][a-z]{2})[a-z]*\s+(\d{4})/);
  if (r) return ymd(+r[3], MON[r[2]], +r[1]);
  const m2 = String(s).match(/([A-Z][a-z]{2})[a-z]*\s+(\d{4})/);
  if (m2 && MON[m2[1]] !== undefined) return ymd(+m2[2], MON[m2[1]], 1);
  return null;
}
function ymd(y, m, d) { return `${y}-${String(m + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`; }
const clip = (s, n) => { s = String(s).replace(/\s+/g, ' ').trim(); return s.length <= n ? s : s.slice(0, s.lastIndexOf(' ', n - 1)) + '…'; };
const strip = s => String(s ?? '').replace(/\[(\d+)\]/g, '');
const imgOf = id => { const v = IMG[id]; return v && v.status === 'done' && v.src ? v : null; };
const abs = p => SITE + '/' + p.replace(/^\//, '');
const slug = s => String(s).toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const inSec = (n, x) => n.sector === x || (n.sectors2 || []).includes(x);
const BUILD_NOW = Date.now();

function cite(s, prefix) {
  return esc(s).replace(/\[(\d+)\]/g, (m, n) => `<sup><a href="#${prefix}${n}">${n}</a></sup>`);
}

function page({ url, title, desc, image, type = 'article', jsonld = [], crumbs = [], body, app, published, modified, noindex, lang = 'en', alts, seoTitle, altsInHead = true }) {
  const canon = SITE + url;
  const U = lang === 'en' ? null : I18N.UI[lang];
  const home = lang === 'en' ? '/' : `/${lang}/`;
  // hreflang: this page and its translations; x-default is the English page
  const altMap = alts && Object.keys(alts).length > 1 ? alts : { [lang]: url };
  const headMap = altsInHead ? altMap : { [lang]: url };
  const hreflang = Object.entries(headMap).map(([l, u]) => `<link rel="alternate" hreflang="${l}" href="${SITE}${u}">`).join('\n') + `\n<link rel="alternate" hreflang="x-default" href="${SITE}${headMap.en || url}">`;
  const langBar = `<p class="sp-langs" aria-label="Language">${['en', ...LANGS].map(l => { const u = altMap[l] || (l === 'en' ? '/' : `/${l}/`); return l === lang ? `<b lang="${l}">${esc(LANGNAME[l])}</b>` : `<a href="${u}" hreflang="${l}" lang="${l}">${esc(LANGNAME[l])}</a>`; }).join(' · ')}</p>`;
  const img = image || abs('img/og-govtec.jpg');
  const ld = [{
    '@context': 'https://schema.org', '@type': 'BreadcrumbList',
    itemListElement: [[lang === 'en' ? 'Home' : 'GovTec', home], ...crumbs].map(([n, u], i) => ({ '@type': 'ListItem', position: i + 1, name: n, item: SITE + u }))
  }, ...jsonld];
  // share links carry utm tags so Google Analytics shows which platform each visit came from (canonical URL stays clean)
  const share = encodeURIComponent(canon), st = encodeURIComponent(title), su = p => encodeURIComponent(`${canon}?utm_source=${p}&utm_medium=share`);
  return `<!doctype html>
<html lang="${lang}"${U && U.dir ? ` dir="${U.dir}"` : ''}>
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<!-- Google Tag Manager -->
<script async src="https://www.googletagmanager.com/gtm.js?id=GTM-MSJLXW5D"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
</script>
<!-- End Google Tag Manager -->
<title>${esc(seoTitle || title)} | ${NAME}</title>
<meta name="description" content="${esc(clip(desc, 160))}">
<link rel="canonical" href="${canon}">
${hreflang}
<meta name="robots" content="${noindex ? 'noindex, follow' : 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1'}">
<meta name="author" content="${esc(FULL)}">
<meta property="og:locale" content="${OGLOCALE[lang] || 'en_GB'}">${Object.keys(altMap).filter(l => l !== lang).map(l => `\n<meta property="og:locale:alternate" content="${OGLOCALE[l]}">`).join('')}
<meta property="og:site_name" content="${esc(FULL)}">
<meta property="og:type" content="${type}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(clip(desc, 300))}">
<meta property="og:url" content="${canon}">
<meta property="og:image" content="${esc(img)}">
<meta property="og:image:alt" content="${esc(clip(title, 200))}">
${published ? `<meta property="article:published_time" content="${published}">\n` : ''}${modified ? `<meta property="article:modified_time" content="${modified}">\n` : ''}<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(title)}">
<meta name="twitter:description" content="${esc(clip(desc, 200))}">
<meta name="twitter:image" content="${esc(img)}">
<link rel="icon" type="image/png" href="/img/favicon-64.png">
<link rel="apple-touch-icon" href="/img/apple-touch-icon.png">
<link rel="alternate" type="application/rss+xml" title="${NAME} news and analysis" href="/feed.xml">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Caladea:wght@400;700&family=Montserrat:wght@600;700;800&display=swap">
<link rel="stylesheet" href="/theme.css?v=${H['theme.css']}">
<link rel="stylesheet" href="/pages.css?v=${H['pages.css']}">
<script type="application/ld+json">${JSON.stringify(ld.length === 1 ? ld[0] : ld).replace(/</g, '\\u003c')}</script>
</head>
<body class="sp">
<header class="sp-mast"><div class="sp-wrap">
<a class="sp-brand" href="${home}"><img src="/img/emblem.webp" width="44" height="44" alt=""><span><b>Gov<i>Tec</i></b><small>${U ? esc(U.tagline) : 'Governance &amp; Technology Centre'}</small></span></a>
${U ? `<nav aria-label="Main"><a href="/${lang}/">${esc(U.news)}</a>${REGIONS.map(r => `<a href="/${lang}/regions/${slug(r)}/">${esc(U.R[r])}</a>`).join('')}</nav>` : `<nav aria-label="Main"><a href="/news/">News</a><a href="/analysis/">Analysis</a><a href="/regions/">Regions</a><a href="/countries/">Countries</a><a href="/focus/">Monthly Focus</a><a href="/policy-tracker/">Policy Tracker</a><a href="/events/">Events</a><a href="/funding/">Grants &amp; jobs</a></nav>`}
</div></header>
<main class="sp-wrap sp-main">
${langBar}
<p class="sp-crumb"><a href="${home}">${U ? 'GovTec' : 'Home'}</a>${crumbs.map(([n, u], i) => i === crumbs.length - 1 ? ` / <span>${esc(n)}</span>` : ` / <a href="${u}">${esc(n)}</a>`).join('')}</p>
${body}
${app ? `<p class="sp-app"><a class="sp-btn" href="${app}">Open in the interactive ${NAME} site</a></p>` : ''}
<p class="sp-share"><b>Share:</b> <a href="https://www.linkedin.com/sharing/share-offsite/?url=${su('linkedin')}" rel="noopener" target="_blank">LinkedIn</a> · <a href="https://x.com/intent/post?url=${su('x')}&amp;text=${st}" rel="noopener" target="_blank">X</a> · <a href="https://www.facebook.com/sharer/sharer.php?u=${su('facebook')}" rel="noopener" target="_blank">Facebook</a> · <a href="https://wa.me/?text=${st}%20${su('whatsapp')}" rel="noopener" target="_blank">WhatsApp</a> · <a href="mailto:?subject=${st}&amp;body=${su('email')}">Email</a></p>
</main>
<footer class="sp-foot"><div class="sp-wrap">
${U ? `<p>${esc(U.about)} ${esc(U.free)}</p><p>${REGIONS.map(r => `<a href="/${lang}/regions/${slug(r)}/">${esc(U.R[r])}</a>`).join(' · ')}</p>` : `<p><b>${esc(FULL)}</b>: global intelligence on e-governance, digital public infrastructure, AI and cybersecurity, linked to its sources. A knowledge venture of <a href="https://synapseconsulting.services" rel="noopener">Synapse Consulting</a>. In beta: everything is free.</p>`}
<p><b>Regions:</b> ${REGIONS.map(r => `<a href="/regions/${slug(r)}/">${esc(r)}</a>`).join(' · ')}</p>
<p><b>Topics:</b> ${D.THEMES.map(t => `<a href="/topics/${t.id}/">${esc(t.label)}</a>`).join(' · ')}</p>
<p><b>Sectors:</b> ${D.SECTORS.map(x => `<a href="/sectors/${slug(x)}/">${esc(x)}</a>`).join(' · ')}</p>
<p><a href="/news/">All news</a> · <a href="/analysis/">All analysis</a> · <a href="/countries/">Country profiles</a> · <a href="/events/">Events</a> · <a href="/funding/">Grants, fellowships and jobs</a> · <a href="/policy-tracker/">Policy &amp; Law Tracker</a> · <a href="/glossary/">Glossary</a> · <a href="/feed.xml">RSS feed</a> · <a href="/#about">Methodology</a> · <a href="/#contact">Contact</a></p>
</div></footer>
</body>
</html>
`;
}

const ORG = { '@type': 'Organization', '@id': SITE + '/#org', name: FULL, alternateName: NAME, url: SITE + '/', logo: { '@type': 'ImageObject', url: abs('img/emblem-512.png'), width: 512, height: 512 } };
const FREE = { isAccessibleForFree: true, inLanguage: 'en' };
const out = new Map(); // relative path -> content
const sitemap = []; // [url, lastmod]
const write = (rel, html) => out.set(rel, html);

/* ---------- news ---------- */
const order = D.NEWSORDER.filter(id => D.NEWS.some(n => n.id === id));
const newsById = Object.fromEntries(D.NEWS.map(n => [n.id, n]));
const newsList = [...order, ...D.NEWS.map(n => n.id).filter(id => !order.includes(id))].map(id => newsById[id]);
function newsCard(n) {
  return `<li><a href="/news/${n.id}/">${esc(n.title)}</a><br><small>${esc(n.date)} · ${esc(T[n.theme] || '')}${n.country && C[n.country] ? ' · ' + esc(C[n.country].name) : ''} · ${esc(n.sector)}</small></li>`;
}
for (const n of newsList) {
  const im = imgOf(n.id);
  const d = isoDate(n.date);
  const country = n.country && C[n.country] ? C[n.country] : null;
  const related = newsList.filter(x => x.id !== n.id && ((country && x.country === n.country) || x.theme === n.theme)).slice(0, 5);
  const body = `<article class="sp-article">
<p class="sp-kicker">${esc(T[n.theme] || '')} · ${esc(n.sector)}${country ? ' · ' + esc(country.name) : ''} · ${esc(n.type)}</p>
<h1>${esc(n.title)}</h1>
<p class="sp-meta"><time datetime="${d || ''}">${esc(n.date)}</time> · ${n.sources} source${n.sources === 1 ? '' : 's'} · ${esc(n.trust)} sourcing</p>
${im ? `<figure><img src="/${esc(im.src)}" width="${im.w}" height="${im.h}" alt="${esc(im.alt)}"><figcaption>${im.kind === 'ai' ? 'AI-generated illustration' : `Photo: ${esc(im.credit || '')}, <a href="${esc(im.licenseUrl || '#')}" rel="noopener">${esc(im.license || '')}</a>, via <a href="${esc(im.sourceUrl || '#')}" rel="noopener">Wikimedia Commons</a>`}</figcaption></figure>` : ''}
<p class="sp-lead">${esc(n.summary)}</p>
<h2>Why it matters</h2>
<p>${esc(n.why)}</p>
<h2>Sources</h2>
<ol class="sp-sources">${n.links.map(l => `<li><a href="${esc(l[2])}" rel="noopener">${esc(l[0])}</a>, ${esc(l[1])}</li>`).join('')}</ol>
${country && D.PROFILES[n.country] ? `<p>See also: <a href="/countries/${n.country}/">${esc(country.name)}: digital government profile</a></p>` : ''}
${related.length ? `<h2>Related</h2><ul class="sp-list">${related.map(newsCard).join('')}</ul>` : ''}
<p class="sp-note">More on <a href="/topics/${n.theme}/">${esc(T[n.theme] || '')}</a> · <a href="/sectors/${slug(n.sector)}/">${esc(n.sector)}</a>${(n.sectors2 || []).map(x => ` · <a href="/sectors/${slug(x)}/">${esc(x)}</a>`).join('')}${country ? ` · <a href="/countries/${n.country}/">${esc(country.name)}</a>` : ''}</p>
</article>`;
  const tr = I18N.NEWS[n.id] || {};
  const nAlts = { en: `/news/${n.id}/`, ...Object.fromEntries(LANGS.filter(l => tr[l]).map(l => [l, `/${l}/news/${n.id}/`])) };
  write(`news/${n.id}/index.html`, page({
    url: `/news/${n.id}/`, title: n.title, seoTitle: n.seoTitle, desc: n.seoDesc || n.summary, image: im ? abs(im.src) : null, alts: nAlts, altsInHead: false,
    crumbs: [['News', '/news/'], [n.title, `/news/${n.id}/`]], app: `/#story-${n.id}`, published: d, modified: d,
    jsonld: [{
      '@context': 'https://schema.org', '@type': 'NewsArticle', headline: clip(n.title, 110), description: clip(n.seoDesc || n.summary, 300),
      ...(n.region && n.region !== 'Global' ? { spatialCoverage: { '@type': 'Place', name: n.region } } : {}),
      datePublished: d, dateModified: d, image: im ? [abs(im.src)] : [abs('img/og-govtec.jpg')],
      articleSection: T[n.theme], keywords: [T[n.theme], n.sector, ...(n.sectors2 || []), country && country.name].filter(Boolean).join(', '),
      author: ORG, publisher: ORG, mainEntityOfPage: SITE + `/news/${n.id}/`,
      isBasedOn: n.links.map(l => l[2]), ...FREE, ...(country ? { contentLocation: { '@type': 'Country', name: country.name } } : {})
    }],
    body
  }));
  sitemap.push([`/news/${n.id}/`, d, im ? [{ loc: abs(im.src), title: im.alt }] : []]);
}
write('news/index.html', page({
  url: '/news/', title: 'News on e-governance, DPI, AI and cybersecurity', type: 'website',
  desc: `All ${newsList.length} GovTec news items on e-governance, digital public infrastructure, AI, cybersecurity and digitalisation, newest first, each linked to its sources.`,
  crumbs: [['News', '/news/']], app: '/#news',
  body: `<h1>News</h1><p class="sp-lead">Every GovTec news item, newest first. Each one is written from its original sources and links to them.</p><ul class="sp-list">${newsList.map(newsCard).join('')}</ul>`
}));
sitemap.push(['/news/', isoDate(D.UPDATED)]);

/* Email sign-up box for plain pages: posts to functions/api/subscribe.js (works without JavaScript). */
const subBox = src => `<form class="sp-sub" action="/api/subscribe" method="post"><h2>Get new grants, jobs and events by email</h2><p>A free weekly email of new opportunities and events in digital government, DPI and AI. We use your email only for this; every email has a one-click unsubscribe.</p><p class="sp-sub-row"><label class="sp-sr" for="sub-${src}">Email address</label><input id="sub-${src}" type="email" name="email" required autocomplete="email" placeholder="you@organisation.org"><input type="hidden" name="source" value="page:${src}"><input type="hidden" name="brevo" value=""><span class="sp-hp" aria-hidden="true"><input type="text" name="website" tabindex="-1" autocomplete="off"></span><button class="sp-btn" type="submit">Subscribe free</button></p></form><script src="/sub.js" defer></script>`;

/* ---------- analysis ---------- */
for (const a of AN) {
  const d = isoDate(a.date), u = a.updated ? isoDate(a.updated) : d;
  const P = `s`;
  const sec = (h, inner) => inner ? `<h2>${esc(h)}</h2>${inner}` : '';
  const body = `<article class="sp-article">
<p class="sp-kicker">${esc(a.kicker || '')}</p>
<h1>${esc(a.title)}</h1>
<p class="sp-meta">Published <time datetime="${d}">${esc(a.date)}</time>${a.updated ? ` · Updated <time datetime="${u}">${esc(a.updated)}</time>` : ''}${a.readMins ? ` · ${a.readMins} min read` : ''} · ${a.sources.length} sources</p>
<p class="sp-lead">${cite(a.standfirst, P)}</p>
${(a.keynums || []).length ? `<h2>Key facts</h2><ul class="sp-keynums">${a.keynums.map(k => `<li><b>${esc(k.v)}</b> ${cite(k.l, P)}${k.c ? `<sup><a href="#${P}${k.c}">${k.c}</a></sup>` : ''}</li>`).join('')}</ul>` : ''}
${(a.body || []).map(b => `<h2>${esc(b.h)}</h2>${(b.p || []).map(p => `<p>${cite(p, P)}</p>`).join('')}`).join('\n')}
${a.policy && a.policy.rows ? sec(a.policy.title || 'Policy and law', `<div class="sp-table"><table><thead><tr><th>Instrument</th><th>Year</th><th>What it does</th><th>Status</th></tr></thead><tbody>${a.policy.rows.map(r => `<tr>${r.map(c => `<td>${cite(c, P)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`) : ''}
${a.economics ? sec(a.economics.title || 'Money and value', (a.economics.p || []).map(p => `<p>${cite(p, P)}</p>`).join('')) : ''}
${(a.voices || []).length ? sec('Voices', `<ul>${a.voices.map(v => `<li><b>${esc(v.who)}</b> (${esc(v.group)}, ${esc(v.stance)}): ${cite(v.view, P)}${v.c ? `<sup><a href="#${P}${v.c}">${v.c}</a></sup>` : ''}</li>`).join('')}</ul>`) : ''}
${(a.watch || []).length ? sec('What to watch', `<ul>${a.watch.map(w => `<li>${cite(typeof w === 'string' ? w : (w.t || w.text || JSON.stringify(w)), P)}</li>`).join('')}</ul>`) : ''}
<p class="sp-note">Charts, the infographic, the timeline, the implementation tracker and the impact assessment are in the <a href="/#analysis-${a.id}">interactive version</a>.</p>
<h2>Sources</h2>
<ol class="sp-sources">${a.sources.map((s, i) => `<li id="${P}${i + 1}"><a href="${esc(s[2])}" rel="noopener">${esc(s[0])}</a>, ${esc(s[1])}</li>`).join('')}</ol>
</article>`;
  const country = a.country && C[a.country];
  const aim = (a.related || []).map(imgOf).find(Boolean);
  write(`analysis/${a.id}/index.html`, page({
    url: `/analysis/${a.id}/`, title: a.title, desc: strip(a.standfirst), image: aim ? abs(aim.src) : null, published: d, modified: u,
    crumbs: [['Analysis', '/analysis/'], [a.title, `/analysis/${a.id}/`]], app: `/#analysis-${a.id}`,
    jsonld: [{
      '@context': 'https://schema.org', '@type': 'AnalysisNewsArticle', headline: clip(a.title, 110), description: clip(strip(a.standfirst), 300),
      datePublished: d, dateModified: u, image: [aim ? abs(aim.src) : abs('img/og-govtec.jpg')], articleSection: T[a.theme], author: ORG, publisher: ORG,
      mainEntityOfPage: SITE + `/analysis/${a.id}/`, citation: a.sources.map(s => s[2]), ...FREE, wordCount: (a.body || []).flatMap(b => b.p || []).join(' ').split(/\s+/).length,
      ...(country ? { contentLocation: { '@type': 'Country', name: country.name } } : {})
    }],
    body
  }));
  sitemap.push([`/analysis/${a.id}/`, u, aim ? [{ loc: abs(aim.src), title: aim.alt }] : []]);
}
write('analysis/index.html', page({
  url: '/analysis/', title: 'In-depth analysis on digital government and DPI', type: 'website',
  desc: 'GovTec in-depth analysis: policy, implementation, money, impact and voices on digital government, digital public infrastructure, payments, health and cybersecurity, with numbered sources.',
  crumbs: [['Analysis', '/analysis/']], app: '/#reports',
  body: `<h1>Analysis</h1><p class="sp-lead">Deep, source-numbered analysis of the most significant developments, published every Saturday.</p><ul class="sp-list">${AN.map(a => `<li><a href="/analysis/${a.id}/">${esc(a.title)}</a><br><small>${esc(a.date)} · ${esc(a.kicker || '')}</small><br>${esc(clip(strip(a.standfirst), 260))}</li>`).join('')}</ul>`
}));
sitemap.push(['/analysis/', AN[0] ? isoDate(AN[0].updated || AN[0].date) : null]);

/* ---------- country profiles ---------- */
const STATUS = { op: 'Operational', part: 'Partial', law: 'Law or policy', ver: 'To verify' };
const profIds = Object.keys(D.PROFILES).filter(id => C[id]).sort((a, b) => C[a].name.localeCompare(C[b].name));
for (const id of profIds) {
  const p = D.PROFILES[id], c = C[id];
  const news = newsList.filter(n => n.country === id).slice(0, 12);
  const title = `${c.name}: digital government, digital ID, payments and data protection`;
  const desc = `${c.name} digital public infrastructure profile: ${p.rows.map(r => r[0]).join(', ')}. Lead agency: ${p.agency}. UN EGDI: ${p.egdi}.`;
  // Quotable summary and quick answers, built only from the reviewed profile rows
  const byStatus = k => p.rows.filter(r => r[2] === k).map(r => r[0]);
  const glance = [['Operational', byStatus('op')], ['Partly in place', byStatus('part')], ['Law or policy only', byStatus('law')], ['Still to verify', byStatus('ver')]].filter(x => x[1].length);
  const firstSentence = t => { const m = String(t).match(/^.+?[.!?](?=\s+[A-Z(]|$)/); return (m ? m[0] : String(t)).trim(); };
  const rowFor = re => p.rows.find(r => re.test(r[0]));
  const qa = [
    [`What is ${c.name}’s UN E-Government Development Index ranking?`, `UN EGDI: ${p.egdi}.`],
    [`Who leads digital government in ${c.name}?`, p.agency],
    ...[[/^digital id/i, 'Does {c} have a national digital ID?'], [/^digital payments|^mobile money/i, 'Does {c} have digital or instant payments?'], [/^data protection/i, 'Does {c} have a data protection law?'], [/^cybersecurity/i, 'How does {c} handle cybersecurity?'], [/^ai governance/i, 'Does {c} have an AI policy or law?'], [/^data exchange/i, 'Does {c} have a government data exchange?']]
      .map(([re, q]) => { const r = rowFor(re); return r ? [q.replace('{c}', c.name), `${STATUS[r[2]] || r[2]}. ${firstSentence(r[1])}`] : null; }).filter(Boolean)
  ];
  const body = `<article class="sp-article">
<p class="sp-kicker">Country profile · <a href="/regions/${slug(c.region)}/">${esc(c.region)}</a></p>
<h1>${esc(c.name)}: digital government profile</h1>
<p class="sp-meta">Last reviewed <time datetime="${esc(p.reviewed)}">${esc(p.reviewed)}</time> · UN E-Government Development Index: ${esc(p.egdi)}</p>
<h2>Key facts</h2>
<ul class="sp-keynums">${glance.map(([k, list]) => `<li><b>${esc(k)}:</b> ${esc(list.join(', '))}</li>`).join('')}<li><b>UN EGDI:</b> ${esc(p.egdi)}</li><li><b>Last reviewed:</b> ${esc(p.reviewed)}</li></ul>
<dl class="sp-dl"><dt>Lead agency</dt><dd>${esc(p.agency)}</dd><dt>Strategy</dt><dd>${esc(p.strategy)}</dd></dl>
<h2>Building blocks</h2>
<div class="sp-table"><table><thead><tr><th>Area</th><th>What exists</th><th>Status</th></tr></thead><tbody>${p.rows.map(r => `<tr><th scope="row">${esc(r[0])}</th><td>${esc(r[1])}</td><td>${esc(STATUS[r[2]] || r[2])}</td></tr>`).join('')}</tbody></table></div>
<h2>Quick answers</h2>
${qa.map(([q, a]) => `<h3>${esc(q)}</h3><p>${esc(a)}</p>`).join('\n')}
<p class="sp-note">Answers come from the building-blocks table above, last reviewed ${esc(p.reviewed)}; see the sources below.</p>
${news.length ? `<h2>Latest news on ${esc(c.name)}</h2><ul class="sp-list">${news.map(newsCard).join('')}</ul>` : ''}
<h2>Sources and reference sites</h2>
<ol class="sp-sources">${p.sources.map(s => `<li><a href="${esc(s[1])}" rel="noopener">${esc(s[0])}</a></li>`).join('')}</ol>
</article>`;
  write(`countries/${id}/index.html`, page({
    url: `/countries/${id}/`, title, desc, crumbs: [['Countries', '/countries/'], [c.name, `/countries/${id}/`]], app: `/#country-${id}`,
    jsonld: [{ '@context': 'https://schema.org', '@type': 'WebPage', name: title, description: clip(desc, 300), dateModified: p.reviewed, about: { '@type': 'Country', name: c.name }, publisher: ORG },
      { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: qa.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) }],
    body
  }));
  sitemap.push([`/countries/${id}/`, p.reviewed]);
}

/* ---------- monthly focus ---------- */
for (const m of FOCUS.MONTHS || []) {
  const c = m.country, s = m.sector;
  const part = (x, P, label) => x ? `<section><p class="sp-kicker">${label}</p><h2>${esc(x.name)}</h2><p class="sp-lead">${cite(x.standfirst, P)}</p>
${(x.body || []).map(b => `<h3>${esc(b.h)}</h3>${(b.p || []).map(p => `<p>${cite(p, P)}</p>`).join('')}`).join('\n')}
${(x.watch || []).length ? `<h3>What to watch</h3><ul>${x.watch.map(w => `<li>${cite(w, P)}</li>`).join('')}</ul>` : ''}
<h3>Sources</h3><ol class="sp-sources">${(x.sources || []).map((r, i) => `<li id="${P}${i + 1}"><a href="${esc(r[2])}" rel="noopener">${esc(r[0])}</a>, ${esc(r[1])}</li>`).join('')}</ol></section>` : '';
  const title = `Monthly Focus, ${m.label}: ${c ? c.name : ''}${c && s ? ' and ' : ''}${s ? s.name : ''}`;
  const desc = [c && strip(c.standfirst), s && strip(s.standfirst)].filter(Boolean).join(' ');
  const d = isoDate(m.published || m.label);
  write(`focus/${m.key}/index.html`, page({
    url: `/focus/${m.key}/`, title, desc, crumbs: [['Monthly Focus', '/#focus'], [m.label, `/focus/${m.key}/`]], app: '/#focus-country',
    jsonld: [{ '@context': 'https://schema.org', '@type': 'Article', headline: clip(title, 110), description: clip(desc, 300), datePublished: d, author: ORG, publisher: ORG, image: [abs('img/og-govtec.jpg')], mainEntityOfPage: SITE + `/focus/${m.key}/` }],
    body: `<article class="sp-article"><h1>${esc(title)}</h1><p class="sp-meta">Published ${esc(m.published || m.label)}</p>${part(c, 'c', 'Country of the Month')}${part(s, 'x', 'Sector of the Month')}<p class="sp-note">Maps, charts, the infographic and trackers are in the <a href="/#focus-country">interactive version</a>.</p></article>`
  }));
  sitemap.push([`/focus/${m.key}/`, d]);
}

/* ---------- monthly focus hub ---------- */
if ((FOCUS.MONTHS || []).length) {
  write('focus/index.html', page({
    url: '/focus/', title: 'Monthly Focus: one country and one sector in depth each month', type: 'website',
    desc: 'GovTec Monthly Focus: each month an in-depth look at one country’s digital government and one sector’s digitalisation, with numbered sources.',
    crumbs: [['Monthly Focus', '/focus/']], app: '/#focus',
    body: `<h1>Monthly Focus</h1><p class="sp-lead">Each month GovTec looks in depth at one country and one sector.</p><ul class="sp-list">${FOCUS.MONTHS.map(m => `<li><a href="/focus/${m.key}/">${esc(m.label)}: ${esc(m.country ? m.country.name : '')}${m.country && m.sector ? ' and ' : ''}${esc(m.sector ? m.sector.name : '')}</a><br><small>Published ${esc(m.published || m.label)}</small></li>`).join('')}</ul>`
  }));
  sitemap.push(['/focus/', isoDate(FOCUS.MONTHS[0].published || FOCUS.MONTHS[0].label)]);
}

/* ---------- events ---------- */
const EV = (window.DV_EVENTS || []).slice().sort((a, b) => (a.start || '9999').localeCompare(b.start || '9999'));
const todayIso = isoDate(D.UPDATED);
const evUpcoming = EV.filter(e => !e.start || (e.end || e.start) >= todayIso);
const evPast = EV.filter(e => e.start && (e.end || e.start) < todayIso).reverse();
const evLine = e => `<li><a href="/events/${e.id}/">${esc(e.title)}</a><br><small>${esc(e.type)} · ${esc(e.dateText || 'Dates to be announced')} · ${esc(e.city)}${e.country && e.country !== e.city ? ', ' + esc(e.country) : ''} · ${esc(e.format)}</small></li>`;
const isOnline = e => e.format === 'Online' || e.city === 'Online';
/* Browse pages for searches such as "DPI events 2027" or "tech conferences in Bangladesh": built from the listings,
   indexable only when they hold at least HUB_MIN items (otherwise noindex, so no thin pages reach search engines). */
const HUB_MIN = 5;
const SOUTH_ASIA = ['Afghanistan', 'Bangladesh', 'Bhutan', 'India', 'Maldives', 'Nepal', 'Pakistan', 'Sri Lanka'];
const yearsOf = list => [...new Set(list.map(e => (e.start || '').slice(0, 4)).filter(Boolean))].sort().join('–');
const EV_HUBS = [
  ['2027', 'Digital government, DPI and AI events in 2027', 'conferences, summits, workshops and webinars on digital government, DPI, AI, cybersecurity and fintech taking place in 2027', e => (e.start || '').startsWith('2027')],
  ['south-asia', 'Digital government, ICT and AI events in South Asia', 'conferences and summits in Bangladesh, India, Nepal, Sri Lanka, Pakistan, Bhutan and the Maldives', e => SOUTH_ASIA.includes(e.country)],
  ['bangladesh', 'Tech, ICT and digital government conferences in Bangladesh', 'conferences, summits and workshops in Bangladesh on computing, ICT, digital government, AI and fintech', e => e.country === 'Bangladesh'],
  ['india', 'Digital government, DPI and AI events in India', 'conferences and summits in India on digital public infrastructure, AI, cybersecurity and fintech', e => e.country === 'India'],
  ['asia-pacific', 'Digital government and DPI events in Asia-Pacific', 'conferences and summits across Asia and the Pacific', e => e.region === 'Asia-Pacific'],
  ['africa', 'Digital government and DPI events in Africa', 'conferences and summits across Africa', e => e.region === 'Africa'],
  ['europe', 'Digital government and GovTech events in Europe', 'conferences and summits across Europe', e => e.region === 'Europe'],
  ['americas', 'Digital government and GovTech events in the Americas', 'conferences and summits across North and Latin America', e => e.region === 'Americas'],
  ['middle-east', 'Digital government events in the Middle East', 'conferences and summits across the Middle East', e => e.region === 'Middle East'],
  ['online', 'Online and hybrid events on digital government, DPI and AI', 'webinars, online conferences and hybrid events you can join from anywhere', e => isOnline(e) || e.format === 'Hybrid']
].map(([slug, h1, what, test]) => ({ slug, h1, what, test, items: evUpcoming.filter(e => e.start && test(e)) }));
const evHubsLive = EV_HUBS.filter(h => h.items.length >= HUB_MIN);
const evBrowse = `<p class="sp-note"><b>Browse events:</b> ${evHubsLive.map(h => `<a href="/events/${h.slug}/">${esc(h.h1.replace(/^Digital government(, DPI and AI| and DPI| and GovTech)? events in /, '').replace(/^Tech, ICT and digital government conferences in /, '').replace(/^Online and hybrid events.*/, 'Online and hybrid').replace(/^Digital government, ICT and AI events in /, ''))}</a>`).join(' · ')} · <a href="/events/">all events</a></p>`;
/* schema.org Offer for an event: price 0 only when the organiser says the event is free; otherwise the registration
   link and the cost text as published (no price is guessed). */
const evOffer = e => {
  const cost = (e.cost || '').trim();
  const free = /^free\b/i.test(cost);
  const o = { '@type': 'Offer', url: e.url };
  if (free) Object.assign(o, { price: 0, priceCurrency: 'USD', availability: 'https://schema.org/InStock' });
  if (cost && !/^not stated$/i.test(cost)) o.description = cost;
  return o;
};
for (const e of EV) {
  const past = e.start && (e.end || e.start) < todayIso;
  const postponed = /postpon/i.test(e.dateText || '') || /postpon/i.test(e.note || '');
  const title = `${e.title}${e.start ? ' (' + e.dateText + ')' : ''}`;
  const desc = `${e.type} on ${T[e.theme] || e.sector}: ${e.dateText || 'dates to be announced'}, ${isOnline(e) ? 'online' : e.city + ', ' + e.country}. Organised by ${e.organiser}. ${e.note || ''}`;
  const body = `<article class="sp-article">
<p class="sp-kicker">Event · ${esc(e.type)} · ${esc(T[e.theme] || '')} · ${esc(e.sector)}</p>
<h1>${esc(e.title)}</h1>
${past ? '<p class="sp-note">This event has taken place.</p>' : ''}
<dl class="sp-dl"><dt>When</dt><dd>${e.start ? `<time datetime="${esc(e.start)}">${esc(e.dateText)}</time>` : esc(e.dateText || 'Dates to be announced')}</dd>
<dt>Where</dt><dd>${isOnline(e) ? 'Online' : esc(e.city) + ', ' + esc(e.country)} (${esc(e.format)})</dd>
<dt>Organiser</dt><dd>${esc(e.organiser)}</dd><dt>Cost</dt><dd>${esc(e.cost || 'Not stated')}</dd>${e.note ? `<dt>Notes</dt><dd>${esc(e.note)}</dd>` : ''}</dl>
<p><a class="sp-btn" href="${esc(e.url)}" rel="noopener">Official event page</a></p>
<p><small>Source: <a href="${esc(e.source[2])}" rel="noopener">${esc(e.source[0])}</a>, ${esc(e.source[1])}. Checked ${esc(e.checked || '')}. Always confirm details with the organiser.</small></p>
${(() => { const same = evUpcoming.filter(x => x.id !== e.id && x.start && x.country === e.country && !isOnline(e)); const rel = (same.length >= 2 ? same : evUpcoming.filter(x => x.id !== e.id && x.start && x.region === e.region)).slice(0, 5); return rel.length ? `<h2>More events ${same.length >= 2 ? 'in ' + esc(e.country) : 'nearby in ' + esc(e.region)}</h2><ul class="sp-list">${rel.map(evLine).join('')}</ul>` : ''; })()}
<p class="sp-note">More events: ${evHubsLive.filter(h => h.test(e)).map(h => `<a href="/events/${h.slug}/">${esc(h.h1)}</a>`).join(' · ')}${evHubsLive.some(h => h.test(e)) ? ' · ' : ''}<a href="/events/">all upcoming events</a> · <a href="/topics/${e.theme}/">${esc(T[e.theme] || '')}</a></p>
</article>`;
  const ld = e.start ? [{
    '@context': 'https://schema.org', '@type': 'Event', name: e.title, description: clip(desc, 300),
    startDate: e.start, endDate: e.end || e.start,
    eventStatus: postponed ? 'https://schema.org/EventPostponed' : 'https://schema.org/EventScheduled',
    eventAttendanceMode: isOnline(e) ? 'https://schema.org/OnlineEventAttendanceMode' : e.format === 'Hybrid' ? 'https://schema.org/MixedEventAttendanceMode' : 'https://schema.org/OfflineEventAttendanceMode',
    location: isOnline(e) ? { '@type': 'VirtualLocation', url: e.url } : [{ '@type': 'Place', name: e.city, address: { '@type': 'PostalAddress', addressLocality: e.city, addressCountry: e.country } }, ...(e.format === 'Hybrid' ? [{ '@type': 'VirtualLocation', url: e.url }] : [])],
    organizer: { '@type': 'Organization', name: e.organiser, url: e.url },
    /* Speakers are not tracked, so the organiser is named as the presenting organisation. */
    performer: { '@type': 'Organization', name: e.organiser, url: e.url },
    offers: evOffer(e),
    url: SITE + `/events/${e.id}/`, image: [abs('img/og-govtec.jpg')]
  }] : [];
  write(`events/${e.id}/index.html`, page({
    url: `/events/${e.id}/`, title, desc, crumbs: [['Events', '/events/'], [e.title, `/events/${e.id}/`]], app: '/#events', jsonld: ld, body, modified: e.checked
  }));
  if (!past) sitemap.push([`/events/${e.id}/`, e.checked || todayIso]);
}
write('events/index.html', page({
  url: '/events/', title: 'Events on e-governance, DPI, AI, cybersecurity and fintech: conferences, webinars and workshops', type: 'website',
  desc: `Calendar of ${evUpcoming.length} upcoming conferences, summits, forums, workshops, seminars, webinars and trainings worldwide on e-governance, digital public infrastructure, digital ID, AI governance, cybersecurity, fintech and health tech, checked against organisers’ pages.`,
  crumbs: [['Events', '/events/']], app: '/#events',
  jsonld: [{ '@context': 'https://schema.org', '@type': 'ItemList', name: 'Upcoming events', itemListElement: evUpcoming.filter(e => e.start).map((e, i) => ({ '@type': 'ListItem', position: i + 1, url: SITE + `/events/${e.id}/` })) }],
  body: `<h1>Events</h1><p class="sp-lead">Conferences, summits, forums, workshops, seminars, webinars and trainings on digital government, DPI, AI, cybersecurity, fintech and digital health, in person and online.</p>
${evBrowse}
<h2>Upcoming</h2><ul class="sp-list">${evUpcoming.filter(e => e.start).map(evLine).join('')}</ul>
${evUpcoming.some(e => !e.start) ? `<h2>Dates to be announced</h2><ul class="sp-list">${evUpcoming.filter(e => !e.start).map(evLine).join('')}</ul>` : ''}
${evPast.length ? `<h2>Recently held</h2><ul class="sp-list">${evPast.map(evLine).join('')}</ul>` : ''}
${subBox('events')}`
}));
sitemap.push(['/events/', todayIso]);
for (const h of EV_HUBS) {
  const yrs = yearsOf(h.items), live = h.items.length >= HUB_MIN;
  write(`events/${h.slug}/index.html`, page({
    url: `/events/${h.slug}/`, title: `${h.h1}${yrs && !h.h1.includes(yrs) ? ` (${yrs})` : ''}`, type: 'website', noindex: !live,
    desc: clip(`${h.items.length} upcoming ${h.what}, soonest first, each checked against the organiser’s page. Updated ${D.UPDATED}.`, 160),
    crumbs: [['Events', '/events/'], [h.h1, `/events/${h.slug}/`]], app: '/#events', modified: todayIso,
    jsonld: [{ '@context': 'https://schema.org', '@type': 'ItemList', name: h.h1, itemListElement: h.items.map((e, i) => ({ '@type': 'ListItem', position: i + 1, url: SITE + `/events/${e.id}/` })) }],
    body: `<h1>${esc(h.h1)}</h1><p class="sp-lead">${h.items.length} upcoming ${esc(h.what)}, soonest first. Each listing is checked against the organiser’s own page; updated ${esc(D.UPDATED)}.</p>
${h.items.length ? `<ul class="sp-list">${h.items.map(evLine).join('')}</ul>` : '<p>No upcoming events listed yet.</p>'}
${evBrowse}
${subBox('events-' + h.slug)}`
  }));
  if (live) sitemap.push([`/events/${h.slug}/`, todayIso]);
}

/* ---------- grants, fellowships and jobs ---------- */
const FU = (window.DV_FUNDING || []).slice().sort((a, b) => a.close.localeCompare(b.close));
const fuOpen = FU.filter(f => Date.parse(f.close) > BUILD_NOW);
const JOBKIND = { Job: 'FULL_TIME', Consultancy: 'CONTRACTOR', Internship: 'INTERN' };
const ALIAS = { 'united-states': ['USA', 'US'], 'united-kingdom': ['UK'], 'republic-of-korea': ['South Korea', 'Korea'], 'turkiye': ['Turkey'] };
const reEsc = x => x.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
function countriesIn(txt) { // longest names first, so "Papua New Guinea" is not also read as "Guinea"
  let t = String(txt || ''); const found = [];
  const names = D.COUNTRIES.flatMap(c => [c.name, ...(ALIAS[c.id] || [])].map(n => [n, c])).sort((a, b) => b[0].length - a[0].length);
  for (const [n, c] of names) { const re = new RegExp('\\b' + reEsc(n) + '\\b', n.length <= 3 ? '' : 'i'); if (re.test(t)) { if (!found.includes(c)) found.push(c); t = t.replace(new RegExp('\\b' + reEsc(n) + '\\b', n.length <= 3 ? 'g' : 'gi'), ' '); } }
  return found;
}
const fuLine = f => `<li><a href="/funding/${f.id}/">${esc(f.title)}</a><br><small>${esc(f.kind)} · ${esc(f.funder)} · closes ${esc(f.closeText)}</small></li>`;
const FU_HUBS = [
  ['remote', 'Remote and home-based jobs and consultancies in digital government, DPI and AI', 'remote or home-based roles, consultancies and opportunities', f => /home-based|remote/i.test(f.where || '')],
  ['consultancies', 'Consultancies in digital government, DPI, AI and data', 'consultancies with UN agencies, development banks, governments and NGOs', f => f.kind === 'Consultancy'],
  ['jobs', 'Jobs and internships in digital government, DPI, AI and data', 'jobs and internships', f => f.kind === 'Job' || f.kind === 'Internship'],
  ['fellowships', 'Fellowships and training in digital government, AI and technology policy', 'fellowships and training programmes', f => f.kind === 'Fellowship' || f.kind === 'Training'],
  ['grants', 'Grants, awards and calls for proposals for digital government, DPI and AI', 'grants, awards, accelerators and calls for proposals', f => ['Grant', 'Call for proposals', 'Award or prize', 'Incubator or accelerator'].includes(f.kind)],
  ['calls-for-papers', 'Calls for papers and speakers on digital government, DPI and AI', 'calls for papers, abstracts and speakers', f => f.kind === 'Call for papers or speakers'],
  ['south-asia', 'Jobs, grants and fellowships in South Asia: digital government, DPI and AI', 'opportunities in Bangladesh, India, Nepal, Sri Lanka, Pakistan, Bhutan and the Maldives', f => SOUTH_ASIA.some(c => (f.where || '').includes(c))]
].map(([slug, h1, what, test]) => ({ slug, h1, what, test, items: fuOpen.filter(test) }));
const fuHubsLive = FU_HUBS.filter(h => h.items.length >= HUB_MIN);
const fuBrowse = `<p class="sp-note"><b>Browse:</b> <a href="/funding/closing-soon/">Closing soon</a> · ${fuHubsLive.map(h => `<a href="/funding/${h.slug}/">${esc({ remote: 'Remote', consultancies: 'Consultancies', jobs: 'Jobs and internships', fellowships: 'Fellowships', grants: 'Grants and calls', 'calls-for-papers': 'Calls for papers', 'south-asia': 'South Asia' }[h.slug])}</a>`).join(' · ')} · <a href="/funding/">all open opportunities</a></p>`;
for (const f of FU) {
  const open = Date.parse(f.close) > BUILD_NOW;
  const closeDay = f.close.slice(0, 10);
  const title = `${f.title} — ${f.funder}`;
  const desc = `${f.kind}: ${f.summary} Who can apply: ${f.who}. Where: ${f.where}. Deadline: ${f.closeText}.`;
  const body = `<article class="sp-article">
<p class="sp-kicker">${esc(f.kind)} · ${esc(T[f.theme] || '')} · ${esc(f.sector)}</p>
<h1>${esc(f.title)}</h1>
<p class="sp-meta">${esc(f.funder)} · ${open ? 'Deadline' : 'Closed'}: ${esc(f.closeText)}</p>
<p class="sp-lead">${esc(f.summary)}</p>
<dl class="sp-dl">${f.amount ? `<dt>Amount</dt><dd>${esc(f.amount)}</dd>` : ''}${f.duration ? `<dt>Duration</dt><dd>${esc(f.duration)}</dd>` : ''}<dt>Who can apply</dt><dd>${esc(f.who)}</dd><dt>Where</dt><dd>${esc(f.where)}</dd><dt>Deadline</dt><dd>${esc(f.closeText)}</dd></dl>
<p><a class="sp-btn" href="${esc(f.url)}" rel="noopener">Apply on the official page</a></p>
<p><small>Checked ${esc(f.checked || '')}. GovTec lists opportunities free of charge and never asks for fees; apply only through the organisation’s own page.</small></p>
<p class="sp-note">More: <a href="/funding/">all open grants, fellowships and jobs</a> · <a href="/topics/${f.theme}/">${esc(T[f.theme] || '')}</a></p>
${open ? (() => { const rel = fuOpen.filter(x => x.id !== f.id && x.kind === f.kind).slice(0, 5); const hubs = fuHubsLive.filter(h => h.test(f)); return `${rel.length ? `<h2>Similar opportunities</h2><ul class="sp-list">${rel.map(fuLine).join('')}</ul>` : ''}${hubs.length ? `<p class="sp-note">See also: ${hubs.map(h => `<a href="/funding/${h.slug}/">${esc(h.h1)}</a>`).join(' · ')}</p>` : ''}`; })() : ''}
${open ? subBox('funding-item') : ''}
</article>`;
  let ld = [];
  const ctry = countriesIn(f.where), remote = /home-based|remote/i.test(f.where || '');
  if (open && JOBKIND[f.kind] && ctry.length && (remote || ctry.length <= 2)) {
    const jp = {
      '@context': 'https://schema.org', '@type': 'JobPosting', title: f.title,
      description: `<p>${esc(f.summary)}</p><p>Who can apply: ${esc(f.who)}</p><p>Where: ${esc(f.where)}</p>${f.amount ? `<p>Pay: ${esc(f.amount)}</p>` : ''}${f.duration ? `<p>Duration: ${esc(f.duration)}</p>` : ''}<p>Deadline: ${esc(f.closeText)}. Apply on the organisation’s official page: ${esc(f.url)}</p>`,
      datePosted: f.checked, validThrough: f.close, employmentType: JOBKIND[f.kind],
      hiringOrganization: { '@type': 'Organization', name: f.funder, sameAs: new URL(f.url).origin },
      directApply: false
    };
    if (remote) { jp.jobLocationType = 'TELECOMMUTE'; jp.applicantLocationRequirements = ctry.map(c => ({ '@type': 'Country', name: c.name })); }
    else jp.jobLocation = ctry.map(c => {
      const parts = f.where.replace(/\([^)]*\)/g, '').split(/[,;]/).map(x => x.trim());
      const i = parts.findIndex(x => x.toLowerCase().includes(c.name.toLowerCase()));
      const loc = i > 0 && !/site|based|remote|duty|station/i.test(parts[i - 1]) && !countriesIn(parts[i - 1]).length ? parts[i - 1].replace(/^duty station\s+/i, '') : '';
      return { '@type': 'Place', address: { '@type': 'PostalAddress', ...(loc ? { addressLocality: loc } : {}), addressCountry: c.iso2.toUpperCase() } };
    });
    ld = [jp];
  }
  write(`funding/${f.id}/index.html`, page({
    url: `/funding/${f.id}/`, title, desc, crumbs: [['Grants & jobs', '/funding/'], [f.title, `/funding/${f.id}/`]], app: '/#funding', jsonld: ld, body, modified: f.checked, noindex: !open
  }));
  if (open) sitemap.push([`/funding/${f.id}/`, f.checked || todayIso]);
}
const byKind = {};
for (const f of fuOpen) (byKind[f.kind] = byKind[f.kind] || []).push(f);
const DAY = 86400e3;
const daysLeft = f => Math.max(0, Math.ceil((Date.parse(f.close) - BUILD_NOW) / DAY));
const fuSoon = fuOpen.filter(f => Date.parse(f.close) - BUILD_NOW <= 14 * DAY);
const fuMonth = fuOpen.filter(f => Date.parse(f.close) - BUILD_NOW <= 30 * DAY);
const fuNew = fuOpen.filter(f => /^\d{4}-\d{2}-\d{2}$/.test(f.checked || '') && BUILD_NOW - Date.parse(f.checked) <= 7 * DAY).sort((a, b) => b.checked.localeCompare(a.checked));
const fuSoonLine = f => `<li><a href="/funding/${f.id}/">${esc(f.title)}</a><br><small>${esc(f.kind)} · ${esc(f.funder)} · closes ${esc(f.closeText)} (${daysLeft(f) <= 1 ? 'last day' : daysLeft(f) + ' days left'})</small></li>`;
write('funding/closing-soon/index.html', page({
  url: '/funding/closing-soon/', title: 'Grants, fellowships and jobs closing soon in digital government, DPI and AI', type: 'website',
  desc: `${fuMonth.length} grants, fellowships, calls and jobs in digital government, DPI, AI, data, cybersecurity, fintech and digital health that close in the next 30 days, soonest deadline first. Free; every item links to the organisation’s own page.`,
  crumbs: [['Grants & jobs', '/funding/'], ['Closing soon', '/funding/closing-soon/']], app: '/#funding',
  jsonld: [{ '@context': 'https://schema.org', '@type': 'ItemList', name: 'Opportunities closing in the next 30 days', itemListElement: fuMonth.map((f, i) => ({ '@type': 'ListItem', position: i + 1, url: SITE + `/funding/${f.id}/` })) }],
  body: `<h1>Closing soon: grants, fellowships and jobs</h1><p class="sp-lead">Opportunities in digital government, DPI, AI, data, cybersecurity, fintech and digital health that close in the next 30 days, soonest deadline first. Updated ${esc(D.UPDATED)}.</p>
${fuMonth.length ? `<ul class="sp-list">${fuMonth.map(fuSoonLine).join('')}</ul>` : '<p>Nothing closes in the next 30 days.</p>'}
${subBox('closing-soon')}
<p class="sp-note">More: <a href="/funding/">all open grants, fellowships and jobs</a> · <a href="/events/">events</a></p>`
}));
sitemap.push(['/funding/closing-soon/', todayIso]);
for (const h of FU_HUBS) {
  const live = h.items.length >= HUB_MIN;
  write(`funding/${h.slug}/index.html`, page({
    url: `/funding/${h.slug}/`, title: h.h1, type: 'website', noindex: !live,
    desc: clip(`${h.items.length} open ${h.what} in digital government, DPI, AI, data, cybersecurity, fintech and digital health, soonest deadline first. Free; links to official pages.`, 160),
    crumbs: [['Grants & jobs', '/funding/'], [h.h1, `/funding/${h.slug}/`]], app: '/#funding', modified: todayIso,
    jsonld: [{ '@context': 'https://schema.org', '@type': 'ItemList', name: h.h1, itemListElement: h.items.map((f, i) => ({ '@type': 'ListItem', position: i + 1, url: SITE + `/funding/${f.id}/` })) }],
    body: `<h1>${esc(h.h1)}</h1><p class="sp-lead">${h.items.length} open ${esc(h.what)}, soonest deadline first. Each is checked on the organisation’s own page; GovTec never charges and never lists anything that asks applicants for fees. Updated ${esc(D.UPDATED)}.</p>
${h.items.length ? `<ul class="sp-list">${h.items.map(fuSoonLine).join('')}</ul>` : '<p>Nothing open right now.</p>'}
${fuBrowse}
${subBox('funding-' + h.slug)}`
  }));
  if (live) sitemap.push([`/funding/${h.slug}/`, todayIso]);
}
write('funding/index.html', page({
  url: '/funding/', title: 'Grants, fellowships, jobs and consultancies in digital government, DPI, AI and fintech', type: 'website',
  desc: `${fuOpen.length} open opportunities: grants, fellowships, scholarships, awards, accelerators, calls for proposals and papers, trainings, jobs, consultancies and internships in digital government, digital public infrastructure, AI, data, cybersecurity, fintech and digital health. Free to use; every item links to the organisation’s own page.`,
  crumbs: [['Grants & jobs', '/funding/']], app: '/#funding',
  jsonld: [{ '@context': 'https://schema.org', '@type': 'ItemList', name: 'Open opportunities', itemListElement: fuOpen.map((f, i) => ({ '@type': 'ListItem', position: i + 1, url: SITE + `/funding/${f.id}/` })) }],
  body: `<h1>Grants, fellowships and jobs</h1><p class="sp-lead">Open opportunities for people and organisations working on digital government, DPI, AI, data, cybersecurity, fintech and digital health, soonest deadline first. GovTec never charges and never lists anything that asks applicants for fees.</p>
${fuSoon.length ? `<h2>Closing in the next 14 days</h2><ul class="sp-list">${fuSoon.map(fuSoonLine).join('')}</ul><p class="sp-note"><a href="/funding/closing-soon/">Everything closing in the next 30 days</a></p>` : ''}
${fuBrowse}
${fuNew.length ? `<h2>Added this week</h2><ul class="sp-list">${fuNew.map(fuLine).join('')}</ul>` : ''}
${Object.entries(byKind).map(([k, list]) => `<h2>${esc(k)}</h2><ul class="sp-list">${list.map(fuLine).join('')}</ul>`).join('\n')}
${subBox('funding')}`
}));
sitemap.push(['/funding/', todayIso]);

/* ---------- country pages for every UN member state ---------- */
// Countries without a full profile get a page with their UN E-Government Development Index standing, regional peers and
// everything GovTec has on them (news, events, open opportunities), so searches for any country's digital government land here.
const byRegion = {};
for (const c of D.COUNTRIES) (byRegion[c.region] = byRegion[c.region] || []).push(c);
for (const r in byRegion) byRegion[r].sort((a, b) => a.egdiRank - b.egdiRank);
const regRank = c => byRegion[c.region].indexOf(c) + 1;
const evFor = c => evUpcoming.filter(e => e.country === c.name);
const fuFor = c => fuOpen.filter(f => countriesIn(f.where).includes(c));
const peerTable = (c, list) => `<div class="sp-table"><table><thead><tr><th>Country</th><th>UN EGDI 2024 rank (of 193)</th><th>Score</th></tr></thead><tbody>${list.map(p => `<tr><td>${p.id === c.id ? `<b>${esc(p.name)}</b>` : `<a href="/countries/${p.id}/">${esc(p.name)}</a>`}</td><td>${p.egdiRank}</td><td>${p.egdi.toFixed(3)}</td></tr>`).join('')}</tbody></table></div>`;
const basicIds = D.COUNTRIES.map(c => c.id).filter(id => !D.PROFILES[id]).sort((a, b) => C[a].name.localeCompare(C[b].name));
for (const id of basicIds) {
  const c = C[id], reg = byRegion[c.region], k = regRank(c);
  const news = newsList.filter(n => n.country === id), evs = evFor(c), fus = fuFor(c);
  const peers = reg.slice(Math.max(0, k - 3), Math.min(reg.length, k + 2));
  const title = `${c.name}: e-government ranking, digital ID and digital public infrastructure`;
  const desc = `${c.name} ranks ${c.egdiRank} of 193 in the UN E-Government Development Index 2024 (score ${c.egdi.toFixed(3)}), ${k} of ${reg.length} in ${c.region}. GovTec news, events and opportunities on ${c.name}’s digital government.`;
  const last = news[0] ? isoDate(news[0].date) : null;
  const body = `<article class="sp-article">
<p class="sp-kicker">Country page · <a href="/regions/${slug(c.region)}/">${esc(c.region)}</a></p>
<h1>${esc(c.name)}: digital government at a glance</h1>
<p class="sp-meta">UN E-Government Development Index 2024: rank ${c.egdiRank} of 193 · score ${c.egdi.toFixed(3)} · ${k} of ${reg.length} in ${esc(c.region)} (<a href="${esc(D.EGDI_SOURCE[1])}" rel="noopener">${esc(D.EGDI_SOURCE[0])}</a>)</p>
<p class="sp-lead">${esc(c.name)} ranks ${c.egdiRank} of 193 UN member states in the 2024 E-Government Development Index, which combines online services, telecommunications infrastructure and human capital, with a score of ${c.egdi.toFixed(3)} on a scale of 0 to 1. It is ${k} of ${reg.length} countries in ${esc(c.region)}. A full GovTec profile of ${esc(c.name)} (digital identity, digital payments, data exchange, civil registration, data protection, cybersecurity and AI governance, each with official sources) is in preparation.</p>
<h2>${esc(c.name)} and its regional neighbours in the index</h2>
${peerTable(c, peers)}
${news.length ? `<h2>GovTec news on ${esc(c.name)}</h2><ul class="sp-list">${news.map(newsCard).join('')}</ul>` : ''}
${evs.length ? `<h2>Upcoming events in ${esc(c.name)}</h2><ul class="sp-list">${evs.map(evLine).join('')}</ul>` : ''}
${fus.length ? `<h2>Open opportunities in ${esc(c.name)}</h2><ul class="sp-list">${fus.map(fuLine).join('')}</ul>` : ''}
<p class="sp-note">More: <a href="/regions/${slug(c.region)}/">${esc(c.region)}: digital government news and rankings</a> · <a href="/countries/">all 193 countries</a></p>
</article>`;
  write(`countries/${id}/index.html`, page({
    url: `/countries/${id}/`, title, desc, crumbs: [['Countries', '/countries/'], [c.name, `/countries/${id}/`]], app: `/#country-${id}`, modified: last, noindex: true,
    jsonld: [{ '@context': 'https://schema.org', '@type': 'WebPage', name: title, description: clip(desc, 300), ...(last ? { dateModified: last } : {}), about: { '@type': 'Country', name: c.name, identifier: c.iso2.toUpperCase() }, publisher: ORG, ...FREE }],
    body
  }));
}
write('countries/index.html', page({
  url: '/countries/', title: 'All 193 countries: digital government profiles and UN e-government rankings', type: 'website',
  desc: `Digital government, digital ID, payments and data protection in all 193 UN member states: ${profIds.length} full GovTec profiles reviewed every 30 days, plus UN EGDI 2024 rankings and news for every country.`,
  crumbs: [['Countries', '/countries/']], app: '/#countries',
  body: `<h1>Countries</h1><p class="sp-lead">Digital identity, payments, data exchange, civil registration, data protection, cybersecurity and AI governance, country by country, with sources. Every UN member state has a page.</p>
<h2>Full country profiles</h2><ul class="sp-list">${profIds.map(id => `<li><a href="/countries/${id}/">${esc(C[id].name)}</a> <small>· ${esc(C[id].region)} · EGDI ${esc(D.PROFILES[id].egdi)} · reviewed ${esc(D.PROFILES[id].reviewed)}</small></li>`).join('')}</ul>
${REGIONS.filter(r => byRegion[r]).map(r => `<h2>${esc(r)}</h2><p><a href="/regions/${slug(r)}/">${esc(r)}: news and rankings</a></p><ul class="sp-cols">${byRegion[r].slice().sort((a, b) => a.name.localeCompare(b.name)).map(c => `<li><a href="/countries/${c.id}/">${esc(c.name)}</a> <small>#${c.egdiRank}</small></li>`).join('')}</ul>`).join('\n')}`
}));
sitemap.push(['/countries/', profIds.map(id => D.PROFILES[id].reviewed).sort().pop()]);

/* ---------- region hubs ---------- */
const GLOBALWHERE = /worldwide|global|any country|all countries|international|remote|home-based|online/i;
const regionAlts = r => ({ en: `/regions/${slug(r)}/`, ...Object.fromEntries(LANGS.map(l => [l, `/${l}/regions/${slug(r)}/`])) });
const anLine = a => `<li><a href="/analysis/${a.id}/">${esc(a.title)}</a><br><small>${esc(a.date)} · ${esc(a.kicker || '')}</small></li>`;
for (const r of REGIONS) {
  const news = newsList.filter(n => n.region === r), ans = AN.filter(a => a.region === r);
  const evs = evUpcoming.filter(e => e.region === r && e.start);
  const fus = fuOpen.filter(f => r === 'Global' ? GLOBALWHERE.test(f.where || '') : countriesIn(f.where).some(c => c.region === r));
  const ctr = byRegion[r] || [];
  const profiled = ctr.filter(c => D.PROFILES[c.id]);
  const title = r === 'Global' ? 'Global digital government, DPI, AI and cybersecurity news' : `${r}: digital government, digital ID, DPI, AI and cybersecurity news`;
  const desc = r === 'Global'
    ? `Worldwide and multi-country developments in e-governance, digital public infrastructure, AI governance and cybersecurity: ${news.length} news items, analysis, events and open opportunities, linked to sources.`
    : `Digital government in ${r}: ${news.length} news items, ${profiled.length} country profiles, UN e-government rankings for ${ctr.length} countries, ${evs.length} upcoming events and ${fus.length} open opportunities, linked to sources.`;
  const body = `<h1>${esc(r === 'Global' ? 'Global' : r)}: digital government and digital public infrastructure</h1>
<p class="sp-lead">${r === 'Global' ? 'Multi-country and worldwide developments' : `News, analysis, country profiles, events and opportunities from ${esc(r)}`} on e-governance, digital ID, digital payments, data, AI and cybersecurity. Every item links to its original sources.</p>
${ans.length ? `<h2>Analysis</h2><ul class="sp-list">${ans.map(anLine).join('')}</ul>` : ''}
${news.length ? `<h2>Latest news</h2><ul class="sp-list">${news.slice(0, 40).map(newsCard).join('')}</ul>` : ''}
${ctr.length ? `<h2>E-government leaders in ${esc(r)} (UN EGDI 2024)</h2>${peerTable({}, ctr.slice(0, 10))}
<h2>All ${ctr.length} countries</h2><ul class="sp-cols">${ctr.slice().sort((a, b) => a.name.localeCompare(b.name)).map(c => `<li><a href="/countries/${c.id}/">${esc(c.name)}</a>${D.PROFILES[c.id] ? ' <small>· full profile</small>' : ''}</li>`).join('')}</ul>` : ''}
${evs.length ? `<h2>Upcoming events</h2><ul class="sp-list">${evs.map(evLine).join('')}</ul>` : ''}
${fus.length ? `<h2>Open grants and jobs</h2><ul class="sp-list">${fus.map(fuLine).join('')}</ul>` : ''}`;
  const last = news[0] ? isoDate(news[0].date) : null;
  write(`regions/${slug(r)}/index.html`, page({
    url: `/regions/${slug(r)}/`, title, desc, type: 'website', alts: regionAlts(r), crumbs: [['Regions', '/regions/'], [r, `/regions/${slug(r)}/`]], app: '/#news', modified: last,
    jsonld: [{ '@context': 'https://schema.org', '@type': 'CollectionPage', name: title, description: clip(desc, 300), ...(last ? { dateModified: last } : {}), ...(r !== 'Global' ? { spatialCoverage: { '@type': 'Place', name: r } } : {}), publisher: ORG, ...FREE }],
    body
  }));
  sitemap.push([`/regions/${slug(r)}/`, last]);
}
write('regions/index.html', page({
  url: '/regions/', title: 'Digital government news by region: Africa, Americas, Asia-Pacific, Europe, Middle East', type: 'website',
  desc: 'GovTec by region: e-governance, digital public infrastructure, AI and cybersecurity news, country profiles and UN e-government rankings for Africa, the Americas, Asia-Pacific, Europe and the Middle East.',
  crumbs: [['Regions', '/regions/']], app: '/#news',
  body: `<h1>Regions</h1><p class="sp-lead">Follow digital government and digital public infrastructure region by region.</p><ul class="sp-list">${REGIONS.map(r => `<li><a href="/regions/${slug(r)}/">${esc(r)}</a><br><small>${newsList.filter(n => n.region === r).length} news items${byRegion[r] ? ` · ${byRegion[r].length} countries` : ''}</small></li>`).join('')}</ul>`
}));
sitemap.push(['/regions/', todayIso]);

/* ---------- translated pages (French, Spanish, Arabic) ---------- */
const fmtDate = (iso, l) => { try { return new Intl.DateTimeFormat(l === 'ar' ? 'ar-u-nu-latn' : l, { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(new Date(iso + 'T00:00:00Z')); } catch (e) { return iso; } };
const cName = (c, l) => { try { return new Intl.DisplayNames([l], { type: 'region' }).of(c.iso2.toUpperCase()) || c.name; } catch (e) { return c.name; } };
for (const l of LANGS) {
  const U = I18N.UI[l];
  const fill = (s, r) => s.replace('{r}', r);
  const trNews = newsList.filter(n => (I18N.NEWS[n.id] || {})[l]);
  const card = n => { const t = I18N.NEWS[n.id][l], d = isoDate(n.date); const c = n.country && C[n.country]; return `<li><a href="/${l}/news/${n.id}/">${esc(t.t)}</a><br><small>${d ? esc(fmtDate(d, l)) : esc(n.date)} · ${esc(U.R[n.region] || n.region)}${c ? ' · ' + esc(cName(c, l)) : ''}</small></li>`; };
  for (const n of trNews) {
    const t = I18N.NEWS[n.id][l], d = isoDate(n.date), im = imgOf(n.id), c = n.country && C[n.country];
    const related = trNews.filter(x => x.id !== n.id && (x.region === n.region || x.theme === n.theme)).slice(0, 5);
    const body = `<article class="sp-article">
<p class="sp-kicker">${esc(U.R[n.region] || n.region)}${c ? ' · ' + esc(cName(c, l)) : ''}</p>
<h1>${esc(t.t)}</h1>
<p class="sp-meta"><time datetime="${d || ''}">${d ? esc(fmtDate(d, l)) : esc(n.date)}</time></p>
${im ? `<figure><img src="/${esc(im.src)}" width="${im.w}" height="${im.h}" alt="${esc(im.alt)}" lang="en"><figcaption lang="en">${im.kind === 'ai' ? 'AI-generated illustration' : `Photo: ${esc(im.credit || '')}, <a href="${esc(im.licenseUrl || '#')}" rel="noopener">${esc(im.license || '')}</a>, via <a href="${esc(im.sourceUrl || '#')}" rel="noopener">Wikimedia Commons</a>`}</figcaption></figure>` : ''}
<p class="sp-lead">${esc(t.s)}</p>
<h2>${esc(U.whyMatters)}</h2>
<p>${esc(t.w)}</p>
<h2>${esc(U.sources)}</h2>
<ol class="sp-sources">${n.links.map(x => `<li><a href="${esc(x[2])}" rel="noopener">${esc(x[0])}</a>, ${esc(x[1])}</li>`).join('')}</ol>
<p class="sp-note">${esc(U.translatedNote)} <a href="/news/${n.id}/" hreflang="en" lang="en">${esc(U.readEnglish)}</a></p>
${related.length ? `<h2>${esc(U.latest)}</h2><ul class="sp-list">${related.map(card).join('')}</ul>` : ''}
</article>`;
    const tr = I18N.NEWS[n.id];
    const alts = { en: `/news/${n.id}/`, ...Object.fromEntries(LANGS.filter(x => tr[x]).map(x => [x, `/${x}/news/${n.id}/`])) };
    write(`${l}/news/${n.id}/index.html`, page({
      lang: l, url: `/${l}/news/${n.id}/`, title: t.t, desc: t.s, image: im ? abs(im.src) : null, alts, published: d, modified: d, noindex: true, altsInHead: false,
      crumbs: [[U.news, `/${l}/`], [t.t, `/${l}/news/${n.id}/`]],
      jsonld: [{
        '@context': 'https://schema.org', '@type': 'NewsArticle', headline: clip(t.t, 110), description: clip(t.s, 300), inLanguage: l,
        datePublished: d, dateModified: d, image: im ? [abs(im.src)] : [abs('img/og-govtec.jpg')], author: ORG, publisher: ORG,
        mainEntityOfPage: SITE + `/${l}/news/${n.id}/`, translationOfWork: { '@id': SITE + `/news/${n.id}/` }, isBasedOn: n.links.map(x => x[2]), isAccessibleForFree: true,
        ...(c ? { contentLocation: { '@type': 'Country', name: c.name } } : {})
      }],
      body
    }));
  }
  for (const r of REGIONS) {
    const rn = U.R[r] || r, news = trNews.filter(n => n.region === r), ctr = byRegion[r] || [];
    const last = news[0] ? isoDate(news[0].date) : null;
    write(`${l}/regions/${slug(r)}/index.html`, page({
      lang: l, url: `/${l}/regions/${slug(r)}/`, title: fill(U.regionTitle, rn), desc: fill(U.regionDesc, rn), type: 'website', alts: regionAlts(r), modified: last,
      crumbs: [[rn, `/${l}/regions/${slug(r)}/`]],
      jsonld: [{ '@context': 'https://schema.org', '@type': 'CollectionPage', name: fill(U.regionTitle, rn), inLanguage: l, publisher: ORG, isAccessibleForFree: true }],
      body: `<h1>${esc(fill(U.regionTitle, rn))}</h1><p class="sp-lead">${esc(fill(U.regionLead, rn))}</p>
${news.length ? `<h2>${esc(U.latest)}</h2><ul class="sp-list">${news.map(card).join('')}</ul>` : ''}
<p><a href="/regions/${slug(r)}/" hreflang="en">${esc(U.moreEnglish)}</a></p>
${ctr.length ? `<h2>${esc(U.countriesInRegion)}</h2><ul class="sp-cols">${ctr.map(c => `<li><a href="/countries/${c.id}/" hreflang="en">${esc(cName(c, l))}</a> <small>#${c.egdiRank}</small></li>`).join('')}</ul>` : ''}`
    }));
    sitemap.push([`/${l}/regions/${slug(r)}/`, last]);
  }
  const trAn = AN.filter(a => (I18N.ANALYSES[a.id] || {})[l]);
  const S = U.S || {};
  write(`${l}/index.html`, page({
    lang: l, url: `/${l}/`, title: U.homeTitle, desc: U.homeDesc, type: 'website',
    alts: { en: '/', ...Object.fromEntries(LANGS.map(x => [x, `/${x}/`])) }, crumbs: [],
    jsonld: [{ '@context': 'https://schema.org', '@type': 'CollectionPage', name: U.homeTitle, description: U.homeDesc, inLanguage: l, publisher: ORG, isAccessibleForFree: true }],
    body: `<h1>GovTec — ${esc(U.tagline)}</h1><p class="sp-lead">${esc(U.homeLead)}</p>
<h2>${esc(U.regions)}</h2><p>${REGIONS.map(r => `<a href="/${l}/regions/${slug(r)}/">${esc(U.R[r])}</a>`).join(' · ')}</p>
${trNews.length ? `<h2>${esc(U.latest)}</h2><ul class="sp-list">${trNews.slice(0, 40).map(card).join('')}</ul>` : ''}
${trAn.length ? `<h2>${esc(U.analysis)}</h2><ul class="sp-list">${trAn.map(a => { const t = I18N.ANALYSES[a.id][l]; return `<li><b>${esc(t.t)}</b><br>${esc(clip(t.s, 320))}<br><small><a href="/analysis/${a.id}/" hreflang="en">${esc(U.fullAnalysisEnglish)}</a></small></li>`; }).join('')}</ul>` : ''}
<h2>${esc(U.sections)}</h2><p><a href="/news/" hreflang="en">${esc(S.news)}</a> · <a href="/analysis/" hreflang="en">${esc(S.analysis)}</a> · <a href="/countries/" hreflang="en">${esc(S.countries)}</a> · <a href="/events/" hreflang="en">${esc(S.events)}</a> · <a href="/funding/" hreflang="en">${esc(S.funding)}</a> · <a href="/policy-tracker/" hreflang="en">${esc(S.tracker)}</a> · <a href="/glossary/" hreflang="en">${esc(S.glossary)}</a></p>`
  }));
  sitemap.push([`/${l}/`, trNews[0] ? isoDate(trNews[0].date) : todayIso]);
}

/* ---------- llms.txt: a plain summary for AI search and answer engines ---------- */
out.set('llms.txt', `# ${FULL}

> Global news and intelligence on e-governance, digital public infrastructure (digital ID, digital payments, data exchange, civil registration), AI governance, cybersecurity and the digitalisation of sectors (fintech and payments, health, education, agriculture, social protection, telecom, trade, energy). Every item is written from original sources (governments, central banks, regulators, UN agencies, the World Bank, expert bodies and major media) and links to them. Free for everyone; content in English, with French, Spanish and Arabic versions of recent news.

Updated ${D.UPDATED}. ${newsList.length} news items, ${AN.length} in-depth analyses, ${profIds.length} full country profiles and pages for all 193 UN member states, ${evUpcoming.length} upcoming events and ${fuOpen.length} open grants, fellowships and jobs.

## Main sections
- [News](${SITE}/news/): daily news, newest first
- [Analysis](${SITE}/analysis/): weekly in-depth analysis with numbered sources
- [Countries](${SITE}/countries/): digital government profiles and UN E-Government Development Index 2024 rankings for all 193 UN member states
- [Regions](${SITE}/regions/): ${REGIONS.map(r => `[${r}](${SITE}/regions/${slug(r)}/)`).join(', ')}
- [Policy & Law Tracker](${SITE}/policy-tracker/): AI, data protection, cybersecurity and DPI laws worldwide
- [Events](${SITE}/events/): conferences, workshops and webinars on digital government; by place and year: ${evHubsLive.map(h => `[${h.slug.replace(/-/g, ' ')}](${SITE}/events/${h.slug}/)`).join(', ')}
- [Grants, fellowships and jobs](${SITE}/funding/): open opportunities, soonest deadline first; [closing in the next 30 days](${SITE}/funding/closing-soon/); by type: ${fuHubsLive.map(h => `[${h.slug.replace(/-/g, ' ')}](${SITE}/funding/${h.slug}/)`).join(', ')}
- [Glossary](${SITE}/glossary/)
- Topics: ${D.THEMES.map(t => `[${t.label}](${SITE}/topics/${t.id}/)`).join(', ')}
- Sectors: ${D.SECTORS.map(x => `[${x}](${SITE}/sectors/${slug(x)}/)`).join(', ')}
- Other languages: ${LANGS.map(l => `[${LANGNAME[l]}](${SITE}/${l}/)`).join(', ')}
- [RSS feed](${SITE}/feed.xml)

## Latest analysis
${AN.map(a => `- [${a.title}](${SITE}/analysis/${a.id}/) (${a.date}): ${clip(strip(a.standfirst), 220)}`).join('\n')}

## Latest news
${newsList.slice(0, 25).map(n => `- [${n.title}](${SITE}/news/${n.id}/) (${n.date})`).join('\n')}
`);

/* ---------- topic and sector hubs ---------- */
const anList = AN.map(a => `<li><a href="/analysis/${a.id}/">${esc(a.title)}</a><br><small>${esc(a.date)} · ${esc(a.kicker || '')}</small></li>`);
for (const t of D.THEMES) {
  const news = newsList.filter(n => n.theme === t.id), ans = AN.filter(a => a.theme === t.id);
  const evs = evUpcoming.filter(e => e.theme === t.id && e.start), fus = fuOpen.filter(f => f.theme === t.id);
  const title = `${t.label}: news, analysis, events and opportunities`;
  write(`topics/${t.id}/index.html`, page({
    url: `/topics/${t.id}/`, title, type: 'website', desc: `GovTec on ${t.label.toLowerCase()}: ${t.desc} ${news.length} news items, ${ans.length} analyses, ${evs.length} upcoming events and ${fus.length} open opportunities, linked to sources.`,
    crumbs: [['Topics', '/news/'], [t.label, `/topics/${t.id}/`]], app: '/#news', modified: news[0] ? isoDate(news[0].date) : null,
    jsonld: [{ '@context': 'https://schema.org', '@type': 'CollectionPage', name: title, description: t.desc, publisher: ORG, ...FREE }],
    body: `<h1>${esc(t.label)}</h1><p class="sp-lead">${esc(t.desc)}</p>
${ans.length ? `<h2>Analysis</h2><ul class="sp-list">${ans.map(a => anList[AN.indexOf(a)]).join('')}</ul>` : ''}
${news.length ? `<h2>News</h2><ul class="sp-list">${news.map(newsCard).join('')}</ul>` : ''}
${evs.length ? `<h2>Upcoming events</h2><ul class="sp-list">${evs.map(evLine).join('')}</ul>` : ''}
${fus.length ? `<h2>Open grants and jobs</h2><ul class="sp-list">${fus.map(fuLine).join('')}</ul>` : ''}`
  }));
  sitemap.push([`/topics/${t.id}/`, news[0] ? isoDate(news[0].date) : todayIso]);
}
for (const sec of D.SECTORS) {
  const sl = slug(sec);
  const news = newsList.filter(n => inSec(n, sec)), ans = AN.filter(a => a.sector === sec);
  const evs = evUpcoming.filter(e => e.sector === sec && e.start), fus = fuOpen.filter(f => f.sector === sec);
  const title = `${sec}: digitalisation news, analysis and opportunities`;
  write(`sectors/${sl}/index.html`, page({
    url: `/sectors/${sl}/`, title, type: 'website', desc: `GovTec on digitalisation in ${sec.toLowerCase()}: ${news.length} news items, ${ans.length} analyses, ${evs.length} upcoming events and ${fus.length} open opportunities worldwide, linked to sources.`,
    crumbs: [['Sectors', '/sectors/'], [sec, `/sectors/${sl}/`]], app: '/#news', modified: news[0] ? isoDate(news[0].date) : null,
    jsonld: [{ '@context': 'https://schema.org', '@type': 'CollectionPage', name: title, publisher: ORG, ...FREE }],
    body: `<h1>${esc(sec)}</h1><p class="sp-lead">News, analysis, events and opportunities on digitalisation in ${esc(sec.toLowerCase())}, worldwide.</p>
${ans.length ? `<h2>Analysis</h2><ul class="sp-list">${ans.map(a => anList[AN.indexOf(a)]).join('')}</ul>` : ''}
${news.length ? `<h2>News</h2><ul class="sp-list">${news.map(newsCard).join('')}</ul>` : '<p>No news items yet.</p>'}
${evs.length ? `<h2>Upcoming events</h2><ul class="sp-list">${evs.map(evLine).join('')}</ul>` : ''}
${fus.length ? `<h2>Open grants and jobs</h2><ul class="sp-list">${fus.map(fuLine).join('')}</ul>` : ''}`
  }));
  sitemap.push([`/sectors/${sl}/`, news[0] ? isoDate(news[0].date) : todayIso]);
}

/* sectors hub: current sectors and the full sector map */
{
  const G = D.SECTOR_GROUPS || [], DESC = D.SECTOR_DESC || {};
  const cnt = x => x.sector ? newsList.filter(n => inSec(n, x.sector)).length : x.theme ? newsList.filter(n => n.theme === x.theme).length : newsList.filter(n => n.sub === x.id).length;
  const subLi = x => `<li><b>${esc(x.name)}</b>${!x.sector && !x.theme ? ' <small>(new)</small>' : ''}: ${esc(x.desc)}${x.sector ? ` <a href="/sectors/${slug(x.sector)}/">${esc(x.sector)}</a>` : x.theme ? ` <a href="/topics/${x.theme}/">${esc(T[x.theme])}</a>` : ''}<br><small>${cnt(x)} news items</small></li>`;
  write('sectors/index.html', page({
    url: '/sectors/', title: 'Sectors: digitalisation news by sector, from fintech and health to agriculture and energy', type: 'website',
    desc: `GovTec follows digitalisation in ${D.SECTORS.length} sectors and a sector map of ${G.reduce((a, g) => a + g.subs.length, 0)} sub-sectors in six groups, from the public side: policy, regulation, public systems and digital public infrastructure.`,
    crumbs: [['Sectors', '/sectors/']], app: '/#sectors',
    jsonld: [{ '@context': 'https://schema.org', '@type': 'CollectionPage', name: 'Sectors', publisher: ORG, ...FREE }],
    body: `<h1>Sectors</h1><p class="sp-lead">GovTec follows digitalisation across sectors from the public side: the policies, regulation, public systems and digital public infrastructure behind them.</p>
<h2>Sectors we cover now</h2><ul class="sp-list">${D.SECTORS.slice().sort((a, b) => a.localeCompare(b)).map(x => `<li><a href="/sectors/${slug(x)}/">${esc(x)}</a>: ${esc(DESC[x] || '')}<br><small>${newsList.filter(n => n.sector === x).length} news items</small></li>`).join('')}</ul>
<h2>Sector map</h2>${G.slice().sort((a, b) => a.name.localeCompare(b.name)).map(g => `<h3>${esc(g.name)}</h3><ul class="sp-list">${g.subs.slice().sort((a, b) => a.name.localeCompare(b.name)).map(subLi).join('')}</ul>`).join('\n')}`
  }));
  sitemap.push(['/sectors/', todayIso]);
}
/* ---------- policy & law tracker, glossary ---------- */
write('policy-tracker/index.html', page({
  url: '/policy-tracker/', title: 'Policy & Law Tracker: AI, data protection, cybersecurity and DPI laws worldwide', type: 'website',
  desc: `GovTec tracks ${D.LAWS.length} laws and policies on AI, data protection, cybersecurity and digital public infrastructure worldwide, with their status and official texts.`,
  crumbs: [['Policy & Law Tracker', '/policy-tracker/']], app: '/#tracker',
  jsonld: [{ '@context': 'https://schema.org', '@type': 'ItemList', name: 'Policy & Law Tracker', itemListElement: D.LAWS.map((l, i) => ({ '@type': 'ListItem', position: i + 1, item: { '@type': 'Legislation', name: l.name, legislationJurisdiction: l.where, ...(/^\d{4}$/.test(l.year) ? { legislationDate: l.year } : {}), url: l.url } })) }],
  body: `<h1>Policy &amp; Law Tracker</h1><p class="sp-lead">Laws, regulations and strategies on AI, data protection, cybersecurity and digital public infrastructure, with links to the official texts.</p>
<div class="sp-table"><table><thead><tr><th>Jurisdiction</th><th>Law or policy</th><th>Area</th><th>Year</th><th>Status</th></tr></thead><tbody>${D.LAWS.map(l => `<tr><td>${esc(l.where)}</td><td><a href="${esc(l.url)}" rel="noopener">${esc(l.name)}</a></td><td>${esc(D.LAWCATS[l.cat] || l.cat)}</td><td>${esc(l.year)}</td><td>${esc(l.status)}</td></tr>`).join('')}</tbody></table></div>`
}));
sitemap.push(['/policy-tracker/', todayIso]);
write('glossary/index.html', page({
  url: '/glossary/', title: 'Glossary of digital government and digital public infrastructure terms', type: 'website',
  desc: `Plain-language definitions of ${D.GLOSSARY.length} terms in digital government, digital public infrastructure (DPI), digital ID, payments, data and AI governance.`,
  crumbs: [['Glossary', '/glossary/']], app: '/#learn',
  jsonld: [{ '@context': 'https://schema.org', '@type': 'DefinedTermSet', name: 'GovTec glossary', url: SITE + '/glossary/', hasDefinedTerm: D.GLOSSARY.map(g => ({ '@type': 'DefinedTerm', name: g[0], description: g[1] })) }],
  body: `<h1>Glossary</h1><p class="sp-lead">Key terms in digital government and digital public infrastructure, in plain language.</p><dl class="sp-dl">${D.GLOSSARY.map(g => `<dt id="${slug(g[0])}">${esc(g[0])}</dt><dd>${esc(g[1])}</dd>`).join('')}</dl>`
}));
sitemap.push(['/glossary/', todayIso]);

/* ---------- sitemap, RSS, home page ---------- */
const today = isoDate(D.UPDATED);
sitemap.unshift(['/', today]);
out.set('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${sitemap.map(([u, d, ims]) => `<url><loc>${SITE}${u}</loc>${d ? `<lastmod>${d}</lastmod>` : ''}${(ims || []).map(im => `<image:image><image:loc>${esc(im.loc)}</image:loc></image:image>`).join('')}</url>`).join('\n')}
</urlset>
`);
// Google News sitemap: news and analysis from the last two days (Google reads only those).
const recentCut = ymd(...(d => [d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate()])(new Date(Date.parse(today + 'T00:00:00Z') - 2 * 864e5)));
const recent = [
  ...newsList.map(n => ({ u: `/news/${n.id}/`, d: isoDate(n.date), t: n.title })),
  ...AN.map(a => ({ u: `/analysis/${a.id}/`, d: isoDate(a.date), t: a.title }))
].filter(x => x.d && x.d >= recentCut);
out.set('news-sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:news="http://www.google.com/schemas/sitemap-news/0.9">
${recent.map(x => `<url><loc>${SITE}${x.u}</loc><news:news><news:publication><news:name>${NAME}</news:name><news:language>${x.l || 'en'}</news:language></news:publication><news:publication_date>${x.d}</news:publication_date><news:title>${esc(x.t)}</news:title></news:news></url>`).join('\n')}
</urlset>
`);
// Every URL, one per line, for the IndexNow ping in the "Build static pages" workflow.
out.set('indexnow-urls.txt', sitemap.map(([u]) => SITE + u).join('\n') + '\n');
const rfc = d => new Date(d + 'T06:00:00Z').toUTCString();
const feedItems = [
  ...newsList.map(n => ({ t: n.title, u: `/news/${n.id}/`, d: isoDate(n.date), s: n.summary, c: T[n.theme] })),
  ...AN.map(a => ({ t: a.title, u: `/analysis/${a.id}/`, d: isoDate(a.date), s: strip(a.standfirst), c: 'Analysis' }))
].filter(x => x.d).sort((a, b) => b.d.localeCompare(a.d)).slice(0, 60);
out.set('feed.xml', `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
<channel>
<title>${esc(FULL)}</title>
<link>${SITE}/</link>
<atom:link href="${SITE}/feed.xml" rel="self" type="application/rss+xml"/>
<description>News and analysis on e-governance, digital public infrastructure, AI, cybersecurity and digitalisation, linked to sources.</description>
<language>en</language>
<lastBuildDate>${rfc(today)}</lastBuildDate>
${feedItems.map(x => `<item><title>${esc(x.t)}</title><link>${SITE}${x.u}</link><guid isPermaLink="true">${SITE}${x.u}</guid><pubDate>${rfc(x.d)}</pubDate><category>${esc(x.c || '')}</category><description>${esc(x.s)}</description></item>`).join('\n')}
</channel>
</rss>
`);

const indexPath = path.join(ROOT, 'index.html');
let index = fs.readFileSync(indexPath, 'utf8');
const latest = `<!--SEO:LATEST--><noscript><section class="wrap" style="padding:24px 0"><h2>Latest news</h2><ul>${newsList.slice(0, 30).map(n => `<li><a href="/news/${n.id}/">${esc(n.title)}</a> (${esc(n.date)})</li>`).join('')}</ul><h2>Analysis</h2><ul>${AN.map(a => `<li><a href="/analysis/${a.id}/">${esc(a.title)}</a></li>`).join('')}</ul><p><a href="/news/">All news</a> · <a href="/analysis/">All analysis</a> · <a href="/countries/">Country profiles</a> · <a href="/focus/">Monthly Focus</a> · <a href="/events/">Events</a> · <a href="/funding/">Grants, fellowships and jobs</a> · <a href="/policy-tracker/">Policy &amp; Law Tracker</a> · <a href="/glossary/">Glossary</a></p><p>Topics: ${D.THEMES.map(t => `<a href="/topics/${t.id}/">${esc(t.label)}</a>`).join(' · ')}</p><p>Regions: ${REGIONS.map(r => `<a href="/regions/${slug(r)}/">${esc(r)}</a>`).join(' · ')}</p><p>${LANGS.map(l => `<a href="/${l}/" hreflang="${l}" lang="${l}">${esc(LANGNAME[l])}</a>`).join(' · ')}</p></section></noscript><!--/SEO:LATEST-->`;
if (!/<!--SEO:LATEST-->[\s\S]*?<!--\/SEO:LATEST-->/.test(index)) throw new Error('index.html has no SEO:LATEST markers');
index = index.replace(/<!--SEO:LATEST-->[\s\S]*?<!--\/SEO:LATEST-->/, () => latest);
index = stamp(index).replace(/<meta name="site-version" content="[^"]*">/, `<meta name="site-version" content="${SITE_VERSION}">`);
if (!index.includes(`content="${SITE_VERSION}"`)) throw new Error('index.html has no <meta name="site-version">');
out.set('index.html', index);
out.set('404.html', stamp(fs.readFileSync(path.join(ROOT, '404.html'), 'utf8')));
out.set('version.json', JSON.stringify({ v: SITE_VERSION }) + '\n');

/* ---------- weekly email (email/weekly/index.html) ----------
   An email-ready digest of the last 7 days, rebuilt every day: newest analysis, new funding, deadlines in the
   next 14 days, new events and top news. Inline styles and tables only, so it survives email clients.
   The editor (or the Saturday update) pastes it into a Brevo campaign for the list "GovTec weekly email".
   noindex and not in the sitemap: it is a working file, not a page for readers. */
{
  const week = todayIso, utm = c => `utm_source=brevo&utm_medium=email&utm_campaign=weekly-${week}${c ? '&utm_content=' + c : ''}`;
  const L = (p, c) => `${SITE}${p}${p.includes('?') ? '&' : '?'}${utm(c)}`;
  const A = (href, text) => `<a href="${href}" style="color:#0b5c4b;font-weight:bold;text-decoration:none;">${text}</a>`;
  const small = t => `<br><span style="font-size:13px;color:#6b6b66;font-family:Arial,sans-serif;">${t}</span>`;
  const sec = (h, items) => items.length ? `<tr><td style="padding:26px 32px 4px;font-size:19px;font-weight:bold;border-top:1px solid #e5e5e0;">${h}</td></tr>${items.map(i => `<tr><td style="padding:10px 32px 0;font-size:16px;line-height:23px;">${i}</td></tr>`).join('')}` : '';
  const a = AN[0];
  const newF = fuNew.slice(0, 12), newIds = new Set(newF.map(f => f.id));
  const soonF = fuSoon.filter(f => !newIds.has(f.id)).slice(0, 8);
  const newE = evUpcoming.filter(e => /^\d{4}-\d{2}-\d{2}$/.test(e.checked || '') && BUILD_NOW - Date.parse(e.checked) <= 7 * DAY).slice(0, 8);
  const topN = newsList.slice(0, 4);
  const fItem = f => A(L(`/funding/${f.id}/`, f.id), esc(f.title)) + small(`${esc(f.kind)} · ${esc(f.funder)} · ${esc(f.closeText)}`);
  const subject = `GovTec weekly: ${newF.length ? newF.length + ' new grants and jobs' : 'grants and jobs closing soon'}${newE.length ? ', ' + newE.length + ' events' : ''}`;
  const html = `<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex, nofollow"><title>${esc(subject)}</title></head>
<body style="margin:0;padding:0;background:#f4f4f0;">
<div style="display:none;max-height:0;overflow:hidden;">${esc(clip(`${newF.length} new opportunities, ${fuSoon.length} closing in 14 days${a ? ', and this week’s analysis: ' + a.title : ''}`, 140))}</div>
<table width="100%" cellspacing="0" cellpadding="0" border="0" bgcolor="#f4f4f0"><tr><td align="center" style="padding:24px 12px;">
<table width="600" cellspacing="0" cellpadding="0" border="0" bgcolor="#ffffff" style="max-width:600px;width:100%;font-family:Georgia,'Times New Roman',serif;color:#1d1d1b;">
<tr><td style="padding:28px 32px 4px;font-size:28px;font-weight:bold;">Gov<i>Tec</i> <span style="font-size:15px;font-weight:normal;color:#6b6b66;font-family:Arial,sans-serif;">weekly · ${esc(D.UPDATED)}</span></td></tr>
<tr><td style="padding:6px 32px 18px;font-size:16px;line-height:24px;">New grants, jobs, fellowships and events in digital government, DPI and AI, checked on each organisation’s own page. GovTec never lists anything that asks applicants for fees.</td></tr>
${a ? sec('This week’s analysis', [A(L(`/analysis/${a.id}/`, 'analysis'), esc(a.title)) + `<br><span style="font-size:15px;line-height:22px;">${esc(clip(a.standfirst || '', 260))}</span>`]) : ''}
${sec(`New this week (${newF.length})`, newF.map(fItem))}
${sec('Closing in the next 14 days', soonF.map(fItem))}
${sec('New events', newE.map(e => A(L(`/events/${e.id}/`, e.id), esc(e.title)) + small(`${esc(e.dateText || 'Dates to be announced')} · ${esc(e.city)}${e.country && e.country !== e.city ? ', ' + esc(e.country) : ''} · ${esc(e.format)}`)))}
${sec('In the news', topN.map(n => A(L(`/news/${n.id}/`, n.id), esc(n.title))))}
<tr><td style="padding:26px 32px 0;font-size:16px;line-height:24px;border-top:1px solid #e5e5e0;">More: ${A(L('/funding/closing-soon/', 'more'), 'everything closing soon')} · ${A(L('/funding/remote/', 'more'), 'remote roles')} · ${A(L('/events/', 'more'), 'all events')}</td></tr>
<tr><td style="padding:16px 32px 0;font-size:16px;line-height:24px;">Know an opportunity we missed? Reply to this email.</td></tr>
<tr><td style="padding:26px 32px 28px;font-size:12px;line-height:19px;color:#6b6b66;font-family:Arial,sans-serif;">You receive this because you signed up at <a href="${L('/', 'footer')}" style="color:#6b6b66;">govtec.org</a>. We use your email only for this weekly email. <a href="{{ unsubscribe }}" style="color:#6b6b66;">Unsubscribe</a>.</td></tr>
</table></td></tr></table>
</body></html>
`;
  write('email/weekly/index.html', html);
  write('email/weekly/subject.txt', subject + '\n');
}

/* ---------- write, removing pages whose item no longer exists ---------- */
for (const dir of ['news', 'analysis', 'countries', 'focus', 'events', 'funding', 'topics', 'sectors', 'regions', ...LANGS.flatMap(l => [`${l}/news`, `${l}/regions`])]) {
  const d = path.join(ROOT, dir);
  if (!fs.existsSync(d)) continue;
  for (const sub of fs.readdirSync(d)) {
    const rel = `${dir}/${sub}/index.html`;
    if (fs.statSync(path.join(d, sub)).isDirectory() && !out.has(rel)) fs.rmSync(path.join(d, sub), { recursive: true });
  }
}
let changed = 0;
for (const [rel, html] of out) {
  const f = path.join(ROOT, rel);
  fs.mkdirSync(path.dirname(f), { recursive: true });
  if (!fs.existsSync(f) || fs.readFileSync(f, 'utf8') !== html) { fs.writeFileSync(f, html); changed++; }
}
console.log(`Static pages: ${out.size} files (${changed} changed), ${sitemap.length} URLs in sitemap, ${feedItems.length} feed items.`);

(function(){
const $ = s => document.querySelector(s);
const {EGDI_SOURCE, UPDATED, THEMES, T, SECTORS, SECTOR_DESC, SECTOR_GROUPS, REGIONS, NEWS, TRUST, REPORTS, PROFILES, COUNTRIES, LAWS, LAWCATS, GLOSSARY, SOURCES, SAMPLE_QS, ANSWERS, NEWSORDER, BRIEF, SOURCE_GROUPS, SOURCES_CHECKED} = window.DV;
const WRITEUPS = window.DV.WRITEUPS || [];
const esc = s => String(s).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));

/* ---------- state ---------- */
/* A news item is in a sector if it is its main sector or one of its extra sectors (sectors2). */
const inSec = (n, x) => n.sector === x || (n.sectors2 || []).includes(x);
const st = {theme:'all', newsTheme:'all', sector:'all', sub:'all', region:'all', official:false, confirmed:false, q:'', lawCat:'all', lawQ:'', cRegion:'all', cQ:'', cSort:'name', cOnly:false, tTheme:'all', glossQ:'', askI:0, askFree:'', srcRegion:'all', srcSector:'all'};
try { const saved = JSON.parse(localStorage.getItem('digivern-filters')||'{}'); Object.assign(st, saved); } catch(e) {}
function persist(){ try{ localStorage.setItem('digivern-filters', JSON.stringify({region:st.region, official:st.official, confirmed:st.confirmed})); }catch(e){} }

/* ---------- helpers ---------- */
const trustBadge = n => `<span class="badge ${TRUST[n.trust][1]}">${TRUST[n.trust][0]} source</span>`;
const verifyText = n => n.sources >= 2 ? 'Confirmed by 2 sources' : (n.trust === 'media' ? 'Reported by 1 source' : 'Single ' + TRUST[n.trust][0].toLowerCase() + ' source');
const dots = n => `<span class="dots" aria-hidden="true">${'●'.repeat(Math.min(n.sources,2))}<span class="off">${'●'.repeat(2-Math.min(n.sources,2))}</span></span>`;
const evidence = n => `<div class="evidence"><span>${T[n.theme].code} / ${esc(n.region).toUpperCase()}</span><span>${esc(n.date).toUpperCase()}</span><span>${dots(n)} ${verifyText(n)}</span><span>AI SUMMARY · SOURCE-CHECKED</span></div>`;
const ext = (url, text) => url ? `<a href="${esc(url)}" target="_blank" rel="noopener">${text}</a>` : `<span class="muted">${text}</span>`;
function newsRow(n){
  const im = imgOf(n);
  return `<article class="newsitem${im?' has-pic':''}"><span class="code">${T[n.theme].code}</span><div class="stack" style="gap:8px">
    <div class="row" style="gap:6px">${trustBadge(n)}<span class="badge b-plain">${esc(n.type)}</span></div>
    <h3><a href="#story-${n.id}">${esc(n.title)}</a></h3>
    <p class="muted">${esc(n.summary.split('. ')[0])}.</p>
    ${evidence(n)}</div>${im?`<a class="row-pic" href="#story-${n.id}" tabindex="-1" aria-hidden="true">${imgTag(im,'pic-sm')}</a>`:''}</article>`;
}
function pagehead(crumb, title, lede, actions){
  return `<div class="pagehead"><div class="wrap"><p class="crumb"><a href="#home">Home</a> / ${crumb}</p>
  <div class="row" style="justify-content:space-between;align-items:end;gap:16px"><div class="stack" style="gap:8px"><h1>${title}</h1>${lede?`<p class="muted prose" style="font-size:1.08rem">${lede}</p>`:''}</div>${actions||''}</div></div></div>`;
}
function toast(msg){ const t=document.createElement('div'); t.className='toast'; t.setAttribute('role','status'); t.textContent=msg; document.body.appendChild(t); setTimeout(()=>t.remove(),2600); }
function newsletterBlock(){
  return `<section class="band" id="subscribe-band"><div class="wrap"><div class="card" style="padding:32px;flex-direction:row;flex-wrap:wrap;gap:24px;align-items:center;justify-content:space-between">
  <div class="stack" style="gap:6px;flex:1 1 360px;min-width:0"><h2>Grants, jobs and events, every week</h2><p class="muted">New grants, fellowships, jobs and events in digital government, DPI and AI, plus the week’s key developments. Free. We use your email only for this, and every email has a one-click unsubscribe.</p></div>
  <form class="row js-sub" style="flex:1 1 380px;min-width:0"><label class="sr" for="sub-email">Email address</label><input id="sub-email" type="email" required placeholder="you@organisation.org" style="flex:1 1 220px;width:auto"><button class="btn" type="submit">Subscribe</button></form>
  </div></div></section>`;
}
const IMAGES = window.DV_IMAGES || {};
const imgOf = n => { const e = n && IMAGES[n.id]; return e && e.status === 'done' && e.src ? e : null; };
const imgCredit = e => e.kind === 'ai' ? 'AI-generated illustration, not a photograph of the events described.' : `Photo: ${esc(e.credit)}${e.license ? ' · ' + (e.licenseUrl ? ext(e.licenseUrl, esc(e.license)) : esc(e.license)) : ''}${e.sourceUrl ? ' · ' + ext(e.sourceUrl, 'Wikimedia Commons') : ''}`;
const imgTag = (e, cls, eager) => `<span class="pic ${cls||''}"><img src="${esc(e.src)}" width="${e.w||1200}" height="${e.h||675}" alt="${esc(e.alt||'')}" ${eager?'':'loading="lazy" '}decoding="async">${e.kind==='ai'?'<span class="pic-tag">Illustration</span>':''}</span>`;
const imgFigure = (e, eager, cls) => `<figure class="picfig">${imgTag(e,cls||'',eager)}<figcaption class="footnote">${imgCredit(e)}</figcaption></figure>`;
const SORTED = NEWSORDER.map(id => NEWS.find(n => n.id === id));

/* ---------- views ---------- */
const V = {};

V.home = () => {
  const lead = SORTED[0];
  const briefItems = BRIEF.top.map(id => NEWS.find(n => n.id === id)).filter(n => n && n !== lead);
  const briefIds = new Set(briefItems.map(n => n.id));
  let seconds = SORTED.filter(n => n !== lead && !briefIds.has(n.id));
  if (seconds.length < 4) seconds = seconds.concat(SORTED.filter(n => n !== lead && briefIds.has(n.id)));
  seconds = seconds.slice(0, 4);
  const laws = LAWS.slice().sort((a,b) => (parseInt(b.year)||0) - (parseInt(a.year)||0)).slice(0, 4);
  const spotItem = SORTED.find(n => n.country && PROFILES[n.country]);
  const spotId = spotItem ? spotItem.country : 'rwanda';
  const spotC = COUNTRIES.find(c => c.id === spotId);
  const spotP = PROFILES[spotId];
  const kick = n => `${esc(T[n.theme].label)} · ${esc(n.region)}`;
  const statusColor = s => s.startsWith('In force') || s.startsWith('Adopted') ? 'var(--accent)' : 'var(--red)';
  return heroStrip() + `
  <div class="wrap front">
    <div class="front-top">
      <article class="lead">
        <p class="kicker">Lead · ${kick(lead)}</p>
        <h1><a href="#story-${lead.id}">${esc(lead.title)}</a></h1>
        ${imgOf(lead)?imgFigure(imgOf(lead),true,'pic-lead'):''}
        <p class="standfirst">${esc(lead.summary)}</p>
        <p class="whyline">Why it matters: ${esc(lead.why)}</p>
        ${evidence(lead)}
        <a href="#story-${lead.id}" style="font-weight:700">Read the full item →</a>
      </article>
      <aside class="brief" aria-label="The Weekly Brief">
        <h2>The Weekly Brief</h2>
        <p class="muted" style="font-size:.95rem">${esc(REPORTS.find(r=>r.id==='r1').title.replace('Weekly Global Brief: ',''))} · the developments that mattered</p>
        <ol>${briefItems.slice(0,5).map(n => `<li><a href="#story-${n.id}">${esc(n.title)}</a></li>`).join('')}</ol>
        <a href="#report-r1" style="font-weight:700">Read the full brief →</a>
      </aside>
    </div>

    <div class="seconds">
      ${seconds.map(n => `<article>${imgOf(n)?`<a href="#story-${n.id}" tabindex="-1" aria-hidden="true">${imgTag(imgOf(n),'pic-sm')}</a>`:''}<p class="kicker" style="font-size:.76rem">${kick(n)}</p><h3><a href="#story-${n.id}">${esc(n.title)}</a></h3><p class="muted" style="font-size:1rem">${esc(n.why)}</p><p class="evidence">${esc(n.date).toUpperCase()} · ${verifyText(n)}</p></article>`).join('')}
    </div>

    ${FOCUS.length ? (() => { const fm = FOCUS[0]; return `<section class="focus-strip" aria-label="Monthly Focus">
      <div class="stack" style="gap:4px;flex:1 1 200px;min-width:0"><span class="kicker">Monthly Focus</span><b style="font-size:1.35rem;font-family:var(--f-display)">${esc(fm.label)}</b><a href="#focus" style="font-weight:700">How it works →</a></div>
      <a class="fs-item" href="#focus-country">${flagImg(fm.country.iso2, fm.country.name, 60)}<span class="stack" style="gap:2px"><span class="eyebrow">Country of the Month</span><b>${esc(fm.country.name)}</b></span></a>
      <a class="fs-item" href="#focus-sector">${sectorIcon(fm.sector.icon)}<span class="stack" style="gap:2px"><span class="eyebrow">Sector of the Month</span><b>${esc(fm.sector.name)}</b></span></a>
    </section>`; })() : ''}

    <div class="boxes">
      <section class="snap" aria-label="Policy and Law Tracker">
        <h2 style="color:var(--accent)">Policy &amp; Law Tracker</h2>
        <div>${laws.map(l => `<div class="line"><span><b>${esc(l.where)}</b> · ${esc(l.name)}</span><span style="color:${statusColor(l.status)};font-weight:700;white-space:nowrap">${esc(l.status.split(' · ')[0])}</span></div>`).join('')}</div>
        <a href="#tracker" style="font-weight:700">All ${LAWS.length} instruments →</a>
      </section>
      <section class="spot" aria-label="Country spotlight">
        <p class="kicker">Country spotlight</p>
        <h2 style="font-size:2rem">${esc(spotC.name)}</h2>
        <ul style="margin:0;padding-left:18px;display:flex;flex-direction:column;gap:6px">${spotP.rows.slice(0,3).map(r => `<li><b>${esc(r[0])}:</b> ${esc(r[1])}</li>`).join('')}</ul>
        <a href="#country-${spotId}" style="font-weight:700">Open the profile →</a>
      </section>
    </div>

    <div class="themes-row" role="navigation" aria-label="Browse by theme">
      <span class="eyebrow" style="margin-right:6px">Browse by theme</span>
      ${THEMES.map(t => `<a class="chip" href="#news" data-act="gotheme" data-v="${t.id}" style="text-decoration:none">${esc(t.label)}</a>`).join('')}
    </div>
    <div class="themes-row" role="navigation" aria-label="Browse by sector">
      <span class="eyebrow" style="margin-right:6px">Browse by sector</span>
      ${SECTORS.filter(x => NEWS.some(n => inSec(n, x))).map(x => `<a class="chip" href="#news" data-act="gosector" data-v="${esc(x)}" style="text-decoration:none">${esc(x)}<span class="muted" style="margin-left:7px;font-weight:400">${NEWS.filter(n => n.sector === x).length}</span></a>`).join('')}
      <a href="#sectors" style="font-weight:700;margin-left:6px">All sectors →</a>
    </div>
  </div>

  ${homeEventsFunding()}
  <section class="band" style="padding-bottom:0"><div class="wrap">
    <div class="head-row"><div class="stack" style="gap:6px"><h2>Voices</h2><p class="muted">Writeups by practitioners, reviewed by the editor.</p></div><a href="#voices" style="font-weight:700">All Voices \u2192</a></div>
    ${WRITEUPS.length ? `<div class="grid g3">${WRITEUPS.slice(0,3).map(writeupCard).join('')}</div>` : `<div class="card" style="flex-direction:row;flex-wrap:wrap;gap:20px;align-items:center;justify-content:space-between;background:var(--tint);border-color:transparent;padding:26px"><div class="stack" style="gap:6px;flex:1 1 380px;min-width:0"><h3>Write for GovTec</h3><p class="muted">Share your analysis or field experience on e-governance, DPI, AI or cybersecurity. Accepted pieces are published with your profile.</p></div><a class="btn" href="#contribute">Submit your writeup</a></div>`}
  </div></section>

  <section class="band band-alt" style="margin-top:44px"><div class="wrap">
    <div class="head-row"><div class="stack" style="gap:6px"><h2>Analysis &amp; Reports</h2><p class="muted">In-depth analysis with charts, impact and comparison with the rest of the world, plus the free Weekly Global Brief.</p></div><a href="#reports" style="font-weight:700">All analysis →</a></div>
    ${ANALYSES.length?`<div class="grid g2" style="margin-bottom:20px">${ANALYSES.slice(0,2).map(analysisCard).join('')}</div>`:''}
    <div class="grid g4">${REPORTS.slice(0,4).map(reportCard).join('')}</div>
  </div></section>

`;
};
function tool(href,title,desc,code){ return `<a class="card" href="${href}"><span class="mono" style="color:var(--accent);font-weight:600">${code}</span><h3>${title}</h3><p class="muted">${desc}</p></a>`; }
function reportCard(r){
  const badge = r.status==='soon' ? '<span class="badge b-plain">In preparation</span>' : '';
  return `<a class="card" href="#report-${r.id}"><div class="row" style="gap:6px"><span class="badge ${r.access==='free'?'b-official':'b-premium'}">${r.access==='free'?'Free':'Premium'}</span><span class="badge b-plain">${esc(r.freq)}</span>${badge}</div>
  <h3>${esc(r.title)}</h3><p class="mono muted">${esc(r.kind).toUpperCase()} · ${T[r.theme].code}</p></a>`;
}
function pipeline(){
  const s = [['COLLECT','Scout agent','Monitors approved sources several times a day.'],['VERIFY','Curator agent','Removes duplicates; media reports need a second source or are labelled.'],['DRAFT','Writer agent','Writes an original summary and a "why it matters" note.'],['FACT-CHECK','Fact-checker agent','A separate agent re-reads the sources and checks every name, number and date.'],['PUBLISH','Automatic','Items that pass the source check go live. The editor reviews them and corrections are logged within 24 hours.']];
  return `<ol class="pipeline pipeline-wrap">${s.map((x,i)=>`<li><span class="st">${String(i+1).padStart(2,'0')} ${x[0]}</span><b>${x[1]}</b><span class="muted">${x[2]}</span></li>`).join('')}</ol>`;
}

/* Home-page brand strip: tagline and the five core themes as live links (artwork: img/hero-globe.webp). */
function heroStrip(){
  const ico = {
    egov:'<path d="M3 10h18M5 10v8M9.5 10v8M14.5 10v8M19 10v8M3 21h18M12 3 3 8h18z"/>',
    dpi:'<path d="m12 3 9 4.5-9 4.5-9-4.5z"/><path d="m3 12 9 4.5 9-4.5"/><path d="m3 16.5 9 4.5 9-4.5"/>',
    pol:'<path d="M14 3H6a1 1 0 0 0-1 1v16a1 1 0 0 0 1 1h7"/><path d="M14 3v5h5M14 3l5 5v4"/><path d="M8 9h4M8 13h5M8 17h3"/><path d="m15.5 15.5 3-3 3 3-3 3zM17 17l-3 3.5"/>',
    ai:'<rect x="6" y="6" width="12" height="12" rx="2"/><path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"/><path d="m9 15 1.5-6h1L13 15M9.6 13h2.8M15 9v6"/>',
    cyb:'<path d="M12 2 4 5v6c0 5 3.4 9.4 8 11 4.6-1.6 8-6 8-11V5z"/><rect x="9" y="11" width="6" height="5" rx="1"/><path d="M10 11V9.5a2 2 0 0 1 4 0V11"/>'
  };
  const items = [['egov','E-Governance'],['dpi','Digital Public Infrastructure'],['pol','Public Policy'],['ai','Artificial Intelligence'],['cyb','Cybersecurity']];
  return `<section class="hero-strip" aria-label="What GovTec covers"><div class="wrap">
    <p class="hero-tag">Global Intelligence for Digital Governance and Public Value</p>
    <ul class="hero-themes">${items.map(([id,l]) => `<li><a href="#news" data-act="gotheme" data-v="${id}"><svg viewBox="0 0 24 24" aria-hidden="true">${ico[id]}</svg><span>${l}</span></a></li>`).join('')}</ul>
  </div></section>`;
}
V.news = () => {
  let items = SORTED.filter(n => (st.newsTheme==='all'||n.theme===st.newsTheme) && (st.sector==='all'||inSec(n, st.sector)) && (st.sub==='all'||n.sub===st.sub) && (st.region==='all'||n.region===st.region) && (!st.official||n.trust==='official') && (!st.confirmed||n.sources>=2));
  if (st.q) { const q = st.q.toLowerCase(); items = items.filter(n => (n.title+' '+n.summary+' '+T[n.theme].label+' '+n.region+' '+n.sector+' '+(n.sectors2||[]).join(' ')).toLowerCase().includes(q)); }
  return pagehead('News Desk','News Desk','Curated global news across eight themes and every sector, from fintech and health to education and agriculture. Each item has an original summary, a note on why it matters and a direct link to its source.',
    `<button class="btn btn-line" data-act="follow">Follow these filters</button>`) + `
  <section class="band"><div class="wrap layout-side">
    <aside class="filterbox" aria-label="Filters">
      <div class="field"><label for="nq">Search</label><input id="nq" type="search" value="${esc(st.q)}" placeholder="Keyword, country, sector…" data-input="q"></div>
      <div class="stack" style="gap:8px"><span class="field"><span class="lab">Trust</span></span>
        <button class="toggle" data-act="official" aria-pressed="${st.official}">Official sources only <span class="sw">${st.official?'ON':'OFF'}</span></button>
        <button class="toggle" data-act="confirmed" aria-pressed="${st.confirmed}">Confirmed by 2+ sources <span class="sw">${st.confirmed?'ON':'OFF'}</span></button>
      </div>
      <div class="field"><label for="nt">Theme</label><select id="nt" data-change="newsTheme"><option value="all">All eight themes</option>${THEMES.map(t=>`<option value="${t.id}" ${st.newsTheme===t.id?'selected':''}>${esc(t.label)}</option>`).join('')}</select></div>
      <div class="field"><label for="ns">Sector</label><select id="ns" data-change="sector"><option value="all">All sectors</option>${SECTORS.map(x=>`<option ${st.sector===x?'selected':''}>${esc(x)}</option>`).join('')}</select></div>
      <div class="field"><label for="nr">Region</label><select id="nr" data-change="region"><option value="all">All regions</option>${REGIONS.map(r=>`<option ${st.region===r?'selected':''}>${r}</option>`).join('')}</select></div>
      <div class="field"><label for="na">Audience</label><select id="na"><option>Everyone</option><option>Government</option><option>Development partner</option><option>Civil society</option><option>Private sector</option><option>Research</option></select></div>
    </aside>
    <div class="main">
      ${st.sub!=='all' && SUBS[st.sub] ? `<div class="row" style="gap:8px;margin-bottom:10px"><span class="muted">Sub-sector:</span><button class="chip" aria-pressed="true" data-act="gosub" data-v="all">${esc(SUBS[st.sub].name)} ✕</button></div>` : ''}
      <div class="row" style="justify-content:space-between;margin-bottom:6px"><p class="muted"><b style="color:var(--ink)">${items.length}</b> items · updated ${UPDATED}</p><button class="btn btn-line" data-act="reset" style="min-height:38px">Clear filters</button></div>
      <div class="card" style="padding:4px 22px">${items.length ? items.map(newsRow).join('') : `<p style="padding:24px 0" class="muted">No items match these filters. Turn off a trust filter or choose another region.</p>`}</div>
    </div>
  </div></section>`;
};

V.story = id => {
  const n = NEWS.find(x => x.id === id) || SORTED[0];
  const related = SORTED.filter(x => x.theme === n.theme && x.id !== n.id).slice(0,3);
  const prof = n.country && PROFILES[n.country] ? COUNTRIES.find(c => c.id === n.country) : null;
  return `<div class="pagehead"><div class="wrap"><p class="crumb"><a href="#home">Home</a> / <a href="#news">News</a> / ${esc(T[n.theme].label)}</p>
    <div class="row" style="gap:6px">${trustBadge(n)}<span class="badge b-plain">${esc(n.type)}</span><span class="badge b-plain">${esc(n.region)}</span><span class="badge b-plain">${esc(n.sector)}</span>${(n.sectors2||[]).map(x=>`<span class="badge b-plain">${esc(x)}</span>`).join('')}</div>
    <h1 style="max-width:24ch">${esc(n.title)}</h1>${evidence(n)}</div></div>
  <section class="band"><div class="wrap layout-side">
    <article class="main stack prose" style="gap:18px;font-size:1.06rem">
      ${imgOf(n)?imgFigure(imgOf(n),true):''}
      <p>${esc(n.summary)}</p>
      <div class="why"><b>Why it matters.</b> ${esc(n.why)}</div>
      <div class="how"><span class="eyebrow">How this was made</span>
        <p>Summary drafted by AI in GovTec's own words from the sources below, and checked against them on ${UPDATED}. ${n.trust==='media'&&n.sources<2?'This item rests on one media report, so details are attributed to it.':''} Published automatically after the source check; the editor reviews items after publication.</p>
        <p class="mono muted">Scout → Curator → Writer → Fact-checker → Published → Editor review</p></div>
      <div class="stack" style="gap:8px"><h2 style="font-size:1.3rem">Sources</h2>
        <ol style="margin:0;padding-left:20px" class="stack">${n.links.map(l=>`<li>${ext(l[2],esc(l[0]))} <span class="badge ${TRUST[l[3]][1]}">${TRUST[l[3]][0]}</span> <span class="muted">${esc(l[1])}</span></li>`).join('')}</ol></div>
      <div class="row"><button class="btn btn-line" data-act="save">Save</button><button class="btn btn-line" data-act="copylink">Copy link</button><a class="btn btn-line" href="#contact">Report a problem</a></div>
    </article>
    <aside class="stack">
      ${prof?`<a class="card" href="#country-${prof.id}"><span class="eyebrow">Country profile</span><h3>${esc(prof.name)}</h3><p class="muted">ID, payments, data protection and key institutions.</p></a>`:''}
      <div class="card"><span class="eyebrow">Related</span>${related.length?related.map(r=>`<a href="#story-${r.id}" style="font-weight:600">${esc(r.title)}</a>`).join(''):'<p class="muted">More on this theme soon.</p>'}</div>
      <div class="card" style="background:var(--accent-soft);border-color:transparent"><h3>Ask about this story</h3><p>Ask GovTec a follow-up question. Answers cite the verified library.</p><a class="btn" href="#ask" style="align-self:flex-start">Ask GovTec</a></div>
    </aside>
  </div></section>`;
};


/* ---------- in-depth analysis ---------- */
const ANALYSES = window.DV_ANALYSES || [];
const fmtNum = (v,f) => f==='pct' ? (v===0?'0% (free)':v.toFixed(2).replace(/0$/,'')+'%') : f==='dec' ? (Math.round(v*100)/100).toLocaleString('en-GB') : Math.round(v).toLocaleString('en-GB');
function citeText(s, aid, hash){ return esc(s).replace(/\[(\d+)\]/g, (m,n)=>`<a class="cite" href="#${hash||'analysis-'+aid}" data-act="src" data-v="${aid}-${n}" title="Source ${n}">${n}</a>`).replace(/<\/a><a class="cite"/g,'</a><span class="cite">,</span><a class="cite"'); }
/* ---------- infographics ---------- */
const ICON_PATHS = {
  id:'<rect x="2.5" y="5" width="19" height="14" rx="2"/><circle cx="8.5" cy="11" r="2.3"/><path d="M5.5 16c.6-1.6 1.8-2.4 3-2.4s2.4.8 3 2.4M14 10h4.5M14 13.5h4.5"/>',
  phone:'<rect x="6.5" y="2.5" width="11" height="19" rx="2.2"/><path d="M10.5 18.5h3"/>',
  bank:'<path d="M3 9.5 12 4l9 5.5M4.5 20h15M6 10.5v7M10 10.5v7M14 10.5v7M18 10.5v7"/>',
  coin:'<circle cx="12" cy="12" r="8.5"/><path d="M9.2 9.5h4.3a1.8 1.8 0 0 1 0 3.6h-3a1.8 1.8 0 0 0 0 3.6H15M12 7.5v1.8M12 16.7v1.8"/>',
  qr:'<rect x="3.5" y="3.5" width="6.5" height="6.5" rx="1"/><rect x="14" y="3.5" width="6.5" height="6.5" rx="1"/><rect x="3.5" y="14" width="6.5" height="6.5" rx="1"/><path d="M14 14h2.5v2.5H14zM18 18h2.5v2.5H18zM18 14h2.5M14 18v2.5"/>',
  person:'<circle cx="12" cy="7.5" r="3.5"/><path d="M5 20.5c.8-4 3.7-6 7-6s6.2 2 7 6"/>',
  people:'<circle cx="9" cy="8" r="3"/><circle cx="16.5" cy="9" r="2.4"/><path d="M3.5 19.5c.6-3.4 2.9-5 5.5-5s4.9 1.6 5.5 5M15 14.7c2.3-.2 4.6 1.1 5.3 4.3"/>',
  globe:'<circle cx="12" cy="12" r="8.5"/><path d="M3.5 12h17M12 3.5c2.6 2.4 3.8 5.2 3.8 8.5s-1.2 6.1-3.8 8.5c-2.6-2.4-3.8-5.2-3.8-8.5S9.4 5.9 12 3.5z"/>',
  shield:'<path d="M12 3 19 6v5.5c0 4.3-2.9 7.7-7 9.5-4.1-1.8-7-5.2-7-9.5V6z"/><path d="m9 12 2.2 2.2L15.5 10"/>',
  chip:'<rect x="6.5" y="6.5" width="11" height="11" rx="1.5"/><path d="M9.5 3v3.5M14.5 3v3.5M9.5 17.5V21M14.5 17.5V21M3 9.5h3.5M3 14.5h3.5M17.5 9.5H21M17.5 14.5H21M10 10h4v4h-4z"/>',
  tower:'<path d="M12 10v11M8.5 21 12 10l3.5 11M7 6.5a7 7 0 0 1 10 0M4.5 4a10.5 10.5 0 0 1 15 0"/><circle cx="12" cy="9" r="1.3"/>',
  leaf:'<path d="M5 19c0-8 5-13.5 14-14 .5 9-5 14-13 14z"/><path d="M5 19c3-3.5 6-6 9.5-8"/>',
  health:'<rect x="3.5" y="3.5" width="17" height="17" rx="3"/><path d="M12 8v8M8 12h8"/>',
  school:'<path d="M2.5 9.5 12 5l9.5 4.5L12 14z"/><path d="M6.5 11.5V16c1.5 1.5 3.4 2.2 5.5 2.2s4-.7 5.5-2.2v-4.5M21.5 9.5v5"/>',
  law:'<path d="M6 3.5h8.5L19 8v12.5H6z"/><path d="M14.5 3.5V8H19M9 12h7M9 15.5h7"/>',
  data:'<ellipse cx="12" cy="6" rx="7.5" ry="2.8"/><path d="M4.5 6v12c0 1.5 3.4 2.8 7.5 2.8s7.5-1.3 7.5-2.8V6M4.5 12c0 1.5 3.4 2.8 7.5 2.8s7.5-1.3 7.5-2.8"/>',
  link:'<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1.2 1.2M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1.2-1.2"/>',
  transfer:'<path d="M4 8h14l-3.5-3.5M20 16H6l3.5 3.5"/>',
  card:'<rect x="2.5" y="5.5" width="19" height="13" rx="2"/><path d="M2.5 10h19M6 15h4"/>',
  server:'<rect x="4" y="4" width="16" height="6.5" rx="1.5"/><rect x="4" y="13.5" width="16" height="6.5" rx="1.5"/><path d="M7.5 7.3h.01M7.5 16.8h.01M11 7.3h5.5M11 16.8h5.5"/>',
  wifi:'<path d="M2.5 9a14 14 0 0 1 19 0M5.5 12.5a9.5 9.5 0 0 1 13 0M8.7 16a5 5 0 0 1 6.6 0"/><circle cx="12" cy="19.2" r="1.1"/>',
  check:'<path d="m5 12.5 4.5 4.5L19 7.5"/>',
  clock:'<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
  alert:'<path d="M12 3.5 21 19.5H3z"/><path d="M12 10v4.5M12 17.2h.01"/>',
  map:'<path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.4"/>',
  chart:'<path d="M4 20V4M4 20h16M8 16v-5M12.5 16V8M17 16v-8"/>'
};
const icon = (name, cls) => `<svg class="ig-ico ${cls||''}" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${ICON_PATHS[name] || ICON_PATHS.chart}</svg>`;
const IG_STATUS = {done:['check','Done','ig-done'],target:['clock','Target','ig-target'],delayed:['alert','Delayed','ig-delayed'],unclear:['clock','Unclear','ig-target'],planned:['clock','Planned','ig-target']};
function infographicBlock(ig, key, hash){
  if (!ig) return '';
  const cite = (s) => citeText(s, key, hash);
  const cites = c => (c||[]).length ? ' ' + cite(c.map(n=>'['+n+']').join('')) : '';
  const block = b => {
    const head = b.title ? `<h4 class="ig-h">${esc(b.title)}</h4>` : '';
    if (b.type === 'stats') return `<div class="ig-block">${head}<div class="ig-stats">${b.items.map(it=>`<div class="ig-stat">${icon(it.icon,'ig-ico-c')}<b>${esc(it.v)}</b><span>${cite(it.l + (it.c?' ['+it.c+']':''))}</span></div>`).join('')}</div></div>`;
    if (b.type === 'flow') return `<div class="ig-block">${head}<ol class="ig-flow">${b.steps.map(s=>{const st=IG_STATUS[s.status]||null;return `<li class="${st?st[2]:''}"><span class="ig-step-ico">${icon(s.icon||(st?st[0]:'chart'))}</span><span class="ig-step-txt">${s.date?`<span class="ig-date">${esc(s.date)}${st?` · ${st[1]}`:''}</span>`:''}<b>${esc(s.label)}</b>${s.note?`<span class="ig-note">${cite(s.note)}</span>`:''}${s.c?`<span class="ig-cites">${cites(s.c)}</span>`:''}</span></li>`;}).join('')}</ol></div>`;
    if (b.type === 'iconArray') { const n = Math.round(b.pct); return `<div class="ig-block">${head}<div class="ig-array-wrap"><div class="ig-array" role="img" aria-label="${esc(b.pct+' out of 100')}">${Array.from({length:100},(_,i)=>`<span class="${i<n?'on':''}">${icon(b.icon||'person')}</span>`).join('')}</div><div class="ig-array-txt"><b>${esc(b.big || (b.pct+'%'))}</b><span>${cite(b.label + (b.c?' ['+b.c+']':''))}</span>${b.legend?`<span class="ig-legend"><i class="on"></i>${esc(b.legend[0])}<i></i>${esc(b.legend[1])}</span>`:''}</div></div></div>`; }
    if (b.type === 'compare') { const max = Math.max(...b.items.map(i=>i.v), 0.0001); return `<div class="ig-block">${head}<div class="ig-compare">${b.items.map(i=>`<div class="ig-crow${i.hl?' hl':''}"><span class="ig-clabel">${i.icon?icon(i.icon):''}${esc(i.label)}</span><span class="ig-cbar"><span style="width:${Math.max(100*i.v/max, i.v?2:0).toFixed(1)}%"></span></span><b class="ig-cval">${esc(i.text)}</b></div>`).join('')}</div>${b.note?`<p class="ig-foot">${cite(b.note)}</p>`:''}${b.c?`<p class="ig-foot">Source:${cites(b.c)}</p>`:''}</div>`; }
    if (b.type === 'meters') return `<div class="ig-block">${head}<div class="ig-meters">${b.items.map(i=>`<div class="ig-meter${i.pct<50?' low':''}"><div class="ig-mtop"><span>${esc(i.label)}</span><b>${esc(i.text || i.pct+'%')}</b></div><span class="ig-mbar"><span style="width:${Math.min(100,i.pct)}%"></span></span></div>`).join('')}</div>${b.c?`<p class="ig-foot">Source:${cites(b.c)}</p>`:''}</div>`;
    return '';
  };
  return `<figure class="ig" aria-label="${esc(ig.title)}">
    <div class="ig-top"><span class="ig-kicker">GovTec infographic · At a glance</span><h3>${esc(ig.title)}</h3>${ig.sub?`<p>${esc(ig.sub)}</p>`:''}</div>
    <div class="ig-body">${ig.blocks.map(block).join('')}</div>
    <figcaption class="ig-cap"><span><b>Gov<i>Tec</i></b> · every figure links to a numbered source below</span>${ig.note?`<span>${esc(ig.note)}</span>`:''}</figcaption>
  </figure>`;
}

function chartBlock(ch, aid, hash){
  const max = Math.max(...ch.rows.flatMap(r => ch.type==='group' ? r[1] : [r[1]]), 0.0001);
  const bar = (v, hl) => `<div class="bt"><div class="bf${hl?' hl':''}" style="width:${Math.max(100*v/max, v?1.5:0.6).toFixed(1)}%"></div></div><span class="bv">${fmtNum(v,ch.fmt)}</span>`;
  const rows = ch.type==='group'
    ? ch.rows.map(r => `<div class="brow grp"><span class="bl">${esc(r[0])}</span><div class="bpair">${r[1].map((v,i)=>`<div class="bline"><span class="bs">${esc(ch.series[i])}</span>${bar(v,i===1)}</div>`).join('')}</div></div>`).join('')
    : ch.rows.map(r => `<div class="brow"><span class="bl">${esc(r[0])}</span><div class="bline">${bar(r[1], r[2]==='hl')}</div></div>`).join('');
  const label = ch.title + '. ' + ch.rows.map(r => r[0] + ': ' + (ch.type==='group' ? r[1].map((v,i)=>ch.series[i]+' '+fmtNum(v,ch.fmt)).join(', ') : fmtNum(r[1],ch.fmt))).join('; ');
  return `<figure class="chart" role="img" aria-label="${esc(label)}"><figcaption><b>${esc(ch.title)}</b><span class="muted">${esc(ch.sub)}</span></figcaption>
    <div class="bars" aria-hidden="true">${rows}</div>
    <p class="footnote">Source: ${ch.c.map(n=>`<a class="cite" style="vertical-align:baseline" href="#${hash||'analysis-'+aid}" data-act="src" data-v="${aid}-${n}">${n}</a>`).join(', ')}</p></figure>`;
}
function tableBlock(t, aid){
  return `<div class="tablebox"><table><thead><tr>${t.cols.map(c=>`<th scope="col">${esc(c)}</th>`).join('')}</tr></thead><tbody>${t.rows.map(r=>`<tr>${r.map((c,i)=>i?`<td data-l="${esc(t.cols[i])}">${citeText(c,aid)}</td>`:`<th scope="row" style="font-weight:700">${citeText(c,aid)}</th>`).join('')}</tr>`).join('')}</tbody></table></div>`;
}
function analysisCard(x){
  return `<a class="card acard" href="#analysis-${x.id}"><span class="eyebrow" style="color:var(--red)">${esc(x.kicker)}</span><h3>${esc(x.title)}</h3><p class="muted">${esc(x.standfirst)}</p>
    <div class="row" style="gap:6px;margin-top:auto"><span class="badge b-official">Free</span><span class="badge b-plain">${esc(x.sector)}</span><span class="badge b-plain">${x.readMins} min read</span></div></a>`;
}
V.analysis = id => {
  const x = ANALYSES.find(a => a.id === id) || ANALYSES[0];
  if (!x) return V.reports();
  const DIR = {'+':['Positive','imp-pos','▲'],'−':['Negative','imp-neg','▼'],'±':['Mixed','imp-mix','◆']};
  const nav = [x.infographic&&['a-glance','At a glance'],['a-overview','Overview'],['a-charts','In numbers'],x.policy&&['a-policy','Policy and law'],x.implementation&&['a-impl','Implementation'],x.economics&&['a-econ','Money and economics'],['a-impact','Impact'],x.voices&&['a-voices','What people say'],['a-world','Around the world'],['a-home','Inside the country'],['a-watch','What to watch'],['a-sources','Sources']].filter(Boolean);
  const IST = {'done':['Done','b-official'],'on track':['On track','b-official'],'delayed':['Delayed','b-media'],'not started':['Not started','b-plain'],'unclear':['Unclear','b-plain']};
  const VST = {support:['Supportive','imp-pos'],concern:['Concerned','imp-neg'],mixed:['Mixed','imp-mix']};
  return `<div class="pagehead"><div class="wrap"><p class="crumb"><a href="#home">Home</a> / <a href="#reports">Analysis</a> / In-depth</p>
    <span class="eyebrow" style="color:var(--red)">${esc(x.kicker)}</span>
    <h1 style="max-width:30ch">${esc(x.title)}</h1>
    <p class="lead" style="max-width:68ch">${esc(x.standfirst)}</p>
    <p class="mono muted">GovTec ANALYSIS · ${esc(x.date).toUpperCase()}${x.updated?' · UPDATED '+esc(x.updated).toUpperCase():''} · ${x.readMins} MIN READ · ${x.sources.length} SOURCES</p></div></div>
  <section class="band" style="padding-bottom:0"><div class="wrap"><div class="keynums">${x.keynums.map(k=>`<div class="keynum"><b>${esc(k.v)}</b><span>${citeText(k.l+' ['+k.c+']',x.id)}</span></div>`).join('')}</div></div></section>
  <section class="band"><div class="wrap layout-side">
    <article class="main stack analysis" style="gap:22px;font-size:1.05rem">
      ${x.infographic?`<div id="a-glance">${infographicBlock(x.infographic, x.id)}</div>`:''}
      <div id="a-overview" class="stack" style="gap:14px">${x.body.map(s=>`<h2>${esc(s.h)}</h2>${s.p.map(p=>`<p>${citeText(p,x.id)}</p>`).join('')}`).join('')}</div>

      <h2 id="a-charts">In numbers</h2>
      ${x.charts.map(c=>chartBlock(c,x.id)).join('')}

      <h3>${esc(x.timeline.title)}</h3>
      <ol class="timeline">${x.timeline.items.map(t=>`<li><span class="t-date">${esc(t[0])}</span><span>${esc(t[1])}<a class="cite" href="#analysis-${x.id}" data-act="src" data-v="${x.id}-${t[2]}">${t[2]}</a></span></li>`).join('')}</ol>

      ${x.policy ? `<h2 id="a-policy">${esc(x.policy.title || 'Policy and legal framework')}</h2>${x.policy.intro ? `<p>${citeText(x.policy.intro, x.id)}</p>` : ''}${tableBlock({cols:['Instrument','Year','What it does','Status'], rows:x.policy.rows}, x.id)}` : ''}
      ${x.implementation ? `<h2 id="a-impl">${esc(x.implementation.title || 'Implementation status')}</h2>${x.implementation.intro ? `<p>${citeText(x.implementation.intro, x.id)}</p>` : ''}<div class="tablebox"><table><thead><tr><th scope="col">Milestone</th><th scope="col">Date or target</th><th scope="col">Status</th><th scope="col">Evidence</th></tr></thead><tbody>${x.implementation.rows.map(r => `<tr><th scope="row" style="font-weight:700">${citeText(r[0], x.id)}</th><td data-l="Date or target">${citeText(r[1], x.id)}</td><td data-l="Status"><span class="badge ${(IST[r[2]]||IST.unclear)[1]}">${(IST[r[2]]||IST.unclear)[0]}</span></td><td data-l="Evidence">${citeText(r[3], x.id)}</td></tr>`).join('')}</tbody></table></div>` : ''}
      ${x.economics ? `<h2 id="a-econ">${esc(x.economics.title || 'Money and economics')}</h2>${x.economics.figures ? `<div class="keynums">${x.economics.figures.map(k => `<div class="keynum"><b>${esc(k.v)}</b><span>${citeText(k.l + ' [' + k.c + ']', x.id)}</span></div>`).join('')}</div>` : ''}${(x.economics.p || []).map(p => `<p>${citeText(p, x.id)}</p>`).join('')}` : ''}

      <h2 id="a-impact">Impact assessment</h2>
      <p class="muted" style="margin-top:-8px">Who gains, who loses and how much, in GovTec’s assessment.</p>
      <div class="impact">${x.impact.map(i=>`<div class="imp ${DIR[i.dir][1]}"><div class="row" style="justify-content:space-between;gap:8px"><b>${esc(i.who)}</b><span class="imp-tag"><span aria-hidden="true">${DIR[i.dir][2]}</span> ${DIR[i.dir][0]} · ${esc(i.size)}</span></div><p>${citeText(i.text,x.id)}</p></div>`).join('')}</div>

      ${x.voices ? `<h2 id="a-voices">What people say</h2><p class="muted" style="margin-top:-8px">Views from officials, industry, experts, civil society and users, as reported in the sources.</p><div class="impact">${x.voices.map(v => `<figure class="imp ${(VST[v.stance]||VST.mixed)[1]}" style="margin:0"><div class="row" style="justify-content:space-between;gap:8px"><b>${esc(v.who)}</b><span class="imp-tag">${esc(v.group)} · ${(VST[v.stance]||VST.mixed)[0]}</span></div><blockquote style="margin:0">${citeText(v.view + ' [' + v.c + ']', x.id)}</blockquote></figure>`).join('')}</div>` : ''}

      <h2 id="a-world">${esc(x.world.title)}</h2>
      ${tableBlock(x.world,x.id)}

      <h2 id="a-home">${esc(x.home.title)}</h2>
      ${tableBlock(x.home,x.id)}

      <h2 id="a-watch">What to watch</h2>
      <ul class="stack" style="margin:0;padding-left:20px;gap:8px">${x.watch.map(w=>`<li>${citeText(w,x.id)}</li>`).join('')}</ul>

      <h2 id="a-sources">Sources</h2>
      <ol class="srclist">${x.sources.map((s,i)=>`<li id="src-${x.id}-${i+1}"><a href="${esc(s[2])}" target="_blank" rel="noopener">${esc(s[0])}</a> <span class="muted">${esc(s[1])}</span></li>`).join('')}</ol>
      <div class="how"><span class="eyebrow">How this was made</span><p>Every figure links to a numbered source. Charts and tables use only the figures in those sources; the assessment and impact ratings are GovTec’s own analysis.</p></div>
    </article>
    <aside class="stack">
      <div class="card toc"><span class="eyebrow">In this analysis</span>${nav.map(n=>`<a href="#analysis-${x.id}" data-act="jump" data-v="${n[0]}">${n[1]}</a>`).join('')}</div>
      ${x.related.length?`<div class="card"><span class="eyebrow">Related news</span>${x.related.map(id=>NEWS.find(n=>n.id===id)).filter(Boolean).map(n=>`<a href="#story-${n.id}" style="font-weight:600">${esc(n.title)}</a>`).join('')}</div>`:''}
      <div class="card"><span class="eyebrow">More analysis</span>${ANALYSES.filter(a=>a.id!==x.id).map(a=>`<a href="#analysis-${a.id}" style="font-weight:600">${esc(a.title)}</a>`).join('')}<a href="#reports">All analysis and reports →</a></div>
    </aside>
  </div></section>`;
};

V.reports = () => pagehead('Analysis &amp; Reports','Analysis &amp; Reports','In-depth analysis with charts, impact and global comparison, plus the Weekly Global Brief, explainers, monthly deep-dives, quarterly regional reports and the annual State of Digital Governance outlook. Every figure is footnoted.') + `
  <section class="band"><div class="wrap stack" style="gap:28px">
    ${ANALYSES.length?`<div><div class="head-row"><div class="stack" style="gap:6px"><h2>In-depth analysis</h2><p class="muted">Charts, impact assessment, and comparison with similar work around the world and inside the country.</p></div></div><div class="grid g2">${ANALYSES.map(analysisCard).join('')}</div></div>`:''}
    <div><div class="head-row"><div class="stack" style="gap:6px"><h2>Reports and briefs</h2><p class="muted">Everything on GovTec is free for everyone during the beta.</p></div></div><div class="grid g4">${REPORTS.map(reportCard).join('')}</div></div>
  </div></section>`;

function briefBody(){
  const pick = BRIEF.top.map(id => NEWS.find(n=>n.id===id)).filter(Boolean);
  return `<h2>The five developments that mattered</h2>
    <ol class="stack" style="margin:0;padding-left:22px;gap:14px">${pick.map((n,i)=>`<li><b><a href="#story-${n.id}">${esc(n.title)}</a></b><br><span class="muted">${esc(n.why)}</span><a class="cite" href="#story-${n.id}">${i+1}</a></li>`).join('')}</ol>
    <h2>Also this week</h2>
    <ul class="stack" style="margin:0;padding-left:20px;gap:8px">${BRIEF.also.map(id=>NEWS.find(x=>x.id===id)).filter(Boolean).map(n=>`<li><a href="#story-${n.id}">${esc(n.title)}</a></li>`).join('')}</ul>
    <p class="footnote">${pick.map((n,i)=>`${i+1}. ${esc(n.links[0][1])}, ${esc(n.date)}`).join(' · ')}</p>`;
}
function dpiBody(){
  return `<h2>The short version</h2>
    <p>Digital public infrastructure (DPI) means shared digital systems that a whole society can use, run in the public interest. The three most common are <b>digital identity</b>, <b>digital payments</b> and <b>data exchange</b>. Many services, public and private, can be built on top of them.</p>
    <h2>Why governments build it</h2>
    <ul class="stack" style="margin:0;padding-left:20px;gap:8px"><li>People prove who they are once and use that across many services.</li><li>Payments, such as social transfers, reach people directly and cheaply.</li><li>Agencies share data through standard, secured channels instead of asking citizens for the same documents again.</li></ul>
    <h2>What can go wrong</h2>
    <p>If systems are badly designed or records are wrong, people can be shut out of services they are entitled to. A 2026 report on 11 African countries found exactly this pattern in foundational ID and mandatory digital gateways.<a class="cite" href="#story-n2">1</a> That is why safeguards, redress and inclusion are part of good DPI, not extras.</p>
    <h2>Examples on GovTec</h2>
    <ul class="stack" style="margin:0;padding-left:20px;gap:8px"><li><a href="#country-india">India</a>: Aadhaar, UPI and DigiLocker</li><li><a href="#country-estonia">Estonia</a>: eID and the X-Road data exchange</li><li><a href="#country-rwanda">Rwanda</a>: a single digital ID with digitised civil registration</li><li><a href="#country-brazil">Brazil</a>: gov.br and Pix</li></ul>
    <p class="footnote">1. CIPESA, State of Internet Freedom in Africa 2026, reported by Biometric Update, 13 Oct 2026.</p>`;
}
V.report = id => {
  const r = REPORTS.find(x => x.id === id) || REPORTS[0];
  const live = r.status === 'live';
  return `<div class="pagehead"><div class="wrap"><p class="crumb"><a href="#home">Home</a> / <a href="#reports">Analysis</a> / ${esc(r.kind)}</p>
    <div class="row" style="gap:6px"><span class="badge ${r.access==='free'?'b-official':'b-premium'}">${r.access==='free'?'Free':'Premium'}</span><span class="badge b-plain">${esc(r.freq)}</span><span class="badge b-plain">${T[r.theme].code}</span>${live?'':'<span class="badge b-plain">In preparation</span>'}</div>
    <h1 style="max-width:26ch">${esc(r.title)}</h1><p class="mono muted">${live?'PUBLISHED '+UPDATED.toUpperCase()+' · AI-DRAFTED, SOURCE-CHECKED':'FIRST EDITION IN PREPARATION'}</p></div></div>
  <section class="band"><div class="wrap layout-side">
    <article class="main stack prose" style="gap:18px;font-size:1.05rem">
      ${r.id==='r1' ? briefBody() : r.id==='r7' ? dpiBody() :
      `<p>This ${esc(r.kind.toLowerCase())} is in preparation. It will be built from the verified library, with a numbered footnote on every figure and a named expert reviewer.</p>
      <div class="lock"><span class="badge b-official">Free during beta</span><h3>Get it when it is published</h3><p class="muted">All reports are free for everyone while GovTec is in beta. Subscribe to hear when this one is released.</p><div class="row"><a class="btn" href="#subscribe">Subscribe free</a><a class="btn btn-line" href="#report-r1">Read the free weekly brief</a></div></div>`}
      ${live?`<div class="how"><span class="eyebrow">How this was made</span><p>Drafted by GovTec's Writer agent from items in the verified library, checked against their sources, and published automatically.</p></div>`:''}
    </article>
    <aside class="stack"><div class="card"><span class="eyebrow">More reports</span>${REPORTS.filter(x=>x.id!==r.id).slice(0,4).map(x=>`<a href="#report-${x.id}" style="font-weight:600">${esc(x.title)}</a>`).join('')}</div></aside>
  </div></section>`;
};

const flagSm = c => `<img class="flag-sm" src="https://flagcdn.com/w40/${esc(c.iso2)}.png" srcset="https://flagcdn.com/w80/${esc(c.iso2)}.png 2x" width="30" height="20" alt="" loading="lazy">`;
const fmtDate = d => { if (!d) return ''; const [y,m,dd] = d.split('-'); return `${+dd} ${['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'][+m-1]} ${y}`; };
V.countries = () => {
  const q = st.cQ.trim().toLowerCase();
  let list = COUNTRIES.filter(c => (st.cRegion==='all' || c.region===st.cRegion) && (!st.cOnly || c.ready) && (!q || c.name.toLowerCase().includes(q)));
  list.sort(st.cSort==='rank' ? (a,b)=>a.egdiRank-b.egdiRank : st.cSort==='profile' ? (a,b)=>(b.ready-a.ready)||a.name.localeCompare(b.name) : (a,b)=>a.name.localeCompare(b.name));
  const live = COUNTRIES.filter(c=>c.ready).length;
  return pagehead('Countries','Country profiles',`All ${COUNTRIES.length} UN member states. Every country page shows its UN E-Government ranking and GovTec news; full profiles use one template for every country, so they can be compared: digital ID, payments, data exchange, key laws, institutions and sources.`) + `
  <section class="band"><div class="wrap stack" style="gap:18px">
    <div class="row" style="gap:12px;align-items:end">
      <div class="field" style="flex:1 1 260px"><label for="cq">Find a country</label><input id="cq" type="search" value="${esc(st.cQ)}" placeholder="Type a country name…" data-input="cQ"></div>
      <div class="field" style="flex:0 1 220px"><label for="csort">Sort by</label><select id="csort" data-act-change="csort"><option value="name"${st.cSort==='name'?' selected':''}>Name (A–Z)</option><option value="rank"${st.cSort==='rank'?' selected':''}>UN e-government rank</option><option value="profile"${st.cSort==='profile'?' selected':''}>Full profiles first</option></select></div>
      <button class="chip" data-act="conly" aria-pressed="${st.cOnly}">Full profiles only (${live})</button>
    </div>
    <div class="row" role="toolbar" aria-label="Filter by region"><button class="chip" data-act="cregion" data-v="all" aria-pressed="${st.cRegion==='all'}">All regions</button>${REGIONS.filter(r=>r!=='Global').map(r=>`<button class="chip" data-act="cregion" data-v="${r}" aria-pressed="${st.cRegion===r}">${r}<span class="muted" style="font-weight:400;margin-left:6px">${COUNTRIES.filter(c=>c.region===r).length}</span></button>`).join('')}</div>
    <p class="muted" style="margin:0">${list.length} of ${COUNTRIES.length} countries · ${live} full profiles live; new profiles are added every day.</p>
    <div class="clist">${list.map(c=>`<a class="crow" href="#country-${c.id}">${flagSm(c)}<span class="cname">${esc(c.name)}</span><span class="mono muted creg">${esc(c.region)}</span><span class="mono crank" title="UN E-Government Development Index 2024 rank">#${c.egdiRank}</span><span class="badge ${c.ready?'b-official':'b-plain'}">${c.ready?'Full profile':'Basic data'}</span></a>`).join('') || '<p class="muted">No country matches. Try another name.</p>'}</div>
    <p class="footnote">Rank: UN E-Government Development Index 2024, out of 193 (1 is highest). Source: ${ext(EGDI_SOURCE[1], esc(EGDI_SOURCE[0]))}.</p>
  </div></section>`;
};

function egdiBlock(c){
  const peers = COUNTRIES.filter(x => x.region === c.region);
  const avg = peers.reduce((a,x)=>a+x.egdi,0)/peers.length;
  const world = COUNTRIES.reduce((a,x)=>a+x.egdi,0)/COUNTRIES.length;
  const rRank = peers.slice().sort((a,b)=>b.egdi-a.egdi).findIndex(x=>x.id===c.id)+1;
  const bar = (v,hl) => `<div class="bt"><div class="bf${hl?' hl':''}" style="width:${(100*v).toFixed(1)}%"></div></div>`;
  return `<div class="card"><span class="eyebrow">UN E-Government Development Index 2024</span>
    <div class="row" style="gap:28px;align-items:baseline"><div><b style="font-size:2rem;color:var(--accent)">#${c.egdiRank}</b> <span class="muted">of 193</span></div><div><b style="font-size:1.4rem">${c.egdi.toFixed(4)}</b> <span class="muted">score (0–1)</span></div><div><b style="font-size:1.4rem">${rRank}</b> <span class="muted">of ${peers.length} in ${esc(c.region)}</span></div></div>
    <div class="bars" style="gap:8px">${[[c.name,c.egdi,true],[esc(c.region)+' average',avg],['World average',world]].map(r=>`<div class="brow"><span class="bl">${esc(r[0])}</span><div class="bline">${bar(r[1],r[2])}<span class="bv">${r[1].toFixed(3)}</span></div></div>`).join('')}</div>
    <p class="footnote">Averages are GovTec calculations from the same dataset (all ${peers.length} ${esc(c.region)} countries and all 193 countries). Source: ${ext(EGDI_SOURCE[1], esc(EGDI_SOURCE[0]))}.</p></div>`;
}

V.country = id => {
  const c = COUNTRIES.find(x => x.id === id) || COUNTRIES[0];
  const p = PROFILES[c.id];
  const ST = {op:['Operational','b-official'],part:['In rollout','b-media'],law:['Law in force','b-expert'],ver:['To verify','b-plain']};
  const news = SORTED.filter(n => n.country === c.id);
  const focusM = (window.DV_FOCUS && window.DV_FOCUS.MONTHS || []).find(m => m.country && m.country.id === c.id);
  const head = `<div class="pagehead"><div class="wrap"><p class="crumb"><a href="#home">Home</a> / <a href="#countries">Countries</a> / ${esc(c.name)}</p>
    <div class="row" style="justify-content:space-between;align-items:end;gap:16px"><div class="row" style="gap:18px;align-items:center"><img class="flag" src="https://flagcdn.com/w160/${esc(c.iso2)}.png" srcset="https://flagcdn.com/w320/${esc(c.iso2)}.png 2x" width="96" height="64" alt="Flag of ${esc(c.name)}" style="width:96px;height:64px"><div class="stack" style="gap:8px"><span class="eyebrow">${esc(c.region)} · ${p?'Country profile':'Basic country data'}</span><h1>${esc(c.name)}</h1><p class="mono muted">${p?'LAST REVIEWED '+esc(fmtDate(p.reviewed)).toUpperCase():'FULL PROFILE IN PREPARATION'}</p></div></div>
    <div class="row"><a class="btn btn-line" href="#countries">All countries</a>${focusM?`<a class="btn" href="#focus-country${focusM===window.DV_FOCUS.MONTHS[0]?'':'-'+focusM.key}">Country of the Month: ${esc(focusM.label)}</a>`:''}</div></div></div></div>`;
  const newsCard = `<div class="card"><h3>GovTec news on ${esc(c.name)}</h3>${news.length?news.map(n=>`<div class="row" style="gap:14px;padding:8px 0;border-top:1px solid var(--line)"><span class="mono" style="color:var(--accent);min-width:110px">${esc(n.date).toUpperCase()}</span><a href="#story-${n.id}" style="flex:1 1 300px">${esc(n.title)}</a></div>`).join(''):'<p class="muted">No items yet. News on '+esc(c.name)+' will appear here as it is published.</p>'}</div>`;
  if (!p) return head + `<section class="band"><div class="wrap layout-side">
    <div class="main stack" style="gap:20px">
      ${egdiBlock(c)}
      ${newsCard}
      <div class="how"><span class="eyebrow">Full profile coming</span><p>A full profile of ${esc(c.name)} will follow the same template as the live profiles: lead agency, strategy, digital ID, payments, data exchange, civil registration, data protection, AI and cybersecurity, each linked to a source. New profiles are added every day.</p></div>
    </div>
    <aside class="stack"><div class="card"><span class="eyebrow">Full profiles you can read now</span>${COUNTRIES.filter(x=>x.ready).map(x=>`<a href="#country-${x.id}" class="row" style="gap:8px;align-items:center;font-weight:600">${flagSm(x)}${esc(x.name)}</a>`).join('')}</div>
      <div class="card"><h3>Know ${esc(c.name)} well?</h3><p class="muted">Send facts with sources, or submit a writeup for the editor to review.</p><a class="btn" href="#contribute" style="align-self:flex-start">Write for GovTec</a></div></aside>
  </div></section>`;
  return head + `
  <section class="band"><div class="wrap layout-side">
    <div class="main stack" style="gap:20px">
      <div class="tablebox"><table><thead><tr><th scope="col">Building block</th><th scope="col">System or institution</th><th scope="col">Status</th></tr></thead><tbody>
        ${p.rows.map(r=>`<tr><th scope="row" style="font-weight:600">${esc(r[0])}</th><td data-l="System">${esc(r[1])}</td><td data-l="Status"><span class="badge ${ST[r[2]][1]}">${ST[r[2]][0]}</span></td></tr>`).join('')}
      </tbody></table></div>
      ${egdiBlock(c)}
      ${newsCard}
      <div class="card"><h3>Sources</h3><ol style="margin:0;padding-left:20px" class="stack">${p.sources.map(s=>`<li>${ext(s[1],esc(s[0]))}</li>`).join('')}</ol><p class="footnote">Every row was last checked against its sources on ${esc(fmtDate(p.reviewed))}. Entries marked "To verify" are not yet confirmed against an official source.</p></div>
    </div>
    <aside class="stack">
      <div class="card" style="background:var(--accent-soft);border-color:transparent"><span class="eyebrow" style="color:var(--accent)">Key facts</span>
        ${[['Lead digital agency',p.agency],['Strategy or programme',p.strategy],['UN E-Government Development Index',p.egdi]].map(f=>`<div><div class="mono" style="color:var(--mast-muted)">${f[0].toUpperCase()}</div><div style="font-weight:600">${esc(f[1])}</div></div>`).join('')}</div>
      <div class="card"><h3>Spot something out of date?</h3><p class="muted">Send a correction with a source. Editors review every suggestion.</p><a class="btn" href="#contact" style="align-self:flex-start">Suggest a correction</a></div>
    </aside>
  </div></section>`;
};

V.tracker = () => {
  let rows = LAWS.filter(l => st.lawCat==='all' || l.cat===st.lawCat);
  if (st.lawQ) { const q=st.lawQ.toLowerCase(); rows = rows.filter(l => (l.where+' '+l.name).toLowerCase().includes(q)); }
  const sb = s => s.startsWith('Draft') ? 'b-media' : s.startsWith('In force') ? 'b-official' : 'b-plain';
  return pagehead('Policy &amp; Law Tracker','Policy &amp; Law Tracker','Digital strategies, data protection laws, AI rules, cybersecurity laws and DPI frameworks worldwide, each linked to its source.',`<button class="btn" data-act="alerts">Get change alerts</button>`) + `
  <section class="band"><div class="wrap stack" style="gap:16px">
    <div class="row" role="toolbar" aria-label="Filter by category">${Object.entries(LAWCATS).map(([k,v])=>`<button class="chip" data-act="lawcat" data-v="${k}" aria-pressed="${st.lawCat===k}">${v}</button>`).join('')}
      <label class="sr" for="lq">Search instruments</label><input id="lq" type="search" placeholder="Search jurisdiction or instrument…" value="${esc(st.lawQ)}" data-input="lawQ" style="flex:1 1 240px;width:auto"></div>
    <p class="muted"><b style="color:var(--ink)">${rows.length}</b> instruments · ${LAWCATS[st.lawCat]}</p>
    <div class="tablebox"><table><thead><tr><th scope="col">Jurisdiction</th><th scope="col">Instrument</th><th scope="col">Category</th><th scope="col">Year</th><th scope="col">Status</th><th scope="col">Source</th></tr></thead><tbody>
      ${rows.length?rows.map(l=>`<tr><td style="font-weight:600">${esc(l.where)}</td><td>${esc(l.name)}</td><td><span class="badge b-plain">${LAWCATS[l.cat]}</span></td><td class="num">${l.year}</td><td><span class="badge ${sb(l.status)}">${esc(l.status)}</span></td><td>${l.url?ext(l.url,'Open ↗'):'<span class="muted">Link to add</span>'}</td></tr>`).join(''):`<tr><td colspan="6" class="muted">No instruments match. Try another word or category.</td></tr>`}
    </tbody></table></div>
    <p class="footnote">Year is the year of adoption or enactment. Statuses checked on ${UPDATED}. <a href="#contact">Report an outdated entry</a></p>
  </div></section>`;
};



V.ask = () => {
  const asked = st.askFree || SAMPLE_QS[st.askI];
  const a = ANSWERS[st.askI];
  const srcs = st.askFree ? [] : a.src.map(id => NEWS.find(n=>n.id===id));
  return pagehead('Ask GovTec','Ask GovTec','Ask in your own language. Answers draw only on GovTec’s verified library and cite every source. Ask GovTec does not search the open web.') + `
  <section class="band"><div class="wrap layout-side">
    <div class="main stack" style="gap:18px">
      <div class="row">${SAMPLE_QS.map((q,i)=>`<button class="chip" data-act="askq" data-v="${i}" aria-pressed="${!st.askFree&&st.askI===i}">${esc(q)}</button>`).join('')}</div>
      <div class="card" style="padding:24px;gap:18px">
        <div class="bubble-q">${esc(asked)}</div>
        <div class="bubble-a">
          ${st.askFree ? `<p>Ask GovTec is not switched on yet. When it launches, it will answer questions like this from approved library items and list each source. Meanwhile, try the <a href="#news">News Desk search</a>.</p>` :
          a.p.map((t,i)=>`<p>${esc(t)}<a class="cite" href="#story-${a.src[Math.min(i,a.src.length-1)]}">${Math.min(i,a.src.length-1)+1}</a></p>`).join('')}
          <p class="mono muted">${st.askFree?'':'PREVIEW ANSWER FROM '+srcs.length+' VERIFIED ITEM'+(srcs.length>1?'S':'')}</p>
        </div>
      </div>
      <form class="card js-ask" style="flex-direction:row;flex-wrap:wrap;gap:10px;padding:12px">
        <label class="sr" for="askin">Your question</label><input id="askin" type="text" placeholder="Ask about policies, laws, DPI, AI, cybersecurity…" style="flex:1 1 280px;width:auto;border:0">
        <label class="row" style="gap:6px;font-size:.9rem" for="asklang">Answer in</label><select id="asklang" style="width:auto"><option>English</option><option>Français</option><option>Español</option><option>العربية</option></select>
        <button class="btn" type="submit">Ask</button>
      </form>
    </div>
    <aside class="card" aria-label="Sources for this answer"><h3>Sources for this answer</h3>
      ${srcs.length?srcs.map((n,i)=>`<div class="stack" style="gap:4px;padding:12px;border:1px solid var(--line);border-radius:8px"><div class="row" style="gap:8px"><b class="mono">[${i+1}]</b>${trustBadge(n)}</div><a href="#story-${n.id}">${esc(n.title)}</a><span class="mono muted">${esc(n.links[0][1]).toUpperCase()} · ${esc(n.date).toUpperCase()}</span></div>`).join(''):'<p class="muted">Sources appear here once Ask GovTec is live.</p>'}
    </aside>
  </div></section>`;
};

V.consulting = () => pagehead('Consulting Desk','Consulting Desk','AI-drafted, expert-reviewed deliverables for governments, development partners, NGOs and firms. Delivered in 3–10 working days.') + `
  <section class="band"><div class="wrap layout-side">
    <div class="main stack" style="gap:20px">
      <div class="grid g3">${[['Concept notes','Programme or project concepts, with background, objectives and approach.'],['Terms of Reference','Scope, deliverables, qualifications and timelines for assignments.'],['Policy briefs','Short, evidence-based options for decision makers.'],['Readiness assessments','Scored DPI, AI or cyber readiness with recommendations.'],['Feasibility notes','Options analysis for a system, platform or reform.'],['Proposal sections','Context, methodology and risk sections for bids.']].map(s=>`<div class="card"><h3>${s[0]}</h3><p class="muted">${s[1]}</p></div>`).join('')}</div>
      <form class="card js-consult" name="consulting" style="padding:26px;gap:16px" novalidate>
        <input type="hidden" name="form-name" value="consulting"><input type="hidden" name="subject" value="GovTec Consulting Desk request (%{submissionId})"><p hidden><label>Leave empty <input name="bot-field"></label></p>
        <h2>Request a deliverable</h2>
        <div class="grid g2">
          <div class="field"><label for="c-name">Your name</label><input id="c-name" name="name" type="text" required></div>
          <div class="field"><label for="c-org">Organisation</label><input id="c-org" name="organisation" type="text" required></div>
          <div class="field"><label for="c-email">Work email</label><input id="c-email" name="email" type="email" required></div>
          <div class="field"><label for="c-type">Deliverable</label><select id="c-type" name="deliverable"><option>Concept note</option><option>Terms of Reference</option><option>Policy brief</option><option>Readiness assessment</option><option>Feasibility note</option><option>Proposal section</option></select></div>
          <div class="field"><label for="c-country">Country or region</label><input id="c-country" name="country" type="text"></div>
          <div class="field"><label for="c-when">Needed by</label><select id="c-when" name="needed_by"><option>Standard (10 working days)</option><option>Priority (5 working days)</option><option>Express (3 working days)</option></select></div>
        </div>
        <div class="field"><label for="c-brief">Brief</label><textarea id="c-brief" name="brief" required placeholder="What do you need, for whom, and what should it cover?"></textarea></div>
        <p class="footnote">A senior expert reviews and signs off every deliverable. We share a fixed quote within two working days.</p>
        <p id="c-err" class="footnote" style="color:var(--warn)" hidden>Please fill in your name, organisation, a valid email and the brief.</p>
        <button class="btn" id="c-send" type="submit" style="align-self:flex-start">Send request</button>
      </form>
      <div id="c-done" class="card" hidden style="background:var(--accent-soft);border-color:transparent"><h3>Request sent</h3><p>Thank you. We will reply to your email within two working days with the scope and a fixed quote.</p></div>
    </div>
    <aside class="stack">
      <div class="card"><span class="eyebrow">How it works</span><ol class="stack" style="margin:0;padding-left:18px;gap:8px"><li>You send a brief.</li><li>We confirm scope, reviewer and price.</li><li>We draft from the verified library and templates.</li><li>A senior expert reviews, edits and signs off.</li><li>You receive the deliverable with sources.</li></ol></div>
      <div class="card"><h3>Reviewers</h3><p class="muted">Synapse Consulting and a network of vetted DPI, legal and cybersecurity experts.</p></div>
    </aside>
  </div></section>`;

V.learn = () => {
  const q = st.glossQ.toLowerCase();
  const g = GLOSSARY.filter(x => !q || (x[0]+' '+x[1]).toLowerCase().includes(q));
  return pagehead('Learning Hub','Learning Hub','Explainers, a shared glossary, short courses and a standards library for practitioners.') + `
  <section class="band"><div class="wrap stack" style="gap:28px">
    <a class="card" href="#report-r7" style="background:var(--accent-soft);border-color:transparent"><span class="eyebrow">Start here</span><h3>What is digital public infrastructure? A plain-language guide</h3><p>The basics of digital ID, payments and data exchange, what can go wrong, and real examples.</p></a>
    <div class="grid g4">${THEMES.map(t=>`<a class="card" href="#news" data-act="gotheme" data-v="${t.id}"><span class="mono" style="color:var(--accent);font-weight:600">${t.code}</span><h3>${esc(t.label)}</h3><p class="muted" style="font-size:.93rem">${esc(t.desc)}</p></a>`).join('')}</div>
    <div class="stack" style="gap:14px">
      <div class="head-row" style="margin:0"><h2>Glossary</h2><div style="flex:0 1 340px;min-width:0"><label class="sr" for="gq">Search glossary</label><input id="gq" type="search" placeholder="Search terms…" value="${esc(st.glossQ)}" data-input="glossQ"></div></div>
      <dl class="card" style="padding:4px 22px;margin:0;gap:0">${g.length?g.map(x=>`<div style="padding:14px 0;border-top:1px solid var(--line);display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,240px),1fr));gap:6px 24px"><dt style="font-weight:700">${esc(x[0])}</dt><dd style="margin:0" class="muted">${esc(x[1])}</dd></div>`).join(''):'<p class="muted" style="padding:20px 0">No terms match.</p>'}</dl>
    </div>
    <div class="grid g3">
      <div class="card"><span class="badge b-plain" style="align-self:flex-start">Course · coming soon</span><h3>DPI fundamentals</h3><p class="muted">Short modules on identity, payments, data exchange and safeguards.</p></div>
      <div class="card"><span class="badge b-plain" style="align-self:flex-start">Course · coming soon</span><h3>AI governance for public bodies</h3><p class="muted">Modules on risk, procurement and impact assessment.</p></div>
      <div class="card"><span class="badge b-official" style="align-self:flex-start">Library</span><h3>Standards and frameworks</h3><p class="muted">Key frameworks are summarised in the <a href="#tracker">Policy &amp; Law Tracker</a>, each linked to its source.</p></div>
    </div>
  </div></section>`;
};

V.readiness = () => pagehead('Readiness self-assessment','Readiness self-assessment','Answer five quick questions about your agency or programme to get an indicative score. More detailed tools will follow during the beta.') + `
  <section class="band"><div class="wrap layout-side">
    <form class="main card js-ready" style="padding:26px;gap:18px">
      <div class="field"><label for="ra">Assessment</label><select id="ra"><option>DPI readiness</option><option>AI readiness</option><option>Cybersecurity readiness</option></select></div>
      ${['A written strategy or roadmap is approved','A unit with budget and staff leads the work','Data protection rules apply to the systems in scope','Systems use open standards and documented interfaces','There is a channel for complaints and redress'].map((q,i)=>`<fieldset style="border:1px solid var(--line);border-radius:8px;padding:12px 14px"><legend style="padding:0 6px;font-weight:600">${q}</legend><div class="row">${['Not yet','Partly','Fully'].map((o,j)=>`<label class="check"><input type="radio" name="rq${i}" value="${j}" ${j===1?'checked':''}>${o}</label>`).join('')}</div></fieldset>`).join('')}
      <button class="btn" type="submit" style="align-self:flex-start">Calculate score</button>
      <div id="ready-out" hidden class="why"></div>
    </form>
    <aside class="card"><h3>About the score</h3><p class="muted">This quick check scores five core questions equally. The full tool will weight a longer question set with an expert panel and produce a written report.</p></aside>
  </div></section>`;

V.premium = () => pagehead('Beta access','Everything is free during the beta','While GovTec is in beta, every feature is open to everyone at no cost: news, in-depth analysis, reports, country profiles, the Policy & Law Tracker, Ask GovTec and the tools.') + `
  <section class="band"><div class="wrap stack" style="gap:18px">
    <div class="grid g3">
      ${[['Read','Daily News Desk, in-depth analysis, Weekly Global Brief, explainers and all reports.'],['Track','Country profiles, Policy & Law Tracker, sector and theme filters.'],['Use','Ask GovTec, readiness self-assessment, Consulting Desk requests and Write for GovTec.']].map(c=>`<div class="card" style="padding:24px"><span class="badge b-official" style="align-self:flex-start">Free</span><h3>${c[0]}</h3><p class="muted">${c[1]}</p></div>`).join('')}
    </div>
    <p class="muted">We will announce any change to access well in advance. Feedback during the beta shapes what comes next.</p>
    <div class="row"><a class="btn" href="#subscribe">Subscribe free</a><a class="btn btn-line" href="#reports">Read the analysis</a></div>
  </div></section>`;
V.subscribe = () => pagehead('Subscribe','Subscribe to GovTec','A free weekly email: new grants, fellowships, jobs and events in digital government, DPI and AI, plus the week’s key developments. Choose your themes and region. We use your email only for this, and every email has a one-click unsubscribe.') + `
  <section class="band"><div class="wrap"><form class="card js-sub" style="padding:26px;gap:18px;max-width:760px">
    <div class="field"><label for="s-email">Email address</label><input id="s-email" type="email" required placeholder="you@organisation.org"></div>
    <div class="field"><span class="lab">Themes</span><div class="grid g2" style="gap:4px">${THEMES.map((t,i)=>`<label class="check"><input type="checkbox" id="s-t${i}" ${i<3?'checked':''}>${esc(t.label)}</label>`).join('')}</div></div>
    <div class="field"><label for="s-reg">Region</label><select id="s-reg"><option>All regions</option>${REGIONS.map(r=>`<option>${r}</option>`).join('')}</select></div>
    <div class="field"><label for="s-freq">What to include</label><select id="s-freq"><option>Grants, jobs, events and news</option><option>Grants and jobs only</option><option>Events only</option></select></div>
    <button class="btn" type="submit" style="align-self:flex-start">Subscribe</button>
  </form></div></section>`;

V.about = () => pagehead('How GovTec works','How GovTec works','Every item is drafted with AI assistance from approved sources and checked against them before it is published. The Editor-in-Chief reviews published items and corrects errors within 24 hours.') + `
  <section class="band"><div class="wrap stack" style="gap:36px">
    <div class="stack prose" style="gap:12px"><h2>Why GovTec exists</h2><p>Information on digital governance is spread across UN agencies, development banks, governments, standards bodies, think tanks and media, in many languages. Most of it is raw news or long reports with no synthesis. DPI, AI, cybersecurity and data protection are covered separately, although governments have to decide on them together. GovTec brings them into one place, sorted by theme, country and use, and covers every country with the same method.</p></div>
    <div class="stack" style="gap:14px"><h2>From source to page</h2>${pipeline()}</div>
    <div class="stack" style="gap:14px"><h2>The agents and their human checks</h2>
      <div class="tablebox"><table><thead><tr><th scope="col">Agent</th><th scope="col">Job</th><th scope="col">Human check</th></tr></thead><tbody>
      ${[['Scout','Monitors approved sources several times a day','Source list reviewed monthly'],['Curator','Removes duplicates, cross-checks, tags by theme, country, sector, type and audience','Daily spot-check'],['Writer','Writes summaries, briefs and report drafts in house style and other languages','Editor reviews after publication'],['Analyst','Builds country profiles, comparisons, scores and charts','Editor review'],['Consultant','Drafts client deliverables from a brief','Senior expert sign-off, always'],['Fact-checker','A second, independent agent checks every claim, number and citation','Flags go to the editor'],['Concierge','Runs Ask GovTec, newsletter personalisation and support','Logged and audited weekly']].map(r=>`<tr><th scope="row">${r[0]}</th><td>${r[1]}</td><td class="muted">${r[2]}</td></tr>`).join('')}
      </tbody></table></div></div>
    <div class="grid g3">
      <div class="card"><span class="badge b-official" style="align-self:flex-start">Official</span><h3>Tier 1</h3><p class="muted">UN agencies, development banks, governments, regulators, gazettes. Can be published on a single source.</p></div>
      <div class="card"><span class="badge b-expert" style="align-self:flex-start">Expert</span><h3>Tier 2</h3><p class="muted">Think tanks, research bodies, universities, journals. Can be published on a single source, with attribution.</p></div>
      <div class="card"><span class="badge b-media" style="align-self:flex-start">Media</span><h3>Tier 3</h3><p class="muted">Established news outlets and trade press. Needs a second independent source, or is labelled "reported by".</p></div>
    </div>
    <div class="stack prose" style="gap:10px"><h2>Editorial rules</h2><ul class="stack" style="margin:0;padding-left:20px;gap:6px"><li>Every item links to its original source. No unsourced numbers.</li><li>AI-generated content is labelled.</li><li>Items go live automatically once they pass the source check; the Editor-in-Chief reviews them after publication.</li><li>Errors are fixed and logged publicly within 24 hours.</li><li>Neutral tone on political topics; claims by governments and partners are attributed, not endorsed.</li></ul></div>
    <div class="grid g2">
      <div class="card"><h3>Governance</h3><p class="muted">Owned and operated by Synapse Consulting. An Editor-in-Chief is accountable for all content. An advisory board of DPI, legal and media experts will review AI performance and ethics each quarter.</p></div>
      <div class="card"><h3>Editor-in-Chief</h3><p class="muted">[Name], [title]. [One-line background in e-governance and DPI.]</p></div>
    </div>
  </div></section>`;

/* Our sources: grouped, linked list with region and sector filters. "Cited in N items" counts news items whose links
   point to the source's website. The proposal form posts to the Netlify "contact" form with its own email subject. */
const hostOf = u => { try { return new URL(u).hostname.replace(/^www\./,''); } catch(e) { return ''; } };
let srcCites = null;
function citeCount(url){
  if (!srcCites) { srcCites = {}; NEWS.forEach(n => (n.links||[]).forEach(l => { const h = hostOf(l[2]); if (h) srcCites[h] = (srcCites[h]||0) + 1; })); }
  const h = hostOf(url); if (!h) return 0;
  return Object.entries(srcCites).reduce((a,[k,v]) => a + (k === h || k.endsWith('.'+h) ? v : 0), 0);
}
V.sources = () => {
  const match = x => (st.srcRegion === 'all' || x.region === st.srcRegion || (st.srcRegion !== 'Global' && x.region === 'Global')) &&
                     (st.srcSector === 'all' || !x.sectors.length || x.sectors.includes(st.srcSector));
  const shown = SOURCES.filter(match);
  const item = x => {
    const n = x.url ? citeCount(x.url) : 0;
    const meta = [x.country || x.region, x.sectors.length ? x.sectors.join(', ') : '', x.note || '', n ? `cited in ${n} news item${n>1?'s':''}` : ''].filter(Boolean).map(esc).join(' · ');
    return `<li style="margin:0">${x.url ? `<a href="${esc(x.url)}" target="_blank" rel="noopener">${esc(x.name)}</a>` : `<b>${esc(x.name)}</b>`}<br><span class="muted" style="font-size:.88rem">${meta}</span></li>`;
  };
  return pagehead('Our sources','Our sources',`GovTec checks these ${SOURCES.length} sources first. Every news item links to its original source, which can also be a national outlet or official site not listed here. The list is reviewed every month, and anyone can propose a new source.`,`<a class="btn" href="#propose-source" data-act="srcpropose">Propose a source</a>`) + `
  <section class="band"><div class="wrap stack" style="gap:14px">
    <div class="row" role="toolbar" aria-label="Filter by region"><button class="chip" data-act="srcregion" data-v="all" aria-pressed="${st.srcRegion==='all'}">All regions</button>${REGIONS.map(r=>`<button class="chip" data-act="srcregion" data-v="${r}" aria-pressed="${st.srcRegion===r}">${r}</button>`).join('')}</div>
    <div class="row" role="toolbar" aria-label="Filter by sector"><button class="chip" data-act="srcsector" data-v="all" aria-pressed="${st.srcSector==='all'}">All sectors</button>${SECTORS.map(x=>`<button class="chip" data-act="srcsector" data-v="${esc(x)}" aria-pressed="${st.srcSector===x}">${esc(x)}</button>`).join('')}</div>
    <p class="muted" style="margin:0">Showing ${shown.length} of ${SOURCES.length} sources${st.srcRegion!=='all'&&st.srcRegion!=='Global'?' (global sources included)':''}. Links last checked ${esc(SOURCES_CHECKED)}; they are checked automatically every month.</p>
    <div class="grid g3">${Object.entries(SOURCE_GROUPS).map(([g,label]) => { const v = shown.filter(x => x.group === g); return v.length ? `<div class="card"><h3>${esc(label)} <span class="muted" style="font-weight:400">${v.length}</span></h3><ul style="margin:0;padding-left:18px" class="stack">${v.map(item).join('')}</ul></div>` : ''; }).join('')}</div>
    <p class="muted">GovTec respects each site's terms and robots.txt, writes short summaries in its own words, links to the original and never republishes full text. Job and opportunity listings come only from free sites, and GovTec never lists tenders.</p>
  </div></section>
  <section class="band" id="propose-source"><div class="wrap layout-side">
    <div class="main stack" style="gap:16px"><form class="card js-source" name="contact" style="padding:26px;gap:16px" novalidate>
      <h2 style="margin:0">Propose a source</h2>
      <input type="hidden" name="form-name" value="contact"><input type="hidden" name="subject" value="GovTec source proposal (%{submissionId})"><input type="hidden" name="topic" value="Propose a source"><input type="hidden" name="message"><p hidden><label>Leave empty <input name="bot-field"></label></p>
      <div class="field"><label for="p-name">Source name</label><input id="p-name" type="text" required></div>
      <div class="field"><label for="p-url">Website</label><input id="p-url" type="url" required placeholder="https://"></div>
      <div class="field"><label for="p-cover">Country, region or sector it covers</label><input id="p-cover" type="text"></div>
      <div class="field"><label for="p-why">Why GovTec should use it</label><textarea id="p-why" placeholder="For example: official data, original reporting, or a free job portal."></textarea></div>
      <div class="field"><label for="p-email">Your email</label><input id="p-email" name="email" type="email" required autocomplete="email"></div>
      <p id="p-err" class="footnote" style="color:var(--warn)" hidden>Please give the source name, a valid website address and your email.</p>
      <button class="btn" id="p-send" type="submit" style="align-self:flex-start">Send proposal</button>
    </form>
    <div id="p-done" class="card" hidden style="background:var(--accent-soft);border-color:transparent"><h3>Proposal sent</h3><p>Thank you. The editors review proposals at the monthly source review.</p></div></div>
    <aside class="card"><h3>What we look for</h3><p class="muted">Original reporting or official information, a clear owner and contact details, regular updates, and free access for readers. Job portals must not charge applicants.</p></aside>
  </div></section>`;
};

V['ai-policy'] = () => pagehead('AI use policy','AI use policy','How GovTec uses AI, and the limits it works within.') + `
  <section class="band"><div class="wrap stack prose" style="gap:14px">
    <p>GovTec uses AI to help collect, summarise and draft content. People stay responsible for what is published.</p>
    <ul class="stack" style="margin:0;padding-left:20px;gap:8px">
      <li>AI tools only draw on approved sources and the verified library.</li>
      <li>A separate fact-checking step checks every claim before an item is published.</li>
      <li>Items are published automatically after the source check. The Editor-in-Chief reviews them and corrects errors within 24 hours.</li>
      <li>Every AI-drafted item says so.</li>
      <li>Ask GovTec answers only from the verified library and cites every source.</li>
      <li>GovTec collects as little personal data as possible and does not use readers' data to train AI models.</li>
    </ul>
  </div></section>`;

V.corrections = () => pagehead('Corrections log','Corrections log','Errors are fixed and logged here within 24 hours of being confirmed.',`<a class="btn" href="#contact">Report a problem</a>`) + `
  <section class="band"><div class="wrap"><div class="tablebox"><table><thead><tr><th scope="col">Date</th><th scope="col">Item</th><th scope="col">What was wrong</th><th scope="col">What changed</th></tr></thead><tbody>
    <tr><td colspan="4" class="muted">No corrections yet.</td></tr>
  </tbody></table></div></div></section>`;

V.contact = () => pagehead('Contact','Contact the editors','Report a problem, propose a source, suggest an event or ask about partnerships.') + `
  <section class="band"><div class="wrap layout-side">
    <div class="main stack" style="gap:16px"><form class="card js-contact" name="contact" style="padding:26px;gap:16px" novalidate>
      <input type="hidden" name="form-name" value="contact"><input type="hidden" name="subject" value="GovTec contact form (%{submissionId})"><p hidden><label>Leave empty <input name="bot-field"></label></p>
      <div class="field"><label for="k-type">Topic</label><select id="k-type" name="topic"><option>Report a problem or error</option><option>Propose a source</option><option>Suggest an event</option><option>Partnership or sponsorship</option><option>Something else</option></select></div>
      <div class="field"><label for="k-email">Your email</label><input id="k-email" name="email" type="email" required autocomplete="email"></div>
      <div class="field"><label for="k-msg">Message</label><textarea id="k-msg" name="message" required placeholder="Include a link to the item or source if relevant."></textarea></div>
      <p id="k-err" class="footnote" style="color:var(--warn)" hidden>Please give a valid email and a message.</p>
      <button class="btn" id="k-send" type="submit" style="align-self:flex-start">Send to the editors</button>
    </form>
    <div id="k-done" class="card" hidden style="background:var(--accent-soft);border-color:transparent"><h3>Message sent</h3><p>Thank you. The editors will reply to your email. Corrections are confirmed and logged within 24 hours.</p></div></div>
    <aside class="card"><h3>Editorial address</h3><p class="mono" style="user-select:all"><a href="mailto:hello@synapseconsulting.services">hello@synapseconsulting.services</a></p><p class="muted">Corrections are confirmed and logged within 24 hours.</p></aside>
  </div></section>`;

function authorLine(w){ return [w.author.role, w.author.org, w.author.country].filter(Boolean).map(esc).join(' \u00b7 '); }
function writeupCard(w){
  return `<a class="card" href="#writeup-${w.id}"><p class="kicker" style="font-size:.76rem">${esc(T[w.theme] ? T[w.theme].label : 'Voices')}</p><h3>${esc(w.title)}</h3><p class="muted" style="font-size:1rem">${esc(w.summary)}</p><p style="font-size:.95rem"><b>${esc(w.author.name)}</b><br><span class="muted">${authorLine(w)}</span></p></a>`;
}
V.voices = () => pagehead('Voices','Voices','Writeups by practitioners, researchers and officials working on digital government. Every piece is reviewed by the editor before it is published.',`<a class="btn" href="#contribute">Write for GovTec</a>`) + `
  <section class="band"><div class="wrap stack" style="gap:20px">
    ${WRITEUPS.length ? `<div class="grid g3">${WRITEUPS.map(writeupCard).join('')}</div>` :
    `<div class="empty stack" style="gap:10px"><h3 style="color:var(--ink)">The first Voices pieces are on their way</h3><p>Do you work on e-governance, DPI, AI or cybersecurity? Share your experience with readers in every region.</p><a class="btn" href="#contribute" style="align-self:flex-start">Submit your writeup</a></div>`}
  </div></section>`;

V.writeup = id => {
  const w = WRITEUPS.find(x => x.id === id);
  if (!w) return V.voices();
  return `<div class="pagehead"><div class="wrap"><p class="crumb"><a href="#home">Home</a> / <a href="#voices">Voices</a></p>
    <p class="kicker">Voices \u00b7 ${esc(T[w.theme] ? T[w.theme].label : '')}</p>
    <h1 style="max-width:26ch">${esc(w.title)}</h1>
    <p class="muted" style="font-size:1.1rem">By <b style="color:var(--ink)">${esc(w.author.name)}</b> \u00b7 ${esc(w.date)}</p></div></div>
  <section class="band"><div class="wrap layout-side">
    <article class="main stack prose" style="gap:18px;font-size:1.1rem">
      <p class="standfirst-lg" style="font-size:1.25rem">${esc(w.summary)}</p>
      ${w.body.map(p => p.startsWith('## ') ? `<h2 style="font-size:1.5rem;margin-top:8px">${esc(p.slice(3))}</h2>` : `<p>${esc(p)}</p>`).join('')}
      <p class="footnote" style="border-top:1px solid var(--line);padding-top:14px">Views expressed are the author\u2019s own. Published after review by the GovTec editor.</p>
    </article>
    <aside class="stack">
      <div class="card" style="background:var(--tint);border-color:transparent">
        <span class="eyebrow">About the writer</span>
        ${w.author.photo ? `<img src="${esc(w.author.photo)}" alt="${esc(w.author.name)}" style="width:96px;height:96px;border-radius:50%;object-fit:cover">` : ''}
        <h3>${esc(w.author.name)}</h3>
        <p class="muted">${authorLine(w)}</p>
        <p>${esc(w.author.bio)}</p>
        ${w.author.link ? `<a href="${esc(w.author.link)}" target="_blank" rel="noopener" style="font-weight:700">Profile \u2192</a>` : ''}
      </div>
      <a class="card" href="#contribute" style="background:var(--accent-soft);border-color:transparent"><h3>Write for GovTec</h3><p>Share your own experience with readers worldwide.</p></a>
    </aside>
  </div></section>`;
};

V.contribute = () => pagehead('Write for GovTec','Write for GovTec','Share your analysis, field experience or policy view on e-governance, DPI, AI, cybersecurity or digital development. The editor reviews every submission; if it is accepted, it is published in Voices with your name and profile.') + `
  <section class="band"><div class="wrap layout-side">
    <div class="main stack" style="gap:20px">
      <form class="card js-writeup" id="writeup-form" style="padding:28px;gap:22px" novalidate enctype="multipart/form-data">
        <input type="hidden" name="form-name" value="writeup">
        <input type="hidden" name="subject" value="New writeup for GovTec (%{submissionId})">
        <p hidden><label>Leave this empty <input name="bot-field"></label></p>

        <fieldset style="border:0;padding:0;margin:0;display:flex;flex-direction:column;gap:14px">
          <legend style="font-size:1.4rem;font-weight:700;margin-bottom:10px">1. About you</legend>
          <div class="grid g2">
            <div class="field"><label for="w-name">Full name *</label><input id="w-name" name="name" type="text" required autocomplete="name"></div>
            <div class="field"><label for="w-email">Email * <span style="text-transform:none;letter-spacing:0;font-weight:400">(not published)</span></label><input id="w-email" name="email" type="email" required autocomplete="email"></div>
            <div class="field"><label for="w-role">Job title or role *</label><input id="w-role" name="role" type="text" required placeholder="e.g. Policy Adviser"></div>
            <div class="field"><label for="w-org">Organisation</label><input id="w-org" name="organisation" type="text" placeholder="Leave blank if independent"></div>
            <div class="field"><label for="w-country">Country *</label><input id="w-country" name="country" type="text" required autocomplete="country-name"></div>
            <div class="field"><label for="w-link">LinkedIn or website</label><input id="w-link" name="link" type="text" placeholder="https://"></div>
          </div>
          <div class="field"><label for="w-bio">Short bio * <span style="text-transform:none;letter-spacing:0;font-weight:400">(up to 80 words, shown with your piece)</span></label><textarea id="w-bio" name="bio" required></textarea></div>
          <div class="field"><label for="w-photo">Photo <span style="text-transform:none;letter-spacing:0;font-weight:400">(optional, JPG or PNG, square works best)</span></label><input id="w-photo" name="photo" type="file" accept="image/jpeg,image/png"></div>
        </fieldset>

        <fieldset style="border:0;padding:0;margin:0;display:flex;flex-direction:column;gap:14px">
          <legend style="font-size:1.4rem;font-weight:700;margin-bottom:10px">2. Your writeup</legend>
          <div class="field"><label for="w-title">Title *</label><input id="w-title" name="title" type="text" required></div>
          <div class="field"><label for="w-theme">Theme *</label><select id="w-theme" name="theme" required>${THEMES.map(t=>`<option value="${t.id}">${esc(t.label)}</option>`).join('')}</select></div>
          <div class="field"><label for="w-summary">Summary * <span style="text-transform:none;letter-spacing:0;font-weight:400">(2\u20133 sentences)</span></label><textarea id="w-summary" name="summary" required></textarea></div>
          <div class="field"><label for="w-file">Attach your writeup * <span style="text-transform:none;letter-spacing:0;font-weight:400">(Word, PDF or text file, under 6 MB)</span></label><input id="w-file" name="writeup_file" type="file" required accept=".doc,.docx,.pdf,.odt,.txt,.rtf"></div>
        </fieldset>

        <div class="stack" style="gap:8px">
          <label class="check"><input type="checkbox" id="w-c1" name="consent_original" value="yes" required>This is my original work, and I have the right to publish it.</label>
          <label class="check"><input type="checkbox" id="w-c2" name="consent_publish" value="yes" required>GovTec may edit it for length and style and publish it with my name, role, organisation, country, bio and photo. My email stays private.</label>
        </div>
        <p id="w-err" class="notice" hidden></p>
        <button class="btn" type="submit" id="w-send" style="align-self:flex-start">Submit for review</button>
      </form>
      <div id="w-done" class="card" hidden style="background:var(--accent-soft);border-color:transparent;padding:28px">
        <h2>Thank you. Your writeup has been received.</h2>
        <p>The editor will review it, usually within 10 working days, and contact you by email. If it is accepted, it will appear in <a href="#voices">Voices</a> with your profile.</p>
      </div>
    </div>
    <aside class="stack">
      <div class="card"><span class="eyebrow">What we publish</span>
        <ul class="stack" style="margin:0;padding-left:18px;gap:8px"><li>Analysis, field lessons and policy views on the eight GovTec themes</li><li>800\u20132,000 words, written for practitioners</li><li>Original work, not published elsewhere</li><li>Claims backed by sources, with links where possible</li></ul></div>
      <div class="card"><span class="eyebrow">How review works</span>
        <ol class="stack" style="margin:0;padding-left:18px;gap:8px"><li>You submit the form.</li><li>The editor reads your piece and may suggest edits.</li><li>If accepted, it is published in Voices with your profile.</li></ol>
        <p class="footnote">We do not publish advertising, product promotion or party-political campaigning.</p></div>
    </aside>
  </div></section>`;



/* ---------- events and funding ---------- */
const EVENTS = window.DV_EVENTS || [], FUNDING = window.DV_FUNDING || [], FUNDNEWS = window.DV_FUNDNEWS || [];
const todayDhaka = () => new Date(Date.now() + 6 * 3600e3).toISOString().slice(0, 10);
const MON = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
st.evRegion = st.evRegion || 'all'; st.evTheme = st.evTheme || 'all'; st.evType = st.evType || 'all';
const EVTYPES = ['Conference','Summit','Forum','Workshop','Seminar','Webinar','Training','Expo'];
function evGroups(){
  const t = todayDhaka();
  const up = EVENTS.filter(e => e.start && (e.end || e.start) >= t).sort((a, b) => a.start.localeCompare(b.start));
  const tba = EVENTS.filter(e => !e.start);
  const past = EVENTS.filter(e => e.start && (e.end || e.start) < t).sort((a, b) => b.start.localeCompare(a.start));
  return {up, tba, past};
}
function evDate(e){
  if (!e.start) return `<div class="evdate tba"><b>TBA</b><span>dates</span></div>`;
  const [y, m, d] = e.start.split('-');
  return `<div class="evdate"><b>${+d}</b><span>${MON[+m - 1]} ${y}</span></div>`;
}
function evCard(e, compact){
  const live = e.start && e.start <= todayDhaka() && (e.end || e.start) >= todayDhaka();
  return `<article class="evcard">${evDate(e)}<div class="stack" style="gap:6px;min-width:0">
    <div class="row" style="gap:6px">${live ? '<span class="badge b-media">Happening now</span>' : ''}<span class="badge b-official">${esc(e.type || 'Event')}</span><span class="badge b-plain">${esc(T[e.theme] ? T[e.theme].code : '')}</span><span class="badge b-plain">${esc(e.sector)}</span><span class="badge b-plain">${esc(e.format)}</span></div>
    <h3 style="margin:0"><a href="${esc(e.url)}" target="_blank" rel="noopener">${esc(e.title)}</a></h3>
    <p class="mono muted" style="margin:0">${esc(e.dateText)} · ${esc(e.city === e.country ? e.city : e.city + ', ' + e.country)}</p>
    ${compact ? '' : `<p style="margin:0">${esc(e.organiser)}</p>${e.note ? `<p class="muted" style="margin:0">${esc(e.note)}</p>` : ''}<p class="footnote" style="margin:0">Cost: ${esc(e.cost)} · Source: <a href="${esc(e.source[2])}" target="_blank" rel="noopener">${esc(e.source[1])}</a> · checked ${esc(e.checked)}</p>`}
  </div></article>`;
}
V.events = () => {
  const g = evGroups();
  const f = e => (st.evRegion === 'all' || e.region === st.evRegion) && (st.evTheme === 'all' || e.theme === st.evTheme) && (st.evType === 'all' || e.type === st.evType);
  const types = EVTYPES.filter(t => EVENTS.some(e => e.type === t));
  const regions = ['Africa','Americas','Asia-Pacific','Europe','Middle East','Global','Online'].filter(r => EVENTS.some(e => e.region === r));
  const sec = (title, list, empty) => `<div class="stack" style="gap:12px"><h2>${title}</h2>${list.length ? list.map(e => evCard(e)).join('') : `<p class="muted">${empty}</p>`}</div>`;
  return pagehead('Events','Events','Conferences, summits, forums, workshops, seminars and webinars around the world on e-governance, digital public infrastructure, AI, cybersecurity, fintech and digital sectors. Every date is checked against the organiser or a published source.') + `
  <section class="band"><div class="wrap stack" style="gap:26px">
    <div class="row" style="gap:8px;align-items:center">
      <div class="row" role="toolbar" aria-label="Region"><button class="chip" data-act="evregion" data-v="all" aria-pressed="${st.evRegion==='all'}">All regions</button>${regions.map(r => `<button class="chip" data-act="evregion" data-v="${r}" aria-pressed="${st.evRegion===r}">${r}</button>`).join('')}</div>
      <div class="field" style="margin-left:auto;min-width:220px"><label for="evt">Theme</label><select id="evt" data-change="evTheme"><option value="all">All themes</option>${THEMES.map(t => `<option value="${t.id}" ${st.evTheme===t.id?'selected':''}>${esc(t.label)}</option>`).join('')}</select></div>
    </div>
    <div class="row" role="toolbar" aria-label="Type of event"><button class="chip" data-act="evtype" data-v="all" aria-pressed="${st.evType==='all'}">All types</button>${types.map(t => `<button class="chip" data-act="evtype" data-v="${t}" aria-pressed="${st.evType===t}">${t}s</button>`).join('')}</div>
    ${sec('Upcoming', g.up.filter(f), 'No upcoming events match these filters.')}
    ${g.tba.filter(f).length ? sec('Dates to be announced', g.tba.filter(f), '') : ''}
    ${g.past.filter(f).length ? sec('Recently held', g.past.filter(f).slice(0, 8), '') : ''}
    <p class="muted">Know an event we should list? <a href="#contact">Send it to us</a> with a link to the organiser’s page. Looking for money rather than meetings? See <a href="#funding">Funding</a>.</p>
  </div></section>`;
};
function daysLeft(iso){ return Math.ceil((new Date(iso) - Date.now()) / 86400e3); }
function fundCard(x, compact){
  const dl = daysLeft(x.close);
  return `<article class="card fundcard">
    <div class="row" style="gap:6px;justify-content:space-between"><div class="row" style="gap:6px"><span class="badge b-official">${esc(x.kind)}</span><span class="badge b-plain">${esc(T[x.theme] ? T[x.theme].code : '')}</span></div><span class="badge ${dl <= 7 ? 'b-media' : 'b-plain'}">${dl <= 0 ? 'Closes today' : 'Closes in ' + dl + (dl === 1 ? ' day' : ' days')}</span></div>
    <h3 style="margin:0"><a href="${esc(x.url)}" target="_blank" rel="noopener">${esc(x.title)}</a></h3>
    <p class="mono muted" style="margin:0">${esc(x.funder)}</p>
    ${compact ? `<p style="margin:0"><b>${esc(x.amount || x.duration || x.where)}</b></p>` : `
    <p style="margin:0">${esc(x.summary)}</p>
    <dl class="fundmeta">${x.amount ? `<dt>Amount</dt><dd>${esc(x.amount)}</dd>` : ''}${x.duration ? `<dt>Duration</dt><dd>${esc(x.duration)}</dd>` : ''}<dt>Who can apply</dt><dd>${esc(x.who)}</dd><dt>Where</dt><dd>${esc(x.where)}</dd><dt>Deadline</dt><dd>${esc(x.closeText)}</dd></dl>
    <p class="footnote" style="margin:0">Checked ${esc(x.checked)} · Always confirm details on the organisation’s page before applying.</p>`}
  </article>`;
}
const openFunding = () => FUNDING.filter(x => new Date(x.close) > Date.now()).sort((a, b) => a.close.localeCompare(b.close));
const KINDS = ['Grant','Fellowship','Scholarship','Award or prize','Incubator or accelerator','Call for proposals','Call for papers or speakers','Training','Job','Consultancy','Internship'];
st.fKind = st.fKind || 'all';
V.funding = () => {
  const all = openFunding(), kinds = KINDS.filter(k => all.some(x => x.kind === k));
  const open = all.filter(x => st.fKind === 'all' || x.kind === st.fKind);
  const fn = FUNDNEWS.map(id => NEWS.find(n => n.id === id)).filter(Boolean);
  return pagehead('Funding','Grants and opportunities','Grants, fellowships, scholarships, awards, calls for proposals and speakers, trainings, jobs and consultancies for people and organisations working on digital government, DPI, AI, data, cybersecurity and digital sectors worldwide, with the latest money committed to digital programmes.') + `
  <section class="band"><div class="wrap stack" style="gap:26px">
    <div class="row" role="toolbar" aria-label="Type of opportunity"><button class="chip" data-act="fkind" data-v="all" aria-pressed="${st.fKind==='all'}">All</button>${kinds.map(k => `<button class="chip" data-act="fkind" data-v="${k}" aria-pressed="${st.fKind===k}">${k}</button>`).join('')}</div>
    <div class="stack" style="gap:12px"><h2>Open now, closing soonest first</h2>${open.length ? `<div class="grid g2">${open.map(x => fundCard(x)).join('')}</div>` : '<p class="muted">Nothing open in this category right now. New opportunities are added every day.</p>'}</div>
    ${fn.length ? `<div class="stack" style="gap:12px"><h2>Money for digital programmes</h2><p class="muted" style="margin-top:-6px">Recent loans, grants and budgets for digital ID, payments, AI and digital services, from the News Desk.</p><div class="card" style="padding:4px 22px">${fn.map(newsRow).join('')}</div></div>` : ''}
    
  </div></section>`;
};
function homeEventsFunding(){
  const up = evGroups().up.slice(0, 3), open = openFunding().slice(0, 3);
  if (!up.length && !open.length) return '';
  return `<section class="band" style="padding-top:36px"><div class="wrap"><div class="grid g2">
    <div class="stack" style="gap:10px"><div class="head-row"><h2>Upcoming events</h2><a href="#events" style="font-weight:700">All events →</a></div>${up.map(e => evCard(e, true)).join('') || '<p class="muted">No upcoming events listed.</p>'}</div>
    <div class="stack" style="gap:10px"><div class="head-row"><h2>Grants and opportunities</h2><a href="#funding" style="font-weight:700">All opportunities →</a></div>${open.map(x => fundCard(x, true)).join('') || '<p class="muted">No open calls right now.</p>'}</div>
  </div></div></section>`;
}

/* ---------- site statistics ---------- */
let lastTracked = null, firstHit = true;
function track(name, param){
  if (!/pages\.dev$|digivern\.|govtec\.org$/.test(location.hostname) || name === 'stats') return;
  const path = (param ? name + '-' + param : name).toLowerCase().slice(0, 60);
  if (path === lastTracked) return; lastTracked = path;
  let v = 0;
  try { if (!sessionStorage.getItem('dv-visit')) { sessionStorage.setItem('dv-visit', '1'); v = 1; } } catch (e) { v = firstHit ? 1 : 0; }
  firstHit = false;
  let r = '';
  if (v) {
    try { const u = new URL(document.referrer); if (u.hostname !== location.hostname) r = u.hostname.replace(/^www\./, ''); } catch (e) {}
    const utm = new URLSearchParams(location.search).get('utm_source'); if (utm) r = utm.toLowerCase().replace(/[^a-z0-9.-]/g, '').slice(0, 60);
  }
  try { navigator.sendBeacon('/api/hit', new Blob([JSON.stringify({ p: path, r, v })], { type: 'application/json' })); } catch (e) {}
}
const SECTION = {home:'Home page',news:'News Desk',reports:'Analysis & Reports',countries:'Countries',tracker:'Policy & Law Tracker',voices:'Voices',contribute:'Write for GovTec',ask:'Ask GovTec',consulting:'Consulting Desk',learn:'Learn',subscribe:'Subscribe',premium:'Beta access',about:'About',sources:'Our sources','ai-policy':'How GovTec works',readiness:'Readiness self-assessment',focus:'Monthly Focus',events:'Events',funding:'Funding'};
function pageInfo(path){
  const m = path.match(/^(story|analysis|report|writeup|country)-(.+)$/);
  if (m) {
    const [_, k, id] = m;
    if (k==='story') { const n = NEWS.find(x=>x.id===id); return ['News', n ? n.title : id, '#'+path]; }
    if (k==='analysis') { const x = ANALYSES.find(y=>y.id===id); return ['Analysis', x ? x.title : id, '#'+path]; }
    if (k==='report') { const x = REPORTS.find(y=>y.id===id); return ['Report', x ? x.title : id, '#'+path]; }
    if (k==='writeup') { const x = WRITEUPS.find(y=>y.id===id); return ['Voices', x ? x.title + (x.author ? ' — ' + x.author.name : '') : id, '#'+path]; }
    if (k==='country') { const x = COUNTRIES.find(y=>y.id===id); return ['Country', x ? x.name : id, '#'+path]; }
  }
  const f = path.match(/^focus-(country|sector)(?:-(\d{4}-\d{2}))?$/);
  if (f && FOCUS.length) { const mo = focusMonth(f[2]); return ['Monthly Focus', (f[1]==='country' ? 'Country of the Month: ' + mo.country.name : 'Sector of the Month: ' + mo.sector.name) + ' (' + mo.label + ')', '#'+path]; }
  return ['Section', SECTION[path] || path, '#'+path];
}
const countryName = c => { if (!c) return 'Unknown'; try { return new Intl.DisplayNames(['en'], {type:'region'}).of(c); } catch (e) { return c; } };
st.statDays = st.statDays || 30;
V.stats = () => pagehead('Site statistics','Site statistics','How many people visit GovTec, what they read and where they come from. This counter uses no cookies and stores no personal data.') + `
  <section class="band"><div class="wrap stack" style="gap:22px">
    <div class="row" role="toolbar" aria-label="Period">${[[7,'Last 7 days'],[30,'Last 30 days'],[90,'Last 90 days'],[3650,'All time']].map(d=>`<button class="chip" data-act="statdays" data-v="${d[0]}" aria-pressed="${st.statDays==d[0]}">${d[1]}</button>`).join('')}</div>
    <div id="statbox"><p class="muted">Loading statistics…</p></div>
  </div></section>`;
function statList(title, rows, cols){
  if (!rows.length) return `<div class="card"><h3>${title}</h3><p class="muted">No data yet.</p></div>`;
  const max = Math.max(...rows.map(r=>r.n), 1);
  return `<div class="card"><h3>${title}</h3><div class="bars">${rows.map(r=>`<div class="brow"><span class="bl">${r.link?`<a href="${r.link}">${esc(r.label)}</a>`:esc(r.label)}${r.tag?` <span class="muted" style="font-size:.85rem">· ${esc(r.tag)}</span>`:''}</span><div class="bline"><div class="bt"><div class="bf" style="width:${Math.max(100*r.n/max,2).toFixed(1)}%"></div></div><span class="bv">${r.n.toLocaleString('en-GB')}</span></div></div>`).join('')}</div>${cols?`<p class="footnote">${cols}</p>`:''}</div>`;
}
function loadStats(){
  const box = $('#statbox'); if (!box) return;
  fetch('/api/stats?days=' + st.statDays, {cache:'no-store'}).then(r => r.json()).then(d => {
    if (d.error) throw new Error(d.error);
    const t = d.total, visits = +t.visits || 0, views = +t.views || 0;
    const items = d.pages.map(p => { const [k, label, link] = pageInfo(p.path); return {k, label, link, n:+p.views}; });
    const pick = k => items.filter(i => i.k === k).slice(0, 10);
    const peak = d.daily.reduce((m, x) => (+x.visits > (m ? +m.visits : -1) ? x : m), null);
    const dmax = Math.max(...d.daily.map(x => +x.views), 1);
    const direct = d.refs.find(r => !r.ref);
    box.innerHTML = `
      <div class="keynums">
        <div class="keynum"><b>${visits.toLocaleString('en-GB')}</b><span>visits</span></div>
        <div class="keynum"><b>${views.toLocaleString('en-GB')}</b><span>pages read</span></div>
        <div class="keynum"><b>${visits ? (views / visits).toFixed(1) : '0'}</b><span>pages per visit</span></div>
        <div class="keynum"><b>${(+d.allTime.visits || 0).toLocaleString('en-GB')}</b><span>visits since counting began${d.allTime.since ? ' (' + d.allTime.since + ')' : ''}</span></div>
      </div>
      <div class="card"><h3>Daily visits and pages read</h3>${d.daily.length ? `<div class="daychart">${d.daily.map(x => `<div class="dc" title="${x.day}: ${x.visits} visits, ${x.views} pages"><div class="dcb" style="height:${(100 * x.views / dmax).toFixed(1)}%"><div class="dcv" style="height:${x.views ? (100 * x.visits / x.views).toFixed(1) : 0}%"></div></div><span>${x.day.slice(8)}</span></div>`).join('')}</div><p class="footnote"><span class="sw-a"></span> pages read · <span class="sw-b"></span> visits${peak ? ' · Busiest day: ' + peak.day + ' (' + peak.visits + ' visits)' : ''}</p>` : '<p class="muted">No data yet.</p>'}</div>
      <div class="grid g2">
        ${statList('Most read news', pick('News'))}
        ${statList('Most read analysis and reports', items.filter(i => i.k === 'Analysis' || i.k === 'Report').slice(0, 10))}
        ${statList('Most read writeups (Voices)', pick('Voices'))}
        ${statList('Most viewed countries', pick('Country'))}
        ${statList('Where visitors come from', d.refs.filter(r => r.ref).slice(0, 12).map(r => ({label: r.ref, n: +r.visits})), direct ? `${(+direct.visits).toLocaleString('en-GB')} visits came directly (typed address, bookmark, app or private link).` : '')}
        ${statList('Visitors by country', d.countries.filter(c => +c.visits).slice(0, 12).map(c => ({label: countryName(c.country), n: +c.visits})))}
        ${statList('Sections', pick('Section'))}
        ${statList('Devices', d.devices.map(x => ({label: x.device === 'mobile' ? 'Phone or tablet' : 'Computer', n: +x.visits})))}
      </div>
      <p class="footnote">A visit is counted once per browser tab session. Pages read counts every page opened. Search engines and bots are excluded. This counter uses no cookies and stores no IP addresses or personal data. Separately, the site uses Google Analytics, which sets its own cookies.</p>`;
  }).catch(() => { box.innerHTML = '<p class="notice">Statistics are not available right now. Please try again later.</p>'; });
}

/* ---------- monthly focus ---------- */
const FOCUS = (window.DV_FOCUS && window.DV_FOCUS.MONTHS) || [];
const focusMonth = key => FOCUS.find(m => m.key === key) || FOCUS[0];
const flagImg = (iso2, name, w) => `<img class="flag" src="https://flagcdn.com/w320/${esc(iso2)}.png" srcset="https://flagcdn.com/w640/${esc(iso2)}.png 2x" width="${w}" height="${Math.round(w*2/3)}" alt="Flag of ${esc(name)}" loading="lazy">`;
const SECTOR_ICONS = {pay:`<svg class="sector-ico" viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="31" fill="var(--accent-soft)"/><rect x="14" y="20" width="36" height="24" rx="4" stroke="var(--accent)" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M14 28h36" stroke="var(--accent)" stroke-width="4"/><path d="M20 38h10" stroke="var(--red)" stroke-width="3" fill="none" stroke-linecap="round"/></svg>`,edu:`<svg class="sector-ico" viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="31" fill="var(--accent-soft)"/><path d="M10 26l22-10 22 10-22 10z" stroke="var(--accent)" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M20 31v10c6 5 18 5 24 0V31" stroke="var(--accent)" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M52 27v12" stroke="var(--red)" stroke-width="3" fill="none" stroke-linecap="round"/></svg>`,energy:`<svg class="sector-ico" viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="31" fill="var(--accent-soft)"/><path d="M35 12L20 35h11l-3 17 16-24H33z" stroke="var(--accent)" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M16 52h32" stroke="var(--red)" stroke-width="3" fill="none" stroke-linecap="round"/></svg>`,gov:`<svg class="sector-ico" viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="31" fill="var(--accent-soft)"/><path d="M12 26L32 14l20 12z" stroke="var(--accent)" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M18 30v14M27 30v14M37 30v14M46 30v14" stroke="var(--accent)" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M12 50h40" stroke="var(--red)" stroke-width="3" fill="none" stroke-linecap="round"/></svg>`,health:`<svg class="sector-ico" viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="31" fill="var(--accent-soft)"/><path d="M27 14h10v13h13v10H37v13H27V37H14V27h13z" stroke="var(--accent)" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M18 54h28" stroke="var(--red)" stroke-width="3" fill="none" stroke-linecap="round"/></svg>`,social:`<svg class="sector-ico" viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="31" fill="var(--accent-soft)"/><circle cx="24" cy="24" r="6" stroke="var(--accent)" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle cx="41" cy="24" r="6" stroke="var(--accent)" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M13 46c1-8 6-12 11-12s10 4 11 12M30 46c1-8 6-12 11-12s10 4 11 12" stroke="var(--accent)" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M18 52h28" stroke="var(--red)" stroke-width="3" fill="none" stroke-linecap="round"/></svg>`,telecom:`<svg class="sector-ico" viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="31" fill="var(--accent-soft)"/><path d="M32 26v24M24 50h16" stroke="var(--accent)" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M24 18a11 11 0 0 0 0 16M40 18a11 11 0 0 1 0 16" stroke="var(--accent)" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M18 12a20 20 0 0 0 0 28M46 12a20 20 0 0 1 0 28" stroke="var(--red)" stroke-width="3" fill="none" stroke-linecap="round"/><circle cx="32" cy="26" r="3" fill="var(--accent)"/></svg>`,trade:`<svg class="sector-ico" viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="31" fill="var(--accent-soft)"/><path d="M14 24h36l-4 22H18z" stroke="var(--accent)" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M24 24v-6a8 8 0 0 1 16 0v6" stroke="var(--accent)" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M24 34h16" stroke="var(--red)" stroke-width="3" fill="none" stroke-linecap="round"/></svg>`};
const sectorIcon = (icon) => SECTOR_ICONS[icon] || `<svg class="sector-ico" viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="31" fill="var(--accent-soft)"/><path d="M32 52V24" stroke="var(--accent)" stroke-width="3" stroke-linecap="round" fill="none"/><path d="M32 34c-9 0-14-6-14-14 8 0 14 5 14 14zM32 30c0-9 6-15 15-15 0 9-6 15-15 15z" fill="var(--accent)"/><path d="M18 52h28" stroke="var(--red)" stroke-width="3" stroke-linecap="round"/></svg>`;
function focusSources(list, key){
  return `<ol class="srclist">${list.map((s,i)=>`<li id="src-${key}-${i+1}"><a href="${esc(s[2])}" target="_blank" rel="noopener">${esc(s[0])}</a> <span class="muted">${esc(s[1])}</span></li>`).join('')}</ol>`;
}
function focusNews(items, empty){
  return items.length ? `<div class="stack" style="gap:0">${items.map(n=>`<div class="row" style="gap:14px;padding:10px 0;border-top:1px solid var(--line)"><span class="mono" style="color:var(--accent);min-width:110px">${esc(n.date).toUpperCase()}</span><a href="#story-${n.id}" style="flex:1 1 300px;font-weight:600">${esc(n.title)}</a></div>`).join('')}</div>` : `<p class="muted">${empty}</p>`;
}
function focusVoices(list, key, hash){
  const VST = {support:['Supportive','imp-pos'],concern:['Concerned','imp-neg'],mixed:['Mixed','imp-mix']};
  return `<div class="impact">${list.map(v => `<figure class="imp ${(VST[v.stance]||VST.mixed)[1]}" style="margin:0"><div class="row" style="justify-content:space-between;gap:8px"><b>${esc(v.who)}</b><span class="imp-tag">${esc(v.group)} · ${(VST[v.stance]||VST.mixed)[0]}</span></div><blockquote style="margin:0">${citeText(v.view + ' [' + v.c + ']', key, hash)}</blockquote></figure>`).join('')}</div>`;
}
function focusArchive(cur){
  const past = FOCUS.filter(m => m !== cur);
  return `<div class="card"><span class="eyebrow">Past focus months</span>${past.length ? past.map(m=>`<div class="stack" style="gap:2px"><b>${esc(m.label)}</b><span><a href="#focus-country-${m.key}">${esc(m.country.name)}</a> · <a href="#focus-sector-${m.key}">${esc(m.sector.name)}</a></span></div>`).join('') : '<p class="muted">This is the first focus month. Earlier months will be kept here, so you can come back to any country or sector.</p>'}</div>`;
}

V.focus = param => {
  if (!FOCUS.length) return V.home();
  const mm = (param || '').match(/^(country|sector)(?:-(\d{4}-\d{2}))?$/);
  if (mm) return mm[1] === 'country' ? focusCountry(focusMonth(mm[2])) : focusSector(focusMonth(mm[2]));
  const m = FOCUS[0], c = m.country, x = m.sector;
  const cNews = SORTED.filter(n => n.country === c.id), sNews = SORTED.filter(n => inSec(n, x.tag));
  return pagehead('Monthly Focus', 'Monthly Focus · ' + esc(m.label), 'Each month GovTec picks one country and one sector and covers them in more depth: more news, a fuller profile, analysis, what people say and what to watch. The rest of the site keeps its global coverage.') + `
  <section class="band"><div class="wrap layout-side">
    <div class="main stack" style="gap:22px">
      <div class="grid g2">
        <a class="card focus-card" href="#focus-country"><span class="eyebrow" style="color:var(--red)">Country of the Month</span>
          <div class="row" style="gap:16px;align-items:center">${flagImg(c.iso2, c.name, 84)}<div class="stack" style="gap:2px"><h2 style="margin:0">${esc(c.name)}</h2><span class="mono muted">${esc(c.region).toUpperCase()} · CAPITAL ${esc(c.capital).toUpperCase()}</span></div></div>
          <p class="muted">${esc(c.standfirst)}</p><span class="row" style="gap:6px;margin-top:auto"><span class="badge b-plain">${cNews.length} news items</span><span class="badge b-plain">${c.sources.length} sources</span></span><b>Read the ${esc(c.name)} focus →</b></a>
        <a class="card focus-card" href="#focus-sector"><span class="eyebrow" style="color:var(--red)">Sector of the Month</span>
          <div class="row" style="gap:16px;align-items:center">${sectorIcon(x.icon)}<div class="stack" style="gap:2px"><h2 style="margin:0">${esc(x.name)}</h2><span class="mono muted">GLOBAL COVERAGE</span></div></div>
          <p class="muted">${esc(x.standfirst)}</p><span class="row" style="gap:6px;margin-top:auto"><span class="badge b-plain">${sNews.length} news items</span><span class="badge b-plain">${x.sources.length} sources</span></span><b>Read the ${esc(x.name)} focus →</b></a>
      </div>
      <div class="how"><span class="eyebrow">How the Monthly Focus works</span><p>A new country and a new sector are chosen on the first day of each month. During the month the daily update searches more widely for them, including the country’s own news outlets and official sites, and adds more items, profile updates and analysis. Every figure links to a numbered source. At the end of the month the pages stay online in the archive.</p></div>
    </div>
    <aside class="stack">${focusArchive(m)}<div class="card"><h3>Write about ${esc(c.name)} or ${esc(x.name.toLowerCase())}</h3><p class="muted">Practitioners can submit a writeup for the editor to review.</p><a class="btn" href="#contribute" style="align-self:flex-start">Submit a writeup</a></div></aside>
  </div></section>`;
};

function focusCountry(m){
  const c = m.country, key = 'fc' + m.key.replace('-',''), hash = 'focus-country' + (m === FOCUS[0] ? '' : '-' + m.key);
  const cur = m === FOCUS[0];
  const p = PROFILES[c.id];
  const ST = {op:['Operational','b-official'],part:['In rollout','b-media'],law:['Law in force','b-expert'],ver:['To verify','b-plain']};
  const IST = {'done':['Done','b-official'],'on track':['On track','b-official'],'delayed':['Delayed','b-media'],'not started':['Not started','b-plain'],'unclear':['Unclear','b-plain']};
  const news = SORTED.filter(n => n.country === c.id);
  const [w,s,e,nn] = c.bbox;
  const map = `https://www.openstreetmap.org/export/embed.html?bbox=${w}%2C${s}%2C${e}%2C${nn}&layer=mapnik&marker=${c.lat}%2C${c.lon}`;
  const big = `https://www.openstreetmap.org/?mlat=${c.lat}&mlon=${c.lon}#map=7/${c.lat}/${c.lon}`;
  const nav = [['f-overview','Overview'],['f-map','Map and facts'],['f-numbers','In numbers'],p&&['f-blocks','Digital building blocks'],['f-policy','Policy and law'],['f-impl','Implementation'],['f-voices','What people say'],['f-news','News this month'],['f-watch','What to watch'],['f-sources','Sources']].filter(Boolean);
  return `<div class="pagehead focus-head"><div class="wrap"><p class="crumb"><a href="#home">Home</a> / <a href="#focus">Monthly Focus</a> / ${esc(c.name)}</p>
    <div class="row" style="gap:22px;align-items:center">${flagImg(c.iso2, c.name, 132)}
      <div class="stack" style="gap:8px;flex:1 1 380px;min-width:0"><span class="eyebrow" style="color:var(--red)">Country of the Month · ${esc(m.label)}</span><h1>${esc(c.name)}</h1></div></div>
    <p class="focus-lede">${esc(c.standfirst)}</p>
    <p class="mono muted">${cur?'UPDATED THROUGH THE MONTH · LAST UPDATE '+esc(UPDATED).toUpperCase():'ARCHIVED FOCUS · '+esc(m.label).toUpperCase()} · ${c.sources.length} SOURCES</p>
    <div class="row"><a class="btn btn-line" href="#country-${c.id}">Standard country profile</a><a class="btn btn-line" href="#focus-sector${cur?'':'-'+m.key}">Sector of the Month: ${esc(m.sector.name)}</a></div></div></div>
  <section class="band" style="padding-bottom:0"><div class="wrap"><div class="keynums">${c.keynums.map(k=>`<div class="keynum"><b>${esc(k.v)}</b><span>${citeText(k.l+' ['+k.c+']',key,hash)}</span></div>`).join('')}</div></div></section>
  <section class="band"><div class="wrap layout-side">
    <article class="main stack analysis" style="gap:22px;font-size:1.05rem">
      <div id="f-overview" class="stack" style="gap:14px">${c.body.slice(0,1).map(b=>`<h2>${esc(b.h)}</h2>${b.p.map(t=>`<p>${citeText(t,key,hash)}</p>`).join('')}`).join('')}</div>

      <h2 id="f-map">Map and key facts</h2>
      <div class="mapfacts">
        <figure class="mapbox"><iframe title="Map of ${esc(c.name)} with a marker on ${esc(c.capital)}" src="${map}" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>
          <figcaption class="footnote">Marker: ${esc(c.capital)} (${c.lat.toFixed(2)}, ${c.lon.toFixed(2)}). Map © ${ext('https://www.openstreetmap.org/copyright','OpenStreetMap contributors')} · ${ext(big,'View larger map')}</figcaption></figure>
        <dl class="facts">${c.facts.map(f=>`<div><dt>${esc(f[0])}</dt><dd>${citeText(f[1],key,hash)}</dd></div>`).join('')}</dl>
      </div>
      <p class="footnote">${esc(c.factsNote)}</p>

      <h2 id="f-numbers">In numbers</h2>
      ${c.infographic?infographicBlock(c.infographic,key,hash):''}
      ${c.charts.map(ch=>chartBlock(ch,key,hash)).join('')}

      ${c.body.slice(1).map(b=>`<h2>${esc(b.h)}</h2>${b.p.map(t=>`<p>${citeText(t,key,hash)}</p>`).join('')}`).join('')}

      ${p?`<h2 id="f-blocks">Digital building blocks</h2><div class="tablebox"><table><thead><tr><th scope="col">Building block</th><th scope="col">System or institution</th><th scope="col">Status</th></tr></thead><tbody>
        ${p.rows.map(r=>`<tr><th scope="row" style="font-weight:600">${esc(r[0])}</th><td data-l="System">${esc(r[1])}</td><td data-l="Status"><span class="badge ${ST[r[2]][1]}">${ST[r[2]][0]}</span></td></tr>`).join('')}</tbody></table></div>
        <p class="footnote">From the ${ext('#country-'+c.id, esc(c.name)+' country profile')}, which uses the same template as every GovTec profile.</p>`:''}

      <h2 id="f-policy">Policy and legal framework</h2>
      ${tableBlock({cols:['Instrument','Year','What it does','Status'], rows:c.policy.rows}, key).replace(/href="#analysis-[^"]*"/g,`href="#${hash}"`)}

      <h2 id="f-impl">Implementation status</h2>
      <div class="tablebox"><table><thead><tr><th scope="col">Milestone</th><th scope="col">Date or target</th><th scope="col">Status</th><th scope="col">Evidence</th></tr></thead><tbody>${c.implementation.rows.map(r=>`<tr><th scope="row" style="font-weight:700">${citeText(r[0],key,hash)}</th><td data-l="Date or target">${citeText(r[1],key,hash)}</td><td data-l="Status"><span class="badge ${(IST[r[2]]||IST.unclear)[1]}">${(IST[r[2]]||IST.unclear)[0]}</span></td><td data-l="Evidence">${citeText(r[3],key,hash)}</td></tr>`).join('')}</tbody></table></div>

      <h2 id="f-voices">What people say</h2>
      <p class="muted" style="margin-top:-8px">Views from government, Parliament, experts and civil society, as reported in the sources.</p>
      ${focusVoices(c.voices,key,hash)}

      <h2 id="f-news">${esc(c.name)} in the News Desk</h2>
      ${focusNews(news, 'No items yet this month.')}

      <h2 id="f-watch">What to watch</h2>
      <ul class="stack" style="margin:0;padding-left:20px;gap:8px">${c.watch.map(t=>`<li>${citeText(t,key,hash)}</li>`).join('')}</ul>

      <h2 id="f-sources">Sources</h2>
      ${focusSources(c.sources,key)}
      <div class="how"><span class="eyebrow">How this was made</span><p>Every figure links to a numbered source, including ${esc(c.name)}’s own news outlets and official sites. The assessment is GovTec’s own analysis. Corrections are logged within 24 hours.</p></div>
    </article>
    <aside class="stack">
      <div class="card toc"><span class="eyebrow">On this page</span>${nav.map(n=>`<a href="#${hash}" data-act="jump" data-v="${n[0]}">${n[1]}</a>`).join('')}</div>
      ${focusArchive(m)}
      <div class="card"><h3>Know ${esc(c.name)} well?</h3><p class="muted">Send a correction with a source, or submit a writeup about ${esc(c.name)} for the editor to review.</p><a class="btn" href="#contribute" style="align-self:flex-start">Write for GovTec</a></div>
    </aside>
  </div></section>`;
}

function focusSector(m){
  const x = m.sector, key = 'fs' + m.key.replace('-',''), hash = 'focus-sector' + (m === FOCUS[0] ? '' : '-' + m.key);
  const cur = m === FOCUS[0];
  const news = SORTED.filter(n => inSec(n, x.tag));
  const nav = [['f-overview','Overview'],['f-tracker',x.tracker.title],['f-news','News this month'],['f-watch','What to watch'],['f-sources','Sources']];
  return `<div class="pagehead focus-head"><div class="wrap"><p class="crumb"><a href="#home">Home</a> / <a href="#focus">Monthly Focus</a> / ${esc(x.name)}</p>
    <div class="row" style="gap:22px;align-items:center">${sectorIcon(x.icon)}<div class="stack" style="gap:8px;flex:1 1 380px;min-width:0"><span class="eyebrow" style="color:var(--red)">Sector of the Month · ${esc(m.label)}</span><h1>${esc(x.name)}</h1></div></div>
    <p class="focus-lede">${esc(x.standfirst)}</p>
    <p class="mono muted">${cur?'GLOBAL COVERAGE · LAST UPDATE '+esc(UPDATED).toUpperCase():'ARCHIVED FOCUS · '+esc(m.label).toUpperCase()} · ${x.sources.length} SOURCES</p>
    <div class="row"><a class="btn btn-line" href="#news" data-act="gosector" data-v="${esc(x.tag)}">All ${esc(x.tag.toLowerCase())} news</a><a class="btn btn-line" href="#focus-country${cur?'':'-'+m.key}">Country of the Month: ${esc(m.country.name)}</a></div></div></div>
  <section class="band" style="padding-bottom:0"><div class="wrap"><div class="keynums">${x.keynums.map(k=>`<div class="keynum"><b>${esc(k.v)}</b><span>${citeText(k.l+' ['+k.c+']',key,hash)}</span></div>`).join('')}</div></div></section>
  <section class="band"><div class="wrap layout-side">
    <article class="main stack analysis" style="gap:22px;font-size:1.05rem">
      ${x.infographic?infographicBlock(x.infographic,key,hash):''}
      <div id="f-overview" class="stack" style="gap:14px">${x.body.map(b=>`<h2>${esc(b.h)}</h2>${b.p.map(t=>`<p>${citeText(t,key,hash)}</p>`).join('')}`).join('')}</div>

      <h2 id="f-tracker">${esc(x.tracker.title)}</h2>
      ${tableBlock(x.tracker, key).replace(/href="#analysis-[^"]*"/g,`href="#${hash}"`)}

      <h2 id="f-news">${esc(x.name)} in the News Desk</h2>
      <p class="muted" style="margin-top:-8px">Every news item tagged ${esc(x.tag)}, from all regions.</p>
      ${focusNews(news, 'No items yet this month.')}

      <h2 id="f-watch">What to watch</h2>
      <ul class="stack" style="margin:0;padding-left:20px;gap:8px">${x.watch.map(t=>`<li>${citeText(t,key,hash)}</li>`).join('')}</ul>

      <h2 id="f-sources">Sources</h2>
      ${focusSources(x.sources,key)}
      <div class="how"><span class="eyebrow">How this was made</span><p>Every figure links to a numbered source. The assessment is GovTec’s own analysis. Corrections are logged within 24 hours.</p></div>
    </article>
    <aside class="stack">
      <div class="card toc"><span class="eyebrow">On this page</span>${nav.map(n=>`<a href="#${hash}" data-act="jump" data-v="${n[0]}">${esc(n[1])}</a>`).join('')}</div>
      ${focusArchive(m)}
      <div class="card"><h3>Working in ${esc(x.name.toLowerCase())}?</h3><p class="muted">Submit a writeup on your project or research for the editor to review.</p><a class="btn" href="#contribute" style="align-self:flex-start">Write for GovTec</a></div>
    </aside>
  </div></section>`;
}


/* ---------- sectors ---------- */
const SUBS = Object.fromEntries((SECTOR_GROUPS||[]).flatMap(g => g.subs.map(x => [x.id, x])));
function subCount(x){ return x.sector ? NEWS.filter(n => inSec(n, x.sector)).length : x.theme ? NEWS.filter(n => n.theme === x.theme).length : NEWS.filter(n => n.sub === x.id).length; }
function subRow(x){
  const c = subCount(x), isNew = !x.sector && !x.theme;
  const via = x.sector ? 'Sector: ' + x.sector : x.theme ? 'Theme: ' + T[x.theme].label : '';
  const act = x.sector ? `data-act="gosector" data-v="${esc(x.sector)}"` : x.theme ? `data-act="gotheme" data-v="${x.theme}"` : `data-act="gosub" data-v="${x.id}"`;
  const inner = `<div class="row" style="justify-content:space-between;gap:8px;align-items:center"><b>${esc(x.name)}</b>${isNew ? '<span class="badge b-new">New</span>' : '<span class="badge b-official">Covered</span>'}</div>
    <span class="muted">${esc(x.desc)}</span>
    <span class="sx-meta">${via ? esc(via) + ' · ' : ''}${c ? `<b>${c}</b> news item${c===1?'':'s'}` : 'Coverage starts December 2026'}</span>`;
  return c ? `<a class="sx-sub${isNew?' is-new':''}" href="#news" ${act}>${inner}</a>` : `<div class="sx-sub is-new">${inner}</div>`;
}
V.sectors = () => {
  const all = (SECTOR_GROUPS||[]).flatMap(g => g.subs), nNew = all.filter(x => !x.sector && !x.theme).length;
  const counts = SECTORS.map(x => [x, NEWS.filter(n => inSec(n, x)).length]).sort((a,b) => a[0].localeCompare(b[0]));
  const byName = (a,b) => a.name.localeCompare(b.name);
  return pagehead('Sectors','Sectors','GovTec follows digitalisation across sectors, from the public side: the policies, regulation, public systems and digital public infrastructure behind them. Every news item is tagged with a sector, so you can follow one sector across all themes and regions.') + `
  <section class="band"><div class="wrap">
    <div class="head-row"><div class="stack" style="gap:6px"><h2>Sectors we cover now</h2><p class="muted">${SECTORS.length} sectors · ${NEWS.length} news items · updated ${UPDATED}</p></div></div>
    <div class="grid g3">${counts.map(([x,c]) => `<a class="card sx-card" href="#news" data-act="gosector" data-v="${esc(x)}">
      <div class="row" style="justify-content:space-between;align-items:baseline;gap:8px"><h3>${esc(x)}</h3><span class="sx-num">${c}</span></div>
      <p class="muted">${esc(SECTOR_DESC[x]||'')}</p><span class="sx-meta">${c} news item${c===1?'':'s'} · read the news →</span></a>`).join('')}</div>
  </div></section>
  <section class="band band-alt"><div class="wrap">
    <div class="head-row"><div class="stack" style="gap:6px"><h2>Sector map</h2><p class="muted">Six groups and ${all.length} sub-sectors. <span class="badge b-official">Covered</span> sub-sectors are already followed through a sector or theme above. <span class="badge b-new">New</span> sub-sectors were added in December 2026; their news appears here as it is published.</p></div></div>
    <div class="stack" style="gap:28px">${SECTOR_GROUPS.slice().sort(byName).map((g,i) => { const nn = g.subs.filter(x => !x.sector && !x.theme).length; return `<div class="sx-group">
      <div class="row" style="justify-content:space-between;align-items:baseline;gap:8px"><h3 class="sx-gh"><span class="sx-gi">${i+1}</span>${esc(g.name)}</h3><span class="mono muted">${g.subs.length - nn} COVERED · ${nn} NEW</span></div>
      <div class="sx-grid">${g.subs.slice().sort(byName).map(subRow).join('')}</div></div>`; }).join('')}</div>
    <div class="how" style="margin-top:28px"><span class="eyebrow">How sectors are covered</span><p>GovTec is about digital government, so each sector is covered from the public side. For PropTech that means digital land and property records; for HRTech, government payroll and civil-service systems; for MarTech, the rules on digital advertising and personal data. ${nNew} sub-sectors are new and are tagged on news items as they are published.</p></div>
  </div></section>`;
};

/* ---------- shareable addresses ---------- */
// News, analysis and country pages also exist as plain pages (built by tools/build-seo.mjs) that search engines
// and link previews can read, so links that people copy or share point there.
function shareUrl(){
  const h = (location.hash || '').slice(1), o = 'https://govtec.org';
  let m;
  if ((m = h.match(/^story-(n\d+)$/))) return o + '/news/' + m[1] + '/';
  if ((m = h.match(/^(?:analysis|report)-(a\d+)$/))) return o + '/analysis/' + m[1] + '/';
  if ((m = h.match(/^country-([a-z-]+)$/)) && (PROFILES[m[1]] || NEWS.some(n => n.country === m[1]))) return o + '/countries/' + m[1] + '/';
  if (h === 'events') return o + '/events/';
  if (h === 'sectors') return o + '/sectors/';
  if (h === 'funding') return o + '/funding/';
  if (h === 'tracker') return o + '/policy-tracker/';
  if (h === 'focus' || h.startsWith('focus-')) return o + '/focus/';
  return location.href;
}
function pageTitle(name, param){
  const base = 'GovTec — Governance & Technology Centre';
  let t = '';
  if (name === 'story') { const n = NEWS.find(x => x.id === param); if (n) t = n.title; }
  else if (name === 'analysis') { const a = (window.DV_ANALYSES||[]).find(x => x.id === param); if (a) t = a.title; }
  else if (name === 'country') { const c = COUNTRIES.find(x => (x.id||x[0]) === param); if (c) t = (c.name||c[1]) + ': digital government profile'; }
  else if (name !== 'home') { const a = document.querySelector('.nav a[href="#' + (NAVMAP[name]||name) + '"]'); if (a) t = a.textContent; }
  return t ? t + ' | GovTec' : base;
}

/* ---------- router ---------- */
const NAVMAP = {home:'',news:'news',story:'news',reports:'reports',report:'reports',analysis:'reports',countries:'countries',country:'countries',sectors:'sectors',tracker:'tracker',ask:'ask',consulting:'consulting',learn:'learn',voices:'voices',writeup:'voices',contribute:'voices',focus:'focus',events:'events',funding:'funding'};
function render(){
  const h = (location.hash || '#home').slice(1);
  let name = h, param = '';
  const m = h.match(/^(story|report|analysis|country|writeup|focus)-(.+)$/);
  if (m) { name = m[1]; param = m[2]; }
  if (!V[name]) name = 'home';
  $('#view').innerHTML = V[name](param);
  track(name, param);
  try { document.title = pageTitle(name, param); } catch(e) {}
  if (name === 'stats') loadStats();
  document.querySelectorAll('.nav a').forEach(a => { if (a.getAttribute('href') === '#' + NAVMAP[name]) a.setAttribute('aria-current','page'); else a.removeAttribute('aria-current'); });
  $('#nav').dataset.open = 'false'; $('#menuBtn').setAttribute('aria-expanded','false');
}
function rerenderKeepFocus(id){
  const el = document.getElementById(id); const pos = el ? el.selectionStart : null;
  render(); const n = document.getElementById(id);
  if (n) { n.focus(); try{ n.setSelectionRange(pos,pos); }catch(e){} }
}
let lastHash = location.hash;
window.addEventListener('hashchange', () => { render(); if (location.hash !== lastHash) window.scrollTo(0,0); lastHash = location.hash; });

/* ---------- events ---------- */
document.addEventListener('click', e => {
  const b = e.target.closest('[data-act]'); if (!b) return;
  const a = b.dataset.act, v = b.dataset.v;
  if (a === 'theme') { st.theme = v; render(); }
  else if (a === 'official') { st.official = !st.official; persist(); render(); }
  else if (a === 'confirmed') { st.confirmed = !st.confirmed; persist(); render(); }
  else if (a === 'reset') { Object.assign(st,{newsTheme:'all',sector:'all',sub:'all',region:'all',official:false,confirmed:false,q:''}); persist(); render(); }
  else if (a === 'lawcat') { st.lawCat = v; render(); }
  else if (a === 'cregion') { st.cRegion = v; render(); }
  else if (a === 'srcregion') { st.srcRegion = v; render(); }
  else if (a === 'srcsector') { st.srcSector = v; render(); }
  else if (a === 'srcpropose') { e.preventDefault(); const t = $('#propose-source'); if (t) { t.scrollIntoView({behavior:'smooth'}); setTimeout(() => $('#p-name') && $('#p-name').focus(), 400); } }
  else if (a === 'conly') { st.cOnly = !st.cOnly; render(); }
  else if (a === 'askq') { st.askI = +v; st.askFree = ''; render(); }
  else if (a === 'src' || a === 'jump') { e.preventDefault(); const el = document.getElementById(a==='src' ? 'src-'+v : v); if (el) { el.scrollIntoView({behavior:'smooth',block:'center'}); if (a==='src') { el.classList.add('flash'); setTimeout(()=>el.classList.remove('flash'),1600); } } }
  else if (a === 'statdays') { st.statDays = +v; render(); }
  else if (a === 'evregion') { st.evRegion = v; render(); }
  else if (a === 'evtype') { st.evType = v; render(); }
  else if (a === 'fkind') { st.fKind = v; render(); }
  else if (a === 'gotheme') { st.newsTheme = v; st.sector = 'all'; st.sub = 'all'; }
  else if (a === 'gosector') { st.sector = v; st.newsTheme = 'all'; st.sub = 'all'; }
  else if (a === 'gosub') { st.sub = v; st.sector = 'all'; st.newsTheme = 'all'; if (location.hash === '#news') render(); }
  else if (a === 'follow') toast('Following opens with reader accounts after the pilot.');
  else if (a === 'alerts') toast('Alerts open later in the beta. Subscribe to be told when they start.');
  else if (a === 'save') toast('Saving opens with reader accounts after the pilot.');
  else if (a === 'plan') toast(v === 'Free' ? 'Everything in Free is open now.' : 'Noted. The waiting list opens after the pilot.');
  else if (a === 'copylink') {
    try { navigator.clipboard.writeText(shareUrl() + (/^https:\/\/govtec\.org\/[a-z-]+\/[a-z0-9-]*\/?$/.test(shareUrl()) ? '?utm_source=copied-link&utm_medium=share' : '')).then(()=>toast('Link copied'), ()=>toast('Copy is blocked here. Copy the address bar instead.')); } catch(err) { toast('Copy is blocked here. Copy the address bar instead.'); }
  }
});
document.addEventListener('change', e => {
  const k = e.target.dataset && e.target.dataset.change; if (!k) return;
  st[k] = e.target.value; persist(); render();
});
document.addEventListener('change', e => {
  if (e.target.dataset && e.target.dataset.actChange === 'csort') { st.cSort = e.target.value; render(); }
});
document.addEventListener('input', e => {
  const k = e.target.dataset && e.target.dataset.input; if (!k) return;
  st[k] = e.target.value; rerenderKeepFocus(e.target.id);
});
/* Consulting and contact forms: stored by Netlify Forms on govtec-org.netlify.app (wherever the site is hosted),
   which emails each submission to hello@synapseconsulting.services. */
function netlifySend(f, btn, done, err, failMsg){
  const label = btn.textContent; btn.disabled = true; btn.textContent = 'Sending\u2026';
  const onNetlify = /netlify\.app$/.test(location.hostname);
  const body = new URLSearchParams(new FormData(f));
  fetch(onNetlify ? '/' : 'https://govtec-org.netlify.app/', { method: 'POST', body, ...(onNetlify ? {} : { mode: 'no-cors' }) })
    .then(r => { if (r.type !== 'opaque' && !r.ok) throw new Error(r.status); f.reset(); err.hidden = true; btn.disabled = false; btn.textContent = label; done.hidden = false; done.scrollIntoView({block:'nearest'}); toast('Sent. Thank you.'); })
    .catch(() => { err.textContent = failMsg; err.hidden = false; btn.disabled = false; btn.textContent = label; });
}
document.addEventListener('submit', e => {
  const f = e.target; e.preventDefault();
  if (f.classList.contains('js-search')) { st.q = f.querySelector('input').value.trim(); if (location.hash === '#news') render(); else location.hash = 'news'; }
  else if (f.classList.contains('js-sub')) {
    const em = f.querySelector('input[type=email]'); if (!em.value || !em.checkValidity()) { em.focus(); toast('Enter a valid email address'); return; }
    const themes = [...f.querySelectorAll('input[type=checkbox][id^="s-t"]')].filter(c => c.checked).map(c => c.parentElement.textContent.trim()).join('; ');
    const reg = f.querySelector('#s-reg'), freq = f.querySelector('#s-freq'), btn = f.querySelector('button[type=submit]');
    if (btn) btn.disabled = true;
    // Brevo (welcome + weekly emails) only accepts sign-ups from the reader's browser; /api/subscribe keeps GovTec's own copy.
    const BREVO = 'https://20eb8872.sibforms.com/serve/MUIFAPB7p044yuGrefJvvgUbBWj7p326poD6y0ksSW5pudkSmSDu1PRPb9xjIdPOeDEjua2wEd2JXP4J3E5dGZCol2sAafpiEqO_h_GbyoLIXQAqW8KKS8ewRr9r7SRJFWcR0KQphOlf0CmPzfRameSQD_zZZDPvvG7P4_NJAloHVoOH5Js0MeSdlKfjel8SKC0b63p5O-Qa0SHpzw==';
    Promise.race([fetch(BREVO, { method: 'POST', body: new URLSearchParams({ EMAIL: em.value.trim(), email_address_check: '', locale: 'en' }) })
      .then(r => r.json()).then(j => !!(j && j.success)), new Promise(res => setTimeout(() => res(false), 4000))]).catch(() => false)
      .then(brevo => fetch('/api/subscribe', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ email: em.value, themes, region: reg ? reg.value : '', freq: freq ? freq.value : '', source: 'app:' + (location.hash || '#home').slice(1, 60), brevo }) }))
      .then(r => r.ok ? r.json() : { ok: false }).then(d => { if (d.ok) { toast('Thank you: you are on the list for the weekly email.'); f.reset(); } else toast('That address did not work. Please check it and try again.'); })
      .catch(() => toast('We could not reach the server. Please try again, or email hello@synapseconsulting.services.'))
      .finally(() => { if (btn) btn.disabled = false; });
  }
  else if (f.classList.contains('js-ask')) { const v = $('#askin').value.trim(); if (!v) { $('#askin').focus(); return; } st.askFree = v; render(); }
  else if (f.classList.contains('js-consult')) {
    const ok = ['c-name','c-org','c-brief'].every(id => $('#'+id).value.trim()) && $('#c-email').value && $('#c-email').checkValidity();
    $('#c-err').hidden = ok; if (!ok) return;
    netlifySend(f, $('#c-send'), $('#c-done'), $('#c-err'), 'We could not send your request. Please check your connection and try again, or email hello@synapseconsulting.services.');
  }
  else if (f.classList.contains('js-writeup')) {
    const err = $('#w-err'); err.hidden = true;
    const missing = [...f.querySelectorAll('[required]')].filter(el => el.type === 'checkbox' ? !el.checked : el.type === 'file' ? !el.files.length : !el.value.trim() || (el.type === 'email' && !el.checkValidity()));
    if (missing.length) { err.textContent = 'Please complete the fields marked * and tick both boxes.'; err.hidden = false; missing[0].focus(); return; }
    const big = [...f.querySelectorAll('input[type=file]')].reduce((a, el) => a + (el.files[0] ? el.files[0].size : 0), 0);
    if (big > 7.5 * 1024 * 1024) { err.textContent = 'Your files are too large. Please keep the writeup and photo together under 7.5 MB.'; err.hidden = false; return; }
    const btn = $('#w-send'); btn.disabled = true; btn.textContent = 'Sending\u2026';
    /* Submissions are stored by Netlify Forms (free) on govtec-org.netlify.app, wherever the site itself is hosted. */
    const onNetlify = /netlify\.app$/.test(location.hostname);
    fetch(onNetlify ? '/' : 'https://govtec-org.netlify.app/', onNetlify ? { method: 'POST', body: new FormData(f) } : { method: 'POST', body: new FormData(f), mode: 'no-cors' })
      .then(r => { if (r.type !== 'opaque' && !r.ok) throw new Error(r.status); f.hidden = true; $('#w-done').hidden = false; $('#w-done').scrollIntoView({block:'nearest'}); })
      .catch(() => { err.textContent = 'We could not send your writeup. Please check your connection and try again.'; err.hidden = false; btn.disabled = false; btn.textContent = 'Submit for review'; });
  }
  else if (f.classList.contains('js-contact')) {
    const ok = $('#k-msg').value.trim() && $('#k-email').value && $('#k-email').checkValidity();
    $('#k-err').textContent = 'Please give a valid email and a message.'; $('#k-err').hidden = !!ok; if (!ok) return;
    netlifySend(f, $('#k-send'), $('#k-done'), $('#k-err'), 'We could not send your message. Please check your connection and try again, or email hello@synapseconsulting.services.');
  }
  else if (f.classList.contains('js-source')) {
    const u = $('#p-url'), em = $('#p-email');
    const ok = $('#p-name').value.trim() && u.value && u.checkValidity() && em.value && em.checkValidity();
    $('#p-err').textContent = 'Please give the source name, a valid website address and your email.'; $('#p-err').hidden = !!ok; if (!ok) return;
    f.querySelector('[name=message]').value = ['Source: ' + $('#p-name').value.trim(), 'Website: ' + u.value.trim(), 'Covers: ' + ($('#p-cover').value.trim() || '-'), 'Why: ' + ($('#p-why').value.trim() || '-')].join('\n');
    netlifySend(f, $('#p-send'), $('#p-done'), $('#p-err'), 'We could not send your proposal. Please check your connection and try again, or email hello@synapseconsulting.services.');
  }
  else if (f.classList.contains('js-ready')) {
    let s = 0; for (let i=0;i<5;i++){ const r = f.querySelector(`input[name=rq${i}]:checked`); s += r ? +r.value : 0; }
    const pct = Math.round(s/10*100); const out = $('#ready-out'); out.hidden = false;
    out.innerHTML = `<b>Indicative score: ${pct} / 100.</b> ${pct<40?'Early stage: start with a strategy and a lead unit.':pct<75?'Developing: strengthen standards, data protection and redress.':'Advanced: focus on scale, audits and continuous improvement.'}`;
  }
});
$('#menuBtn').addEventListener('click', () => { const n = $('#nav'); const open = n.dataset.open !== 'true'; n.dataset.open = String(open); $('#menuBtn').setAttribute('aria-expanded', String(open)); });

try { $('#today').textContent = new Date().toLocaleDateString('en-GB',{weekday:'long',day:'numeric',month:'long',year:'numeric',timeZone:'Asia/Dhaka'}); } catch(e) { $('#today').textContent = UPDATED; }
render();
})();

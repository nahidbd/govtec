/* Email sign-ups for the free weekly "Grants, jobs and events" email.
   Stores only what the visitor typed (email, chosen themes, region, frequency), the page it came from,
   the visitor's country (from Cloudflare, not the IP address) and the time. Never readable from the site:
   the list is exported by the editor from the digivern-stats database (table subscribers).
   Accepts JSON (from the app) or an ordinary form post (from the plain static pages).
   Each sign-up is also sent to Brevo's hosted form, which adds it to the list "GovTec weekly email"
   (id 3) and sends the welcome email; the weekly emails go to that list.
   A Brevo failure never loses a sign-up: D1 stays the master copy. */
const EMAIL = /^[^\s@<>"',;]{1,64}@[a-z0-9.-]{1,190}\.[a-z]{2,24}$/i;
const clean = (v, n) => String(v || '').replace(/[\u0000-\u001f<>]/g, '').slice(0, n);

// Brevo hosted sign-up form "GovTec website sign-up" (list 3 "GovTec weekly email"; sends the welcome email).
// Its address is public (Brevo forms are meant to be embedded in pages), so no secret is needed.
const BREVO_FORM = 'https://20eb8872.sibforms.com/serve/MUIFAPB7p044yuGrefJvvgUbBWj7p326poD6y0ksSW5pudkSmSDu1PRPb9xjIdPOeDEjua2wEd2JXP4J3E5dGZCol2sAafpiEqO_h_GbyoLIXQAqW8KKS8ewRr9r7SRJFWcR0KQphOlf0CmPzfRameSQD_zZZDPvvG7P4_NJAloHVoOH5Js0MeSdlKfjel8SKC0b63p5O-Qa0SHpzw==';

async function toBrevo(env, email) {
  try {
    const body = new URLSearchParams({ EMAIL: email, email_address_check: '', locale: 'en' });
    const r = await fetch(env.BREVO_FORM_URL || BREVO_FORM, {
      method: 'POST', body,
      headers: { 'content-type': 'application/x-www-form-urlencoded', accept: 'application/json', origin: 'https://govtec.org', referer: 'https://govtec.org/' }
    });
    let ok = r.ok;
    try { const j = await r.clone().json(); if (j && j.success === false) ok = false; } catch (e) {}
    await env.DB.prepare('UPDATE subscribers SET brevo = ? WHERE email = ?').bind(ok ? Date.now() : -r.status || -1, email).run();
  } catch (e) { /* retried by the next sign-up's catch-up */ }
}

export async function onRequestPost({ request, env, waitUntil }) {
  const isForm = !(request.headers.get('content-type') || '').includes('application/json');
  const back = (ok) => {
    if (!isForm) return Response.json({ ok }, { status: ok ? 200 : 400, headers: { 'cache-control': 'no-store' } });
    const html = `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="robots" content="noindex"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${ok ? 'Subscribed' : 'Not subscribed'} | GovTec</title><link rel="stylesheet" href="/pages.css"></head><body><main class="sp-wrap" style="max-width:640px;margin:48px auto;padding:0 20px;font-family:Georgia,serif"><h1>${ok ? 'Thank you: you are on the list' : 'That email address did not work'}</h1><p>${ok ? 'You will receive GovTec’s free weekly email of new grants, jobs, fellowships and events in digital government, DPI and AI. Every email has a one-click unsubscribe link.' : 'Please go back and check the address, or email hello@synapseconsulting.services.'}</p><p><a href="/funding/">Back to grants, fellowships and jobs</a> · <a href="/">GovTec home</a></p></main></body></html>`;
    return new Response(html, { status: ok ? 200 : 400, headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'no-store' } });
  };
  try {
    const b = isForm ? Object.fromEntries(await request.formData()) : await request.json();
    if (b.website) return back(true); // honeypot: bots fill the hidden field; pretend success, store nothing
    const email = clean(b.email, 254).trim().toLowerCase();
    if (!EMAIL.test(email)) return back(false);
    const now = Date.now();
    const country = (request.cf && request.cf.country) || null;
    await env.DB.prepare(
      `INSERT INTO subscribers (email, created, updated, themes, region, freq, source, country, status)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, 'active')
       ON CONFLICT(email) DO UPDATE SET updated = excluded.updated, themes = COALESCE(excluded.themes, themes),
         region = COALESCE(excluded.region, region), freq = COALESCE(excluded.freq, freq), status = 'active'`
    ).bind(email, now, now, clean(b.themes, 400) || null, clean(b.region, 60) || null, clean(b.freq, 60) || null, clean(b.source, 120) || null, country).run();
    // Also catch up older sign-ups not yet in Brevo (made before the key was set, or after a failed call).
    const sync = async () => {
      await toBrevo(env, email);
      const { results } = await env.DB.prepare("SELECT email FROM subscribers WHERE status = 'active' AND (brevo IS NULL OR brevo < 0) AND email != ? LIMIT 20").bind(email).all();
      for (const r of results || []) await toBrevo(env, r.email);
    };
    if (waitUntil) waitUntil(sync()); else await sync();
    return back(true);
  } catch (e) {
    return back(false);
  }
}

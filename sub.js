/* GovTec email sign-up (plain pages): sends the address to Brevo's sign-up form from the reader's browser
   (Brevo adds it to the "GovTec weekly email" list and sends the welcome email), then posts the form to
   /api/subscribe, which keeps GovTec's own copy. Brevo only accepts sign-ups from browsers, not from servers. */
(function () {
  if (window.__govtecSub) return; window.__govtecSub = 1;
  var BREVO = 'https://20eb8872.sibforms.com/serve/MUIFAPB7p044yuGrefJvvgUbBWj7p326poD6y0ksSW5pudkSmSDu1PRPb9xjIdPOeDEjua2wEd2JXP4J3E5dGZCol2sAafpiEqO_h_GbyoLIXQAqW8KKS8ewRr9r7SRJFWcR0KQphOlf0CmPzfRameSQD_zZZDPvvG7P4_NJAloHVoOH5Js0MeSdlKfjel8SKC0b63p5O-Qa0SHpzw==';
  window.govtecBrevo = function (email) {
    var ctl = window.AbortController ? new AbortController() : null;
    var t = ctl && setTimeout(function () { ctl.abort(); }, 4000);
    return fetch(BREVO, { method: 'POST', body: new URLSearchParams({ EMAIL: email, email_address_check: '', locale: 'en' }), signal: ctl && ctl.signal })
      .then(function (r) { return r.json(); }).then(function (j) { return !!(j && j.success); })
      .catch(function () { return false; }).finally(function () { if (t) clearTimeout(t); });
  };
  document.addEventListener('submit', function (e) {
    var f = e.target;
    if (!f.classList || !f.classList.contains('sp-sub') || f.dataset.sent) return;
    var hp = f.querySelector('input[name=website]'), em = f.querySelector('input[type=email]');
    if ((hp && hp.value) || !em || !em.checkValidity()) return;
    e.preventDefault();
    var btn = f.querySelector('button'); if (btn) { btn.disabled = true; btn.textContent = 'Sending\u2026'; }
    window.govtecBrevo(em.value.trim()).then(function (ok) {
      var b = f.querySelector('input[name=brevo]'); if (b) b.value = ok ? '1' : '';
      f.dataset.sent = '1'; f.submit();
    });
  });
})();

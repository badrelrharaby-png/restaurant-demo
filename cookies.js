/* Cookiemelding en -keuze voor alle openbare pagina's van FlitsFood.
 * Noodzakelijk (altijd): winkelmandje, taal, inloggen, toegangskoekje testfase, deze keuze zelf.
 * Optioneel (alleen na "Alles toestaan"): opvolging van onze mails aan zaakvoerders (ff_m) en de
 * anonieme kijkerteller bij deals (flitsfood-bezoeker).
 * Keuze in localStorage 'ff_cookies' = {"v":1,"keuze":"alle"|"nodig","at":"..."}.
 * API: window.ffConsent.allowed() -> true/false, .open() toont de keuze opnieuw, .onChange(fn).
 * Gebruik: <script src="/cookies.js" defer></script> (vóór andere scripts die opslag gebruiken mag, hoeft niet).
 */
(function () {
  if (window.ffConsent) return;
  var KEY = 'ff_cookies', VERSION = 1, OPTIONAL = ['ff_m', 'flitsfood-bezoeker'];
  var listeners = [];
  function read() {
    try {
      var c = JSON.parse(localStorage.getItem(KEY) || 'null');
      return c && c.v === VERSION ? c.keuze : null;
    } catch (e) { return null; }
  }
  function write(keuze) {
    try {
      localStorage.setItem(KEY, JSON.stringify({ v: VERSION, keuze: keuze, at: new Date().toISOString() }));
      if (keuze !== 'alle') OPTIONAL.forEach(function (k) { localStorage.removeItem(k); });
    } catch (e) { /* geen opslag: dan blijft het bij noodzakelijke */ }
    listeners.forEach(function (fn) { try { fn(keuze === 'alle'); } catch (e) {} });
  }

  var T = {
    nl: ['We gebruiken cookies die nodig zijn om de site te laten werken. Met jouw toestemming tellen we ook anoniem bezoeken mee.', 'Alleen nodige', 'Akkoord', 'Meer info'],
    fr: ['Nous utilisons les cookies nécessaires au fonctionnement du site. Avec ton accord, nous comptons aussi les visites de façon anonyme.', 'Nécessaires', 'D’accord', 'Plus d’infos'],
    en: ['We use cookies the site needs to work. With your consent we also count visits anonymously.', 'Necessary only', 'OK', 'More info'],
    de: ['Wir verwenden Cookies, die für die Website nötig sind. Mit deiner Zustimmung zählen wir Besuche auch anonym.', 'Nur nötige', 'Einverstanden', 'Mehr Infos'],
    es: ['Usamos las cookies necesarias para que el sitio funcione. Con tu permiso también contamos las visitas de forma anónima.', 'Solo necesarias', 'Aceptar', 'Más info'],
    it: ['Usiamo i cookie necessari al funzionamento del sito. Con il tuo consenso contiamo anche le visite in modo anonimo.', 'Solo necessari', 'Accetto', 'Più info'],
    tr: ['Sitenin çalışması için gereken çerezleri kullanıyoruz. İzninle ziyaretleri anonim olarak da sayıyoruz.', 'Yalnızca gerekli', 'Tamam', 'Bilgi'],
    pl: ['Używamy plików cookie potrzebnych do działania strony. Za Twoją zgodą liczymy też anonimowo odwiedziny.', 'Tylko niezbędne', 'Zgoda', 'Więcej'],
    ar: ['نستخدم ملفات تعريف الارتباط اللازمة لعمل الموقع. وبموافقتك نحسب الزيارات أيضًا دون معرفة هويتك.', 'الضرورية فقط', 'موافق', 'مزيد من المعلومات']
  };
  function lang() {
    var l = '';
    try { l = localStorage.getItem('flitsfood-taal') || ''; } catch (e) {}
    l = (l || document.documentElement.lang || navigator.language || 'nl').slice(0, 2).toLowerCase();
    return T[l] ? l : 'nl';
  }

  var box = null;
  function close() { if (box) { box.remove(); box = null; } }
  function show() {
    if (box || !document.body) return;
    var l = lang(), t = T[l];
    var css = document.createElement('style');
    css.textContent =
      '.ffc{position:fixed;z-index:2147483000;left:12px;right:12px;bottom:12px;max-width:680px;margin:0 auto;background:#151111;color:#e9dfd9;' +
      'border:1px solid #2c2423;border-radius:16px;box-shadow:0 10px 30px rgba(0,0,0,.3);padding:12px 12px 12px 16px;font:13px/1.45 Inter,system-ui,-apple-system,"Segoe UI",Roboto,Arial,sans-serif;' +
      'display:flex;align-items:center;gap:12px}' +
      '.ffc p{margin:0;flex:1}.ffc a{color:#ffb627;white-space:nowrap}.ffc .ffc-b{display:flex;gap:6px;flex:none}' +
      '.ffc button{min-height:40px;border-radius:10px;font:600 13px/1 inherit;font-family:inherit;cursor:pointer;padding:0 14px;white-space:nowrap}' +
      '.ffc .ffc-n{background:transparent;color:#fff;border:1.5px solid #6d5f5a}.ffc .ffc-a{background:#e21321;color:#fff;border:1.5px solid #e21321}' +
      '.ffc button:focus-visible{outline:3px solid #ffb627;outline-offset:2px}' +
      '@media (max-width:600px){.ffc{flex-direction:column;align-items:stretch;gap:10px;padding:12px}.ffc .ffc-b button{flex:1}}';
    box = document.createElement('div');
    box.className = 'ffc';
    box.setAttribute('role', 'dialog');
    box.setAttribute('aria-live', 'polite');
    box.setAttribute('aria-label', 'Cookies');
    if (l === 'ar') box.dir = 'rtl';
    box.innerHTML = '<p><span></span> <a href="/privacy/#cookies"></a></p><div class="ffc-b"><button type="button" class="ffc-n"></button><button type="button" class="ffc-a"></button></div>';
    box.querySelector('span').textContent = t[0];
    box.querySelector('a').textContent = t[3];
    box.querySelector('.ffc-n').textContent = t[1];
    box.querySelector('.ffc-a').textContent = t[2];
    box.querySelector('.ffc-n').onclick = function () { write('nodig'); close(); };
    box.querySelector('.ffc-a').onclick = function () { write('alle'); close(); };
    box.appendChild(css);
    document.body.appendChild(box);
  }

  window.ffConsent = {
    allowed: function () { return read() === 'alle'; },
    choice: read,
    open: function () { close(); show(); },
    onChange: function (fn) { listeners.push(fn); }
  };
  function start() { if (!read()) show(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();

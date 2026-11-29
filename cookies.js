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
    nl: ['Cookies op FlitsFood', 'We gebruiken cookies en opslag op je toestel die nodig zijn om de site te laten werken, zoals je winkelmandje, je taal en inloggen. Met jouw toestemming gebruiken we ook een anonieme kijkerteller bij deals en volgen we op of zaakvoerders via onze mail binnenkomen. Geen advertenties, geen trackers van anderen.', 'Alleen noodzakelijke', 'Alles toestaan', 'Meer info'],
    fr: ['Cookies sur FlitsFood', 'Nous utilisons des cookies et un stockage sur ton appareil nécessaires au fonctionnement du site, comme ton panier, ta langue et la connexion. Avec ton accord, nous utilisons aussi un compteur anonyme de visiteurs sur les deals et nous suivons si les restaurateurs arrivent via notre e-mail. Pas de publicité, pas de traceurs tiers.', 'Uniquement nécessaires', 'Tout accepter', 'Plus d’infos'],
    en: ['Cookies on FlitsFood', 'We use cookies and storage on your device that the site needs to work, such as your basket, your language and signing in. With your consent we also use an anonymous viewer count on deals and track whether restaurant owners arrive via our email. No ads, no third-party trackers.', 'Necessary only', 'Allow all', 'More info'],
    de: ['Cookies auf FlitsFood', 'Wir verwenden Cookies und Speicher auf deinem Gerät, die für die Website nötig sind, etwa für Warenkorb, Sprache und Anmeldung. Mit deiner Zustimmung nutzen wir außerdem einen anonymen Besucherzähler bei Deals und verfolgen, ob Gastronomen über unsere E-Mail kommen. Keine Werbung, keine Tracker von Dritten.', 'Nur notwendige', 'Alle erlauben', 'Mehr Infos'],
    es: ['Cookies en FlitsFood', 'Usamos cookies y almacenamiento en tu dispositivo necesarios para que el sitio funcione, como tu cesta, tu idioma y el inicio de sesión. Con tu permiso también usamos un contador anónimo de visitantes en las ofertas y comprobamos si los dueños de restaurantes llegan por nuestro correo. Sin anuncios ni rastreadores de terceros.', 'Solo necesarias', 'Permitir todas', 'Más información'],
    it: ['Cookie su FlitsFood', 'Usiamo cookie e memoria sul tuo dispositivo necessari al funzionamento del sito, come il carrello, la lingua e l’accesso. Con il tuo consenso usiamo anche un contatore anonimo dei visitatori sulle offerte e verifichiamo se i ristoratori arrivano tramite la nostra e-mail. Niente pubblicità, niente tracker di terzi.', 'Solo necessari', 'Consenti tutti', 'Maggiori info'],
    tr: ['FlitsFood’ta çerezler', 'Sitenin çalışması için gereken çerezleri ve cihazındaki depolamayı kullanıyoruz: sepetin, dilin ve giriş gibi. İzninle, fırsatlarda anonim bir ziyaretçi sayacı da kullanıyor ve restoran sahiplerinin e-postamız üzerinden gelip gelmediğini takip ediyoruz. Reklam yok, üçüncü taraf takipçi yok.', 'Yalnızca gerekli', 'Tümüne izin ver', 'Daha fazla bilgi'],
    pl: ['Pliki cookie w FlitsFood', 'Używamy plików cookie i pamięci na Twoim urządzeniu, które są potrzebne do działania strony, np. koszyk, język i logowanie. Za Twoją zgodą używamy też anonimowego licznika odwiedzających przy ofertach i sprawdzamy, czy restauratorzy trafiają do nas z naszego e-maila. Bez reklam i bez zewnętrznych trackerów.', 'Tylko niezbędne', 'Zezwól na wszystkie', 'Więcej informacji'],
    ar: ['ملفات تعريف الارتباط على FlitsFood', 'نستخدم ملفات تعريف الارتباط والتخزين على جهازك اللازمة لعمل الموقع، مثل سلة التسوق واللغة وتسجيل الدخول. وبموافقتك نستخدم أيضًا عدّادًا مجهول الهوية للزوار في العروض ونتابع ما إذا كان أصحاب المطاعم يصلون عبر رسائلنا. لا إعلانات ولا أدوات تتبع من أطراف أخرى.', 'الضرورية فقط', 'السماح بالكل', 'مزيد من المعلومات']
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
      '.ffc{position:fixed;z-index:2147483000;left:16px;right:16px;bottom:16px;max-width:560px;margin:0 auto;background:#151111;color:#f6efe9;' +
      'border:1px solid #2c2423;border-radius:18px;box-shadow:0 12px 40px rgba(0,0,0,.35);padding:18px 18px 16px;font:14px/1.5 Inter,system-ui,-apple-system,"Segoe UI",Roboto,Arial,sans-serif}' +
      '.ffc h2{margin:0 0 6px;font-size:16px;font-weight:700;color:#fff}.ffc p{margin:0 0 14px;color:#d8ccc6}' +
      '.ffc a{color:#ffb627}.ffc .ffc-b{display:flex;gap:8px;flex-wrap:wrap}' +
      '.ffc button{flex:1 1 160px;min-height:44px;border-radius:12px;font:600 14px/1 inherit;font-family:inherit;cursor:pointer;padding:0 14px}' +
      '.ffc .ffc-n{background:transparent;color:#fff;border:1.5px solid #6d5f5a}.ffc .ffc-a{background:#e21321;color:#fff;border:1.5px solid #e21321}' +
      '.ffc button:focus-visible{outline:3px solid #ffb627;outline-offset:2px}' +
      '@media (max-width:420px){.ffc{left:10px;right:10px;bottom:10px;padding:16px}}';
    box = document.createElement('div');
    box.className = 'ffc';
    box.setAttribute('role', 'dialog');
    box.setAttribute('aria-live', 'polite');
    box.setAttribute('aria-label', t[0]);
    if (l === 'ar') box.dir = 'rtl';
    box.innerHTML = '<h2></h2><p><span></span> <a href="/privacy/#cookies"></a></p><div class="ffc-b"><button type="button" class="ffc-n"></button><button type="button" class="ffc-a"></button></div>';
    box.querySelector('h2').textContent = t[0];
    box.querySelector('span').textContent = t[1];
    box.querySelector('a').textContent = t[4];
    box.querySelector('.ffc-n').textContent = t[2];
    box.querySelector('.ffc-a').textContent = t[3];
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

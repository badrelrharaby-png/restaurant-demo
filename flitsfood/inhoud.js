/* Inhoud van de marketingsite FlitsFood Studio (flitsfood.com/flitsfood).
   Eén plek voor teksten, diensten en voorbeelden; elke versie geeft er haar eigen vorm aan met CSS.
   Losse diensten en voorwaarden komen uit de prijslijst van december 2026 (excl. btw); de drie pakketten zijn een voorstel op basis van die lijst. */
(function () {
  var ico = function (d) { return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + d + '</svg>'; };
  var FF = {
    contact: '/kennismaking/?studio=1',
    mail: 'info@flitsfood.com',
    // WhatsApp-nummer in internationale vorm zonder + of spaties, bv. '32470123456'. Leeg = geen knop.
    whatsapp: '',
    faq: [
      ['Moet ik zelf filmen?', 'Bij Groei en Premium niet: we komen elke maand een keer langs voor een opname in je zaak. Bij Start werken we met foto\'s en video\'s die je zelf aanlevert.'],
      ['Hoe lang loopt een pakket?', 'Een pakket loopt minimaal drie maanden. Zo hebben de reels en posts de tijd om te werken en zie je in de rapporten wat het oplevert.'],
      ['Wat gebeurt er met mijn website en kassasysteem als ik stop?', 'Die krijg je gratis zolang je pakket loopt. Wil je ze na het stoppen blijven gebruiken, dan spreken we samen een vast maandbedrag af.'],
      ['Zie ik alles voordat het online gaat?', 'Ja. Je keurt de posts en video\'s goed voor we publiceren, met maximaal twee correctierondes.'],
      ['Op welke kanalen posten jullie?', 'Op Facebook en Instagram. TikTok kan erbij als losse dienst.'],
      ['Zijn de prijzen inclusief btw?', 'Nee, alle prijzen zijn exclusief btw. Het budget voor advertenties betaal je zelf rechtstreeks aan Meta, dat zit niet in de prijs.'],
      ['Voor welke zaken werken jullie?', 'Alleen voor horeca in België: restaurants, frituren, pizzeria\'s, snackbars en takeaways.']
    ],
    diensten: [
      { t: 'Reels en video', k: 'Gefilmd in je eigen keuken', p: 'Korte, filmische video\'s van maximaal 30 seconden voor Instagram, Facebook en TikTok. Wij filmen bij jou en monteren alles.', i: ico('<rect x="3" y="5" width="13" height="14" rx="2.5"/><path d="m16 10 5-3v10l-5-3z"/>') },
      { t: 'Foodfoto\'s', k: 'Je gerechten zoals ze smaken', p: 'Professionele foto\'s van je gerechten, gemaakt tijdens een opname in je zaak. Bruikbaar voor sociale media, je kaart en je website.', i: ico('<rect x="3" y="7" width="18" height="13" rx="2.5"/><path d="M8 7l1.5-3h5L16 7"/><circle cx="12" cy="13.5" r="3.5"/>') },
      { t: 'Posts en stories', k: 'Elke week zichtbaar', p: 'Wij ontwerpen de posts, schrijven de teksten en plannen alles in op Facebook en Instagram. Jij keurt goed, wij publiceren.', i: ico('<rect x="4" y="3" width="16" height="18" rx="2.5"/><path d="M8 8h8M8 12h8M8 16h5"/>') },
      { t: 'Advertenties', k: 'Bij mensen in jouw buurt', p: 'Campagnes op Facebook en Instagram, gericht op de straten waar je bezorgt of waar je klanten wonen. Het advertentiebudget bepaal je zelf.', i: ico('<path d="M4 10v4h3l7 4V6l-7 4z"/><path d="M17.5 9.5a4 4 0 0 1 0 5"/>') },
      { t: 'Google en reviews', k: 'Gevonden worden als ze honger hebben', p: 'Wij houden je Google-bedrijfsprofiel bij met uren, foto\'s en acties, en beantwoorden je reviews in jouw naam.', i: ico('<path d="m12 3 2.7 5.6 6.1.8-4.5 4.3 1.1 6.1L12 16.9 6.6 19.8l1.1-6.1L3.2 9.4l6.1-.8z"/>') },
      { t: 'Eigen website met bestellen', k: 'Gratis bij elk pakket', p: 'Een site in de stijl van je zaak, waar klanten rechtstreeks bij jou bestellen en betalen, met een kassasysteem voor je keuken. Zonder commissie per bestelling.', i: ico('<rect x="3" y="4" width="18" height="16" rx="2.5"/><path d="M3 9h18M7 6.5h.01M10 6.5h.01"/>') },
      { t: 'QR-stickers en drukwerk', k: 'Van toonbank tot bezorgzak', p: 'Stickers en flyers met een QR-code naar je eigen bestelpagina. Drukklaar aangeleverd, in dezelfde stijl als je site.', i: ico('<rect x="3.5" y="3.5" width="6.5" height="6.5" rx="1"/><rect x="14" y="3.5" width="6.5" height="6.5" rx="1"/><rect x="3.5" y="14" width="6.5" height="6.5" rx="1"/><path d="M14 14h3v3h-3zM20.5 14v6.5H17M14 20.5h.01"/>') },
      { t: 'E-mailmarketing', k: 'Hou vaste klanten warm', p: 'Acties en nieuws per mail naar klanten die daar zelf voor kozen. Wij maken de campagne op, jij keurt ze goed.', i: ico('<rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="m4 7 8 6 8-6"/>') }
    ],
    werk: [
      { n: 'Golden Bite', w: 'Sint-Niklaas', s: 'Burgers en shoarma', st: 'Zwart en goud', u: '/s/golden-bite', f: 'goldenbite' },
      { n: 'Woods', w: 'Antwerpen', s: 'Snackbar', st: 'Neon bij nacht', u: '/woods/', f: 'woods' },
      { n: 'Rüya Chef', w: 'Beveren', s: 'Vlees en vis', st: 'Rustig en warm', u: '/ruyachef/', f: 'ruyachef' },
      { n: 'Yalla Family Chicken', w: 'Sint-Niklaas', s: 'Houtskoolgrill', st: 'Affiche in rood', u: '/familychicken/', f: 'familychicken' },
      { n: 'Bowloha', w: 'Antwerpen', s: 'Poké bowls', st: 'Fris en groen', u: '/bowloha/', f: 'bowloha' },
      { n: 'Cairo One', w: 'Beveren', s: 'Egyptische grill', st: 'Woestijn en goud', u: '/s/cairo-one', f: 'cairo' },
      { n: 'Rüya Chef, filmisch', w: 'Beveren', s: 'Vlees en vis', st: 'Donker en groot', u: '/ruyachef2/', f: 'ruyachef2' },
      { n: 'Woods, licht', w: 'Antwerpen', s: 'Snackbar', st: 'Geel en speels', u: '/woods2/', f: 'woods2' }
    ],
    stappen: [
      { t: 'Kennismaking', p: 'Een kwartiertje, bij jou in de zaak of aan de telefoon. Je vertelt waar je naartoe wil, wij tonen wat kan.' },
      { t: 'Opname', p: 'We komen langs en filmen en fotograferen je gerechten, je keuken en je team. Eén bezoek levert beeld voor een hele maand.' },
      { t: 'Publicatie', p: 'Wij monteren, schrijven en plannen alles in. Jij krijgt alles vooraf te zien en kunt twee keer laten bijsturen.' },
      { t: 'Rapport', p: 'Elke maand zie je wat het opleverde en wat we de maand erna anders doen.' }
    ],
    meten: [
      { t: 'Bestellingen', p: 'Hoeveel bestellingen en hoeveel omzet er via je eigen bestelpagina binnenkwamen.' },
      { t: 'Bereik', p: 'Hoeveel mensen je reels, posts en advertenties zagen, en hoeveel er doorklikten.' },
      { t: 'Google', p: 'Hoe vaak mensen je zaak vonden, belden of de route opvroegen.' },
      { t: 'Reviews', p: 'Hoeveel nieuwe reviews je kreeg en welke score je vandaag hebt.' }
    ],
    gratis: ['Gratis eigen website met online bestellen', 'Gratis kassasysteem'],
    pakketten: [
      { n: 'Start', p: 199, l: ['4 Facebook- en Instagramposts', '4 stories', 'Grafisch ontwerp van posts', 'Teksten en hashtags', 'Planning en publicatie', 'Google-bedrijfsprofiel beheren'], o: 'Met beeldmateriaal dat je zelf aanlevert.' },
      { n: 'Groei', p: 499, top: true, l: ['2 cinematic reels', '6 Facebook- en Instagramposts', '8 stories', '10 professionele foodfoto\'s', '1 contentopname ter plaatse', 'Grafisch ontwerp, teksten en hashtags', 'Planning en publicatie', '1 advertentiecampagne', 'Google-bedrijfsprofiel beheren', 'Maximaal 15 Google-reviews beantwoorden', 'Maandelijks resultatenrapport'] },
      { n: 'Premium', p: 899, l: ['4 cinematic reels', '10 Facebook- en Instagramposts', '16 stories', '20 professionele foodfoto\'s', '1 contentopname ter plaatse', 'Grafisch ontwerp, teksten en hashtags', 'Planning en publicatie', '2 advertentiecampagnes', 'Google-bedrijfsprofiel beheren', 'Maximaal 30 Google-reviews beantwoorden', '1 e-mailmarketingcampagne', 'Maandelijkse marketingstrategie', 'Maandelijks resultatenrapport'] }
    ],
    extras: [
      ['1 cinematic reel', '€ 99'], ['3 cinematic reels', '€ 249'], ['6 cinematic reels', '€ 449'],
      ['Extra post', '€ 25'], ['Extra story', '€ 15'], ['10 professionele foodfoto\'s', '€ 99'],
      ['Advertentiecampagne', '€ 75'], ['E-mailmarketingcampagne', '€ 59'], ['Facebook en Instagram aanmaken', '€ 49'],
      ['Google-bedrijfsprofiel aanmaken', '€ 59'], ['TikTok-account aanmaken', '€ 49'], ['TikTok-beheer met bestaande reels', '€ 49/maand']
    ],
    voorwaarden: ['Alle prijzen exclusief btw', 'Advertentiebudget niet inbegrepen', 'Publicatie op zowel Facebook als Instagram', 'Video\'s van maximaal 30 seconden', 'Maximaal 2 correctierondes', 'Minimale abonnementsduur van 3 maanden', 'Eigen website en kassasysteem gratis bij elk pakket'],
    troeven: [
      { t: 'Meetbaar', p: 'We tellen bestellingen en omzet, niet alleen likes en volgers.' },
      { t: 'Alleen horeca', p: 'We werken voor restaurants, frituren, pizzeria\'s en snackbars. Dat is ons vak.' },
      { t: 'Wij komen langs', p: 'Beeld van je eigen keuken en je eigen gerechten, geen stockfoto\'s.' },
      { t: 'Eén aanspreekpunt', p: 'Een vraag of een aanpassing? Je belt of appt gewoon met ons.' }
    ]
  };
  var nr = function (i) { return (i < 9 ? '0' : '') + (i + 1); };
  var vul = function (sel, html) { [].forEach.call(document.querySelectorAll(sel), function (el) { el.innerHTML = html; }); };
  FF.teken = function () {
    vul('[data-diensten]', FF.diensten.map(function (d, i) {
      return '<article class="d" data-toon style="--i:' + i + '"><span class="d-nr">' + nr(i) + '</span><div class="d-ico">' + d.i + '</div><div class="d-t"><h3>' + d.t + '</h3><em>' + d.k + '</em><p>' + d.p + '</p></div></article>';
    }).join(''));
    vul('[data-werk]', FF.werk.map(function (w, i) {
      return '<a class="w" href="' + w.u + '" target="_blank" rel="noopener" data-toon style="--i:' + i + '"><figure><img src="/flitsfood/img/' + w.f + '.webp" alt="Website van ' + w.n + '" loading="lazy" width="1200" height="750"></figure><div class="w-t"><b>' + w.n + '</b><span>' + w.s + ' · ' + w.w + '</span><em>' + w.st + '</em></div></a>';
    }).join(''));
    vul('[data-stappen]', FF.stappen.map(function (s, i) {
      return '<li class="s" data-toon style="--i:' + i + '"><span class="s-nr">' + (i + 1) + '</span><h3>' + s.t + '</h3><p>' + s.p + '</p></li>';
    }).join(''));
    vul('[data-troeven]', FF.troeven.map(function (s, i) {
      return '<div class="t" data-toon style="--i:' + i + '"><h3>' + s.t + '</h3><p>' + s.p + '</p></div>';
    }).join(''));
    vul('[data-meten]', FF.meten.map(function (s, i) {
      return '<div class="t" data-toon style="--i:' + i + '"><h3>' + s.t + '</h3><p>' + s.p + '</p></div>';
    }).join(''));
    vul('[data-pakketten]', FF.pakketten.map(function (k, i) {
      return '<article class="pk' + (k.top ? ' top' : '') + '" data-toon style="--i:' + i + '">' + (k.top ? '<span class="pk-vlag">Onze aanrader</span>' : '') + '<h3>' + k.n + '</h3><p class="pk-prijs"><b>€ ' + k.p + '</b><span>per maand</span></p><ul>' + FF.gratis.map(function (x) { return '<li class="g">' + x + '</li>'; }).join('') + k.l.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul>' + (k.o ? '<small>' + k.o + '</small>' : '') + '<a class="knop" href="' + FF.contact + '&pakket=' + k.n.toLowerCase() + '">Kies ' + k.n + '</a></article>';
    }).join(''));
    vul('[data-extras]', FF.extras.map(function (x) { return '<div><dt>' + x[0] + '</dt><dd>' + x[1] + '</dd></div>'; }).join(''));
    vul('[data-voorwaarden]', FF.voorwaarden.map(function (x) { return '<li>' + x + '</li>'; }).join(''));
    vul('[data-beelden]', FF.werk.map(function (w) { return '<img src="/flitsfood/img/' + w.f + '.webp" alt="" width="1200" height="750">'; }).join(''));
    vul('[data-lint]', [0, 1, 2].map(function () { return FF.diensten.map(function (d) { return '<span>' + d.t + '</span>'; }).join(''); }).join(''));
    // Het draaiende wiel met onze sites: draait vanzelf, en je kunt het verslepen of wegvegen.
    [].forEach.call(document.querySelectorAll('[data-wiel]'), function (el) {
      var lijst = FF.werk.concat(FF.werk), stap = 360 / lijst.length;
      el.innerHTML = '<div class="wiel">' + lijst.map(function (w, i) {
        return '<a class="pol" href="' + w.u + '" target="_blank" rel="noopener" draggable="false" style="--a:' + (i * stap) + 'deg"' + (i >= FF.werk.length ? ' aria-hidden="true" tabindex="-1"' : '') + '><img src="/flitsfood/img/' + w.f + '.webp" alt="Website van ' + w.n + '" width="1200" height="750" draggable="false"><span>Werk ' + nr(i % FF.werk.length) + ' / ' + w.n + '</span></a>';
      }).join('') + '</div>';
      var wiel = el.firstChild, stil = matchMedia('(prefers-reduced-motion: reduce)').matches;
      var basis = stil ? 0 : -4.5, snel = basis, rot = 0, vorig = 0, inBeeld = false, bezig = false;
      var neer = null, sleept = false, versleept = false, lx = 0, lt = 0;
      var zet = function () { wiel.style.transform = 'rotate(' + rot.toFixed(3) + 'deg)'; };
      var stapje = function (nu) {
        bezig = false;
        var dt = Math.min(0.05, (nu - vorig) / 1000); vorig = nu;
        if (!sleept) { rot += snel * dt; snel += (basis - snel) * Math.min(1, dt * 1.8); zet(); }
        if (inBeeld && (!stil || sleept || Math.abs(snel) > 0.5)) start();
      };
      var start = function () { if (!bezig) { bezig = true; requestAnimationFrame(stapje); } };
      new IntersectionObserver(function (es) { inBeeld = es[0].isIntersecting; if (inBeeld) { vorig = performance.now(); start(); } }).observe(el);
      el.addEventListener('pointerdown', function (e) { if (e.button) return; neer = e.clientX; lx = e.clientX; lt = performance.now(); versleept = false; });
      el.addEventListener('pointermove', function (e) {
        if (neer === null) return;
        if (!sleept && Math.abs(e.clientX - neer) > 6) { sleept = versleept = true; el.classList.add('sleep'); try { el.setPointerCapture(e.pointerId); } catch (x) {} }
        if (!sleept) return;
        var R = wiel.firstChild.offsetWidth * 3.2, graden = (e.clientX - lx) / R * 57.2958, nu = performance.now(), dt = Math.max(0.008, (nu - lt) / 1000);
        rot += graden; snel = snel * 0.6 + (graden / dt) * 0.4; lx = e.clientX; lt = nu; zet();
      });
      var los = function () { neer = null; if (sleept) { sleept = false; el.classList.remove('sleep'); snel = Math.max(-140, Math.min(140, snel)); vorig = performance.now(); start(); } };
      el.addEventListener('pointerup', los); el.addEventListener('pointercancel', los);
      el.addEventListener('click', function (e) { if (versleept) { e.preventDefault(); versleept = false; } }, true);
      el.addEventListener('dragstart', function (e) { e.preventDefault(); });
      el.addEventListener('mouseenter', function () { if (!stil) basis = -1.2; });
      el.addEventListener('mouseleave', function () { if (!stil) basis = -4.5; });
      zet();
    });
    vul('[data-faq]', FF.faq.map(function (x, i) { return '<details data-toon style="--i:' + i + '"><summary>' + x[0] + '</summary><p>' + x[1] + '</p></details>'; }).join(''));
    // WhatsApp-knop rechtsonder.
    if (FF.whatsapp) {
      var wa = document.createElement('a');
      wa.className = 'wa';
      wa.href = 'https://wa.me/' + FF.whatsapp + '?text=' + encodeURIComponent('Hallo FlitsFood Studio, ik heb een vraag over jullie pakketten.');
      wa.target = '_blank'; wa.rel = 'noopener';
      wa.setAttribute('aria-label', 'Stuur ons een WhatsApp-bericht');
      wa.innerHTML = '<svg viewBox="0 0 32 32" aria-hidden="true"><path fill="currentColor" d="M16 3C9 3 3.3 8.6 3.3 15.6c0 2.4.7 4.7 1.9 6.7L3 29l6.9-2.1c1.9 1 4 1.6 6.1 1.6 7 0 12.7-5.6 12.7-12.6S23 3 16 3zm0 23.1c-2 0-3.9-.5-5.5-1.5l-.4-.2-4.1 1.2 1.3-4-.3-.4c-1.1-1.7-1.7-3.6-1.7-5.6C5.3 9.8 10.1 5.1 16 5.1s10.7 4.7 10.7 10.5S21.9 26.1 16 26.1zm5.9-7.8c-.3-.2-1.9-.9-2.2-1s-.5-.2-.7.2-.8 1-1 1.2-.4.2-.7.1c-.3-.2-1.4-.5-2.6-1.6-1-.9-1.6-1.9-1.8-2.2s0-.5.1-.6l.5-.6c.2-.2.2-.3.3-.6.1-.2 0-.4 0-.6l-1-2.4c-.3-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4s-1.1 1.1-1.1 2.7 1.2 3.1 1.3 3.3 2.3 3.5 5.6 4.9c.8.3 1.4.5 1.9.7.8.3 1.5.2 2.1.1.6-.1 1.9-.8 2.2-1.5s.3-1.4.2-1.5c-.1-.2-.3-.3-.6-.4z"/></svg><span>WhatsApp</span>';
      document.body.appendChild(wa);
    }
    // Blokken schuiven in beeld.
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }); }, { threshold: 0.12 });
    [].forEach.call(document.querySelectorAll('[data-toon]'), function (el) { io.observe(el); });
    document.documentElement.classList.add('klaar');
  };
  window.FF = FF;
})();

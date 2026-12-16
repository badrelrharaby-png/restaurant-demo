/* Gedeelde inhoud van de marketingsite (flitsfood.com/flitsfood, /flitsfood2, /flitsfood3).
   Eén plek voor teksten, diensten en voorbeelden; elke versie geeft er haar eigen vorm aan met CSS.
   De prijzen komen uit de prijslijst sociale media marketing (december 2026), exclusief btw. */
(function () {
  var ico = function (d) { return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + d + '</svg>'; };
  var FF = {
    contact: '/kennismaking/',
    mail: 'info@flitsfood.com',
    diensten: [
      { t: 'Eigen website', k: 'In de stijl van jouw zaak', p: 'Een site met je eigen naam, logo en kleuren. Geen sjabloon dat op tien andere zaken lijkt: elk ontwerp maken we voor één zaak.', i: ico('<rect x="3" y="4" width="18" height="16" rx="2.5"/><path d="M3 9h18M7 6.5h.01M10 6.5h.01"/>') },
      { t: 'Online bestellen', k: 'Zonder commissie per bestelling', p: 'Klanten bestellen en betalen rechtstreeks bij jou, voor afhalen of bezorgen. Jij houdt je marge en je klantgegevens.', i: ico('<path d="M5 7h14l-1.2 11a2 2 0 0 1-2 1.8H8.2a2 2 0 0 1-2-1.8z"/><path d="M9 10V6a3 3 0 0 1 6 0v4"/>') },
      { t: 'Kaart en foto\'s', k: 'Wij zetten alles online', p: 'Je volledige kaart met keuzes, extra\'s en foto\'s. Jij hoeft niets in te tikken, en een prijs aanpassen kan daarna in een paar tikken.', i: ico('<path d="M6 3h9l4 4v14H6z"/><path d="M14 3v5h5M9 12h7M9 16h5"/>') },
      { t: 'Keuken en kassa', k: 'Bestellingen op een tablet', p: 'Elke bestelling komt met een duidelijk signaal binnen in de keuken, klaar voor de bonprinter. Met historiek, terugbetalen en een overzicht per dag.', i: ico('<rect x="5" y="3" width="14" height="18" rx="2.5"/><path d="M9 7h6M9 11h6M9 15h3M11 18.5h2"/>') },
      { t: 'QR-stickers en drukwerk', k: 'Van toonbank tot bezorgzak', p: 'Stickers en flyers met een QR-code naar je eigen bestelpagina. Drukklaar aangeleverd, in de stijl van je site.', i: ico('<rect x="3.5" y="3.5" width="6.5" height="6.5" rx="1"/><rect x="14" y="3.5" width="6.5" height="6.5" rx="1"/><rect x="3.5" y="14" width="6.5" height="6.5" rx="1"/><path d="M14 14h3v3h-3zM20.5 14v6.5H17M14 20.5h.01"/>') },
      { t: 'Video en sociale media', k: 'Beelden van je eigen zaak', p: 'Korte video\'s en advertenties voor Facebook, Instagram en TikTok. Gefilmd in jouw keuken, gemonteerd door ons.', i: ico('<rect x="3" y="5" width="13" height="14" rx="2.5"/><path d="m16 10 5-3v10l-5-3z"/>') },
      { t: 'E-mailmarketing', k: 'Hou vaste klanten warm', p: 'Acties en nieuws per mail naar klanten die daar zelf voor kozen. Wij maken de campagne op, jij keurt ze goed.', i: ico('<rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="m4 7 8 6 8-6"/>') },
      { t: 'FlitsFood marketplace', k: 'Extra klanten uit de buurt', p: 'Sta ook op flitsfood.com, waar mensen in de buurt eten bestellen, flitsdeals vinden en cashback sparen bij jouw zaak.', i: ico('<path d="M13 3 5 13h6l-1 8 8-10h-6z"/>') }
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
      { t: 'Kennismaking', p: 'Een kwartiertje, bij jou in de zaak of aan de telefoon. Je vertelt wat je nodig hebt, wij tonen wat kan.' },
      { t: 'Ontwerp', p: 'Wij maken een voorstel in de stijl van je zaak. Je ziet het op je eigen gsm voor je iets beslist.' },
      { t: 'Kaart en foto\'s', p: 'Wij zetten je kaart, prijzen, keuzes en foto\'s online en stellen bezorgen en afhalen in.' },
      { t: 'Live', p: 'Je site gaat open. Je krijgt QR-stickers, een tablet voor de keuken en uitleg voor je team.' }
    ],
    pakketten: [
      { n: 'Starter', p: 149, l: ['4 Facebook- en Instagramposts', '4 stories', 'Grafisch ontwerp van posts', 'Teksten en hashtags', 'Planning en publicatie', 'Google-bedrijfsprofiel beheren'], o: 'Beeldmateriaal aangeleverd door de klant.' },
      { n: 'Standard', p: 299, l: ['1 cinematic reel', '6 Facebook- en Instagramposts', '6 stories', '10 professionele foodfoto\'s', '1 contentopname ter plaatse', 'Grafisch ontwerp, teksten en hashtags', 'Planning en publicatie', 'Google-bedrijfsprofiel beheren', 'Maximaal 15 Google-reviews beantwoorden'] },
      { n: 'Growth', p: 499, top: true, l: ['3 cinematic reels', '8 Facebook- en Instagramposts', '12 stories', '15 professionele foodfoto\'s', '1 contentopname ter plaatse', 'Grafisch ontwerp, teksten en hashtags', 'Planning en publicatie', '1 advertentiecampagne', 'Google-bedrijfsprofiel beheren', 'Maximaal 30 Google-reviews beantwoorden', 'Maandelijks resultatenrapport'] },
      { n: 'Premium', p: 899, l: ['6 cinematic reels', '12 Facebook- en Instagramposts', '20 stories', '30 professionele foodfoto\'s', '2 contentopnames ter plaatse', 'Grafisch ontwerp, teksten en hashtags', 'Planning en publicatie', '2 advertentiecampagnes', 'Google-bedrijfsprofiel beheren', 'Maximaal 50 Google-reviews beantwoorden', '1 e-mailmarketingcampagne', 'Maandelijkse marketingstrategie', 'Maandelijks resultatenrapport'] }
    ],
    extras: [
      ['1 cinematic reel', '€ 99'], ['3 cinematic reels', '€ 249'], ['6 cinematic reels', '€ 449'],
      ['Extra post', '€ 25'], ['Extra story', '€ 15'], ['10 professionele foodfoto\'s', '€ 99'],
      ['Advertentiecampagne', '€ 75'], ['E-mailmarketingcampagne', '€ 59'], ['Facebook en Instagram aanmaken', '€ 49'],
      ['Google-bedrijfsprofiel aanmaken', '€ 59'], ['TikTok-account aanmaken', '€ 49'], ['TikTok-beheer met bestaande reels', '€ 49/maand']
    ],
    voorwaarden: ['Alle prijzen exclusief btw', 'Advertentiebudget niet inbegrepen', 'Publicatie op zowel Facebook als Instagram', 'Video\'s van maximaal 30 seconden', 'Maximaal 2 correctierondes', 'Minimale abonnementsduur van 3 maanden', 'FlitsFood softwarepakket afzonderlijk voor € 10/maand'],
    troeven: [
      { t: 'Geen commissie', p: 'Op je eigen website betaal je geen percentage per bestelling.' },
      { t: 'Jouw naam vooraan', p: 'Klanten zien jouw zaak en jouw logo, niet dat van een platform.' },
      { t: 'Wij doen het werk', p: 'Ontwerp, kaart, foto\'s en opstart: je hoeft er zelf geen avond voor op te offeren.' },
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
    vul('[data-pakketten]', FF.pakketten.map(function (k, i) {
      return '<article class="pk' + (k.top ? ' top' : '') + '" data-toon style="--i:' + i + '">' + (k.top ? '<span class="pk-vlag">Onze aanrader</span>' : '') + '<h3>' + k.n + '</h3><p class="pk-prijs"><b>€ ' + k.p + '</b><span>per maand</span></p><ul>' + k.l.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul>' + (k.o ? '<small>' + k.o + '</small>' : '') + '<a class="knop" href="' + FF.contact + '">Kies ' + k.n + '</a></article>';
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
    // Wisselknop tussen de drie versies (alleen voor het nakijken van het concept).
    var v = document.body.getAttribute('data-versie');
    var w = document.createElement('nav');
    w.className = 'versies';
    w.setAttribute('aria-label', 'Versie kiezen');
    w.innerHTML = '<span>Versie</span>' + [['1', '/flitsfood/'], ['2', '/flitsfood2/'], ['3', '/flitsfood3/']].map(function (x) { return '<a href="' + x[1] + '"' + (x[0] === v ? ' aria-current="page"' : '') + '>' + x[0] + '</a>'; }).join('');
    document.body.appendChild(w);
    // Blokken schuiven in beeld.
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }); }, { threshold: 0.12 });
    [].forEach.call(document.querySelectorAll('[data-toon]'), function (el) { io.observe(el); });
    document.documentElement.classList.add('klaar');
  };
  window.FF = FF;
})();

/* Mohamed Shiras, portfolio interactions */
(function () {
  'use strict';

  var root = document.documentElement;
  var $ = function (s, el) { return (el || document).querySelector(s); };
  var $$ = function (s, el) { return Array.from((el || document).querySelectorAll(s)); };
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var EMAIL = 'mhdshiras.dev@gmail.com';

  /* Edit project details here. Keys match data-project in index.html. */
  var PROJECTS = {
    saferide: {
      title: 'Safe Ride',
      text: 'A companion app for a smart helmet. Sensors on an ESP8266 board send rider safety data to Firebase Realtime Database, and the Flutter app monitors it and triggers alerts on the go.',
      stack: ['Flutter', 'ESP8266', 'Firebase Realtime Database', 'IoT'],
      links: [['GitHub', 'https://github.com/mohamedshiras/safe-ride/']]
    },
    quickbid: {
      title: 'QuickBid',
      text: 'A web-based auction platform that handles real-time bidding, item listings and user management on top of a structured relational database.',
      stack: ['Java', 'Spring Boot', 'MySQL', 'HTML'],
      links: [['GitHub', 'https://github.com/mohamedshiras/QuickBid']]
    },
    carelink: {
      title: 'CareLink',
      text: 'A web application for managing healthcare services, with a machine learning model for disease prediction.',
      stack: ['React', 'Node.js', 'Python', 'Machine learning'],
      links: [['Frontend', 'https://github.com/MohamedShiras/carelink-frontend'], ['Backend', 'https://github.com/MohamedShiras/carelink-backend']]
    },
    hkzmart: {
      title: 'HKZ Mart',
      text: 'An online store for handmade gifts and accessories, with a responsive interface and Firebase-backed product management.',
      stack: ['JavaScript', 'Firebase', 'HTML', 'CSS'],
      links: [] /* domain expired; when renewed: ['Visit the store', 'https://hkzmart.live'] */
    },
    wearme: {
      title: 'WearMe',
      text: "A machine learning system that predicts and recommends men's outfits using computer vision and pose estimation, trained on curated data.",
      stack: ['Python', 'MediaPipe', 'Scikit-learn', 'Pandas', 'Jupyter'],
      links: [['GitHub', 'https://github.com/mohamedshiras/Outfit_Prediction_System']]
    },
    serendib: {
      title: 'Serendib',
      text: 'An Android community app for apartment residents: repair requests, complaints and announcements, with automated email notifications.',
      stack: ['Java', 'Kotlin', 'Android Studio', 'Supabase', 'EmailJS'],
      links: [['GitHub', 'https://github.com/mohamedshiras/ApartmentManagementSystem']]
    }
  };

  /* Year */
  $$('[data-year]').forEach(function (el) { el.textContent = Math.max(2027, new Date().getFullYear()); });

  /* Theme */
  var themeBtn = $('.theme-toggle');
  function syncTheme() {
    var dark = root.dataset.theme === 'dark';
    themeBtn.setAttribute('aria-pressed', dark);
    $('meta[name="theme-color"]').content = dark ? '#10130e' : '#eff2ea';
  }
  themeBtn.addEventListener('click', function () {
    root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
    try { localStorage.setItem('theme', root.dataset.theme); } catch (e) {}
    syncTheme();
  });
  syncTheme();

  /* Hero letters */
  var n = 0;
  $$('.line').forEach(function (line) {
    var text = line.textContent;
    line.textContent = '';
    Array.from(text).forEach(function (ch) {
      var s = document.createElement('span');
      s.textContent = ch;
      s.style.setProperty('--i', n++);
      if (ch === ';') s.className = 'end';
      line.appendChild(s);
    });
  });

  /* Hero code: full-width columns, or blocks scattered at random (data-code in index.html).
     A faint layer is always visible; a bright copy is revealed around the pointer. */
  var hero = $('.hero'), code = $('.hero-code'), lit = null, codeW = 0;
  var SNIPPETS = [
    'class MohamedShiras {\n  String name = "Mohamed Shiras";\n  String role = "Software Engineer";\n  String base = "Galle, Sri Lanka";\n\n  List<String> builds = [\n    "Web apps", "Mobile apps", "IoT",\n  ];\n}',
    'String work =\n  "QA Engineer Intern, BotCalm";',
    'Map<String, String> study = {\n  "school": "NIBM",\n  "course": "HND, Software Engineering",\n};',
    'bool isHiring() => true;'
  ].concat(Object.keys(PROJECTS).map(function (k) {
    var p = PROJECTS[k];
    return 'final ' + k + ' = Project(\n  title: "' + p.title + '",\n  stack: [\n    "' + p.stack.join('",\n    "') + '",\n  ],\n);';
  }));
  if (window.matchMedia('(hover: hover)').matches) {
    lit = code.cloneNode(false);
    lit.classList.add('lit');
    code.after(lit);
    hero.addEventListener('pointermove', function (e) {
      var r = hero.getBoundingClientRect();
      lit.style.setProperty('--x', e.clientX - r.left + 'px');
      lit.style.setProperty('--y', e.clientY - r.top + 'px');
      lit.classList.add('on');
    });
    hero.addEventListener('pointerleave', function () { lit.classList.remove('on'); });
  }
  function fillColumns() {
    var text = [
      'class MohamedShiras {',
      '  String name = "Mohamed Shiras";',
      '  String role = "Software Engineer";',
      '  String base = "Galle, Sri Lanka";',
      '  String work = "QA Engineer Intern, BotCalm";',
      '',
      '  List<String> builds = [',
      '    "Web apps", "Mobile apps", "IoT",',
      '  ];',
      '',
      '  Map<String, String> study = {',
      '    "school": "NIBM",',
      '    "course": "HND, Software Engineering",',
      '  };',
      '',
      '  bool isHiring() => true;',
      '}',
      ''
    ].join('\n') + '\n' + SNIPPETS.filter(function (s) { return s.indexOf('final ') === 0; }).join('\n\n') + '\n\n';
    code.textContent = text.repeat(4); /* enough to fill wide screens */
    if (lit) lit.textContent = code.textContent;
  }
  function scatter() {
    var H = hero.getBoundingClientRect(), GAP = 20, EDGE = 16;
    if (H.width === codeW) return;
    codeW = H.width;
    code.textContent = '';
    /* Areas to keep clear, then every snippet already placed */
    var taken = $$('[data-slot="from"], .hero-foot > span').map(function (el) {
      var r = el.getBoundingClientRect();
      return { x: r.left - H.left, y: r.top - H.top, w: r.width, h: r.height };
    });
    var bar = $('.site-header').getBoundingClientRect();
    taken.push({ x: bar.left - H.left, y: 0, w: bar.width, h: 80 });
    var placed = [];
    var count = Math.max(5, Math.round(H.width * H.height / 50000)) /* bigger number = less code */;
    var shuffle = function () { return SNIPPETS.slice().sort(function () { return Math.random() - 0.5; }); };
    var queue = [];
    while (queue.length < count) queue = queue.concat(shuffle());
    queue.slice(0, count).forEach(function (text) {
      var el = document.createElement('code');
      el.textContent = text;
      code.appendChild(el);
      var w = el.offsetWidth, h = el.offsetHeight, best = null, bestD = -1;
      for (var i = 0; i < 600; i++) {
        var x = EDGE + Math.random() * (H.width - w - EDGE * 2), y = EDGE + Math.random() * (H.height - h - EDGE * 2);
        var clash = taken.concat(placed).some(function (r) {
          return x < r.x + r.w + GAP && x + w + GAP > r.x && y < r.y + r.h + GAP && y + h + GAP > r.y;
        });
        if (clash) continue;
        var d = placed.reduce(function (m, r) {
          var gap = Math.hypot(x + w / 2 - r.x - r.w / 2, y + h / 2 - r.y - r.h / 2);
          return Math.min(m, r.text === text ? gap / 3 : gap); /* keep repeats far apart */
        }, 1e6);
        if (d > bestD) { bestD = d; best = { x: x, y: y, w: w, h: h, text: text }; }
        if (i > 25 && best) break;
      }
      if (!best) return el.remove();
      placed.push(best);
      el.style.left = best.x + 'px';
      el.style.top = best.y + 'px';
    });
    if (lit) lit.innerHTML = code.innerHTML;
  }
  if (code.dataset.code === 'scattered') {
    (document.fonts ? document.fonts.ready : Promise.resolve()).then(scatter);
    window.addEventListener('resize', scatter);
  } else {
    fillColumns();
  }

  /* Portrait travels from the hero to the about section, turning to its colour side */
  var stage = $('.stage'), from = $('[data-slot="from"]'), to = $('[data-slot="to"]');
  var mover = $('.traveller'), card = $('.card'), a, b, end;
  var trail = $('.trail'), trailTop, trailH;

  function measure() {
    var s = stage.getBoundingClientRect();
    function box(el) {
      var r = el.getBoundingClientRect();
      return { x: r.left - s.left, y: r.top - s.top, w: r.width, h: r.height };
    }
    a = box(from); b = box(to);
    end = Math.max(1, b.y + b.h / 2 - innerHeight / 2);
    mover.style.width = b.w + 'px';
    mover.style.height = b.h + 'px';
    var t = trail.getBoundingClientRect();
    trailTop = t.top + scrollY; trailH = t.height;
    draw();
  }
  function draw() {
    if (reduced) return;
    var t = Math.min(1, Math.max(0, scrollY / end));
    var e = t * t * (3 - 2 * t);
    var mix = function (p, q) { return p + (q - p) * e; };
    mover.style.transformOrigin = '0 0';
    mover.style.transform = 'translate(' + mix(a.x, b.x) + 'px,' + mix(a.y, b.y) + 'px) scale(' + mix(a.w / b.w, 1) + ')';
    card.style.transform = 'rotateY(' + 180 * e + 'deg)';
    var p = (scrollY + innerHeight * 0.85 - trailTop) / Math.max(trailH, innerHeight * 0.5);
    trail.style.setProperty('--p', Math.min(1, Math.max(0, p)));
  }
  if (!reduced) root.classList.add('travels');
  measure();
  new ResizeObserver(measure).observe(document.body);
  window.addEventListener('resize', measure);
  window.addEventListener('load', measure);
  if (document.fonts) document.fonts.ready.then(measure);
  var queued = false;
  window.addEventListener('scroll', function () {
    if (queued) return;
    queued = true;
    requestAnimationFrame(function () { queued = false; draw(); });
  }, { passive: true });

  /* Current section in the menu */
  var links = $$('.menu nav a[href^="#"]');
  var spy = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      var link = links.find(function (l) { return l.hash === '#' + en.target.id; });
      if (en.isIntersecting) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
  }, { rootMargin: '-45% 0px -54% 0px' });
  links.forEach(function (l) { spy.observe($(l.hash)); });

  /* Dialogs: close button, backdrop click */
  $$('dialog').forEach(function (d) {
    d.addEventListener('click', function (e) {
      if (e.target === d || e.target.closest('[data-close]')) d.close();
    });
  });
  var menu = $('#menu');
  $('.menu-btn').addEventListener('click', function () { menu.showModal(); });
  $$('nav a', menu).forEach(function (l) { l.addEventListener('click', function () { menu.close(); }); });

  /* Project folders */
  var panel = $('#panel');
  $$('.folder').forEach(function (f) {
    f.setAttribute('aria-haspopup', 'dialog');
    f.addEventListener('click', function (e) {
      if (e.ctrlKey || e.metaKey || e.shiftKey) return;
      e.preventDefault();
      var p = PROJECTS[f.dataset.project];
      $('h2', panel).textContent = p.title;
      $('.panel-text', panel).textContent = p.text;
      $('.panel-img img', panel).src = $('img', f).src;
      $('.tags', panel).replaceChildren.apply($('.tags', panel), p.stack.map(function (s) {
        var li = document.createElement('li'); li.textContent = s; return li;
      }));
      $('.actions', panel).replaceChildren.apply($('.actions', panel), p.links.map(function (l) {
        var el = document.createElement('a');
        el.className = 'btn'; el.href = l[1]; el.target = '_blank'; el.rel = 'noopener'; el.textContent = l[0];
        return el;
      }));
      panel.showModal();
      panel.scrollTop = 0;
    });
  });

  /* Contact */
  $('.copy').addEventListener('click', function () {
    var out = $('.copied');
    var say = function (m) { out.textContent = m; setTimeout(function () { out.textContent = ''; }, 2500); };
    if (!navigator.clipboard) return say('Select the address to copy it');
    navigator.clipboard.writeText(EMAIL).then(function () { say('Copied'); }, function () { say('Select the address to copy it'); });
  });
  $('.contact-form').addEventListener('submit', function (e) {
    e.preventDefault();
    var d = new FormData(this);
    location.href = 'mailto:' + EMAIL + '?subject=' + encodeURIComponent('Portfolio message from ' + d.get('name')) +
      '&body=' + encodeURIComponent(d.get('message') + '\n\n' + d.get('name') + '\n' + d.get('email'));
  });
})();

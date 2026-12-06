/* Abby Geigerman site: colour mode, phone menu, announcement bar, book-spine shelves. No dependencies. */
(function () {
  var root = document.documentElement;
  var store = {
    get: function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set: function (k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  };
  function isEvening() { return root.getAttribute('data-theme') === 'evening'; }

  /* ---- Colour mode ---- */
  var toggle = document.querySelector('[data-theme-toggle]');
  function syncMode() {
    var evening = isEvening();
    root.setAttribute('data-mode', evening ? 'evening' : 'light-a');
    if (toggle) toggle.setAttribute('aria-label', evening ? 'Switch to light mode' : 'Switch to evening mode');
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', evening ? '#29100c' : '#eee8d1');
    drawShelves();
  }
  if (toggle) toggle.addEventListener('click', function () {
    var next = isEvening() ? 'light-a' : 'evening';
    root.setAttribute('data-theme', next);
    store.set('theme', next);
    syncMode();
  });

  /* ---- Phone menu ---- */
  var nav = document.getElementById('site-nav');
  var menuBtn = document.querySelector('[data-menu-toggle]');
  function setMenu(open) {
    if (!nav || !menuBtn) return;
    nav.classList.toggle('nav-open', open);
    menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    menuBtn.querySelector('span').textContent = open ? 'Close' : 'Menu';
  }
  if (menuBtn) {
    menuBtn.addEventListener('click', function () { setMenu(!nav.classList.contains('nav-open')); });
    nav.addEventListener('click', function (e) { if (e.target.closest('.nav-links a')) setMenu(false); });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && nav.classList.contains('nav-open')) { setMenu(false); menuBtn.focus(); }
    });
    window.matchMedia('(min-width: 760px)').addEventListener('change', function (m) { if (m.matches) setMenu(false); });
  }

  /* ---- Announcement bar ---- */
  var bar = document.getElementById('announce');
  if (bar) {
    var key = 'announce-' + bar.getAttribute('data-id');
    if (store.get(key) === 'closed') bar.hidden = true;
    bar.querySelector('[data-dismiss]').addEventListener('click', function () { bar.hidden = true; store.set(key, 'closed'); });
  }

  /* ---- Book-spine shelves ---- */
  // [width, height %, spine colour 1-4]. Slate (4) always sits beside a lighter spine for Evening contrast.
  var LEFT = [[34,78,1],[22,64,3],[40,88,2],[28,70,4],[36,82,3],[24,60,1],[44,92,2],[30,74,3],[26,84,4],[38,68,2],[32,90,1],[28,72,3],[36,86,2]];
  var RIGHT = [[30,86,2],[42,72,1],[24,90,3],[34,66,4],[28,80,2],[40,94,1],[22,70,3],[36,84,2],[30,62,4],[44,88,3],[26,76,1],[34,82,2],[28,68,3]];
  var shelves = document.querySelectorAll('[data-shelf]');
  function cssVar(n) { return getComputedStyle(root).getPropertyValue(n).trim(); }
  function spine(x, w, h, H, c, g) {
    var y = H - 1 - h, col = cssVar('--spine-' + c), b1 = y + h * 0.14, b2 = y + h * 0.78;
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="2" fill="' + col + '"/>' +
      '<rect x="' + x + '" y="' + b1 + '" width="' + w + '" height="3" fill="' + g + '"/>' +
      '<rect x="' + x + '" y="' + (b1 + 7) + '" width="' + w + '" height="2" fill="' + g + '"/>' +
      '<rect x="' + x + '" y="' + b2 + '" width="' + w + '" height="2" fill="' + g + '"/>' +
      '<rect x="' + x + '" y="' + (b2 + 6) + '" width="' + w + '" height="3" fill="' + g + '"/>';
  }
  function drawShelf(el) {
    var svg = el.querySelector('svg'), W = el.clientWidth, H = el.clientHeight;
    if (!svg || !W || !H) return;
    var cover = el.querySelector('.faceout');
    var cw = cover ? cover.clientWidth : 0, gap = cover ? 12 : 1;
    var g = cssVar('--ground'), scale = Math.max(0.55, Math.min(1, W / 1000)), out = '', x, i, s, w;
    x = (W - cw) / 2 - gap;
    for (i = 0; i < LEFT.length; i++) { s = LEFT[i]; w = s[0] * scale; x -= w; if (x < 0) break; out += spine(x, w, H * s[1] / 100 * 0.94, H, s[2], g); x -= 3; }
    x = (W + cw) / 2 + gap;
    for (i = 0; i < RIGHT.length; i++) { s = RIGHT[i]; w = s[0] * scale; if (x + w > W) break; out += spine(x, w, H * s[1] / 100 * 0.94, H, s[2], g); x += w + 3; }
    out += '<rect x="0" y="' + (H - 1) + '" width="' + W + '" height="1" fill="' + cssVar('--ink') + '" opacity=".45"/>';
    svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
    svg.innerHTML = out;
  }
  function drawShelves() { for (var i = 0; i < shelves.length; i++) drawShelf(shelves[i]); }
  if (shelves.length && 'ResizeObserver' in window) {
    var shelfObserver = new ResizeObserver(drawShelves);
    for (var j = 0; j < shelves.length; j++) shelfObserver.observe(shelves[j]);
    var cover = document.querySelector('.faceout img');
    if (cover && !cover.complete) cover.addEventListener('load', drawShelves);
  }

  syncMode();
})();

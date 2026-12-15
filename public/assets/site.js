// Small behaviours only: mobile nav, open-now status, gallery lightbox + filters, menu tab highlight, inquiry email.
(function () {
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  // A link to a section (/menus/#brunch) can land in the wrong place when the web fonts load late and
  // shift the page, so jump again once fonts are ready.
  if (location.hash.length > 1 && document.fonts && document.fonts.ready) {
    document.fonts.ready.then(function () {
      var target = document.getElementById(location.hash.slice(1));
      if (target) target.scrollIntoView({ behavior: 'instant', block: 'start' });
    });
  }

  // Pop-up, one for the Rooftop pages and one for the Penthouse pages (set in src/content.mjs). Stops by itself once its end time has passed.
  var promoRaw = document.body.getAttribute('data-promo');
  if (promoRaw && typeof HTMLDialogElement !== 'undefined') {
    try {
      var promo = JSON.parse(promoRaw), key = 'promo-closed-' + promo.id, closedAt = 0;
      try { closedAt = parseInt(localStorage.getItem(key) || '0', 10); } catch (e) { /* storage blocked */ }
      if (Date.now() < Date.parse(promo.until) && Date.now() - closedAt > 24 * 60 * 60 * 1000) {
        var pd = document.createElement('dialog');
        pd.className = 'promo';
        pd.setAttribute('aria-label', promo.label);
        pd.innerHTML = '<button type="button" class="promo-close" aria-label="Close">\u00d7</button><a target="_blank" rel="noopener"><img></a>';
        $('a', pd).href = promo.url;
        $('img', pd).width = promo.width || 900; $('img', pd).height = promo.height || 1350;
        $('img', pd).src = promo.image; $('img', pd).alt = promo.alt;
        document.body.appendChild(pd);
        pd.addEventListener('close', function () { try { localStorage.setItem(key, String(Date.now())); } catch (e) { /* storage blocked */ } });
        pd.addEventListener('click', function (e) { if (e.target === pd || e.target.classList.contains('promo-close')) pd.close(); });
        $('img', pd).addEventListener('load', function () { if (!pd.open) pd.showModal(); });
      }
    } catch (e) { /* no pop-up */ }
  }

  // Accessibility toolbar: a floating button that opens display options. Choices are remembered per browser.
  (function () {
    var root = document.documentElement, KEY = 'a11y-prefs', prefs = { size: 0 };
    try { prefs = JSON.parse(localStorage.getItem(KEY)) || prefs; } catch (e) { /* storage blocked */ }
    var toggles = [
      ['contrast', 'High contrast'],
      ['links', 'Highlight links and buttons'],
      ['titles', 'Mark headings'],
      ['font', 'Readable font'],
      ['motion', 'Stop animations'],
    ];
    var apply = function () {
      toggles.forEach(function (t) { root.classList.toggle('a11y-' + t[0], !!prefs[t[0]]); });
      root.style.fontSize = prefs.size ? (100 + prefs.size * 12.5) + '%' : '';
      try { localStorage.setItem(KEY, JSON.stringify(prefs)); } catch (e) { /* storage blocked */ }
    };
    apply();

    var btn = document.createElement('button');
    btn.type = 'button'; btn.className = 'a11y-btn';
    btn.setAttribute('aria-label', 'Accessibility options'); btn.setAttribute('aria-expanded', 'false'); btn.setAttribute('aria-controls', 'a11y-panel');
    btn.innerHTML = '<svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="4.6" r="1.7" fill="currentColor" stroke="none"/><path d="M4.5 8.6c2.4.9 4.9 1.3 7.5 1.3s5.1-.4 7.5-1.3"/><path d="M12 9.9v5.2M12 15.1l-3.2 5.9M12 15.1l3.2 5.9"/></svg>';
    var panel = document.createElement('div');
    panel.id = 'a11y-panel'; panel.className = 'a11y-panel'; panel.hidden = true;
    panel.setAttribute('role', 'region'); panel.setAttribute('aria-label', 'Accessibility options');
    panel.innerHTML = '<div class="a11y-head"><strong>Accessibility</strong><button type="button" data-a11y="close" aria-label="Close accessibility options">\u00d7</button></div>' +
      '<div class="a11y-size"><span>Text size</span><button type="button" data-a11y="smaller" aria-label="Decrease text size">A\u2212</button><button type="button" data-a11y="larger" aria-label="Increase text size">A+</button></div>' +
      toggles.map(function (t) { return '<button type="button" class="a11y-opt" data-a11y="' + t[0] + '" aria-pressed="false">' + t[1] + '</button>'; }).join('') +
      '<button type="button" class="a11y-reset" data-a11y="reset">Reset</button>';
    document.body.appendChild(btn); document.body.appendChild(panel);

    var sync = function () {
      toggles.forEach(function (t) { $('[data-a11y="' + t[0] + '"]', panel).setAttribute('aria-pressed', prefs[t[0]] ? 'true' : 'false'); });
      $('[data-a11y="smaller"]', panel).disabled = (prefs.size || 0) <= 0;
      $('[data-a11y="larger"]', panel).disabled = (prefs.size || 0) >= 4;
    };
    var setOpen = function (open) {
      panel.hidden = !open; btn.setAttribute('aria-expanded', open ? 'true' : 'false');
      if (open) { sync(); $('[data-a11y="close"]', panel).focus(); } else { btn.focus(); }
    };
    btn.addEventListener('click', function () { setOpen(panel.hidden); });
    panel.addEventListener('keydown', function (e) { if (e.key === 'Escape') setOpen(false); });
    panel.addEventListener('click', function (e) {
      var b = e.target.closest('[data-a11y]'); if (!b) return;
      var k = b.getAttribute('data-a11y');
      if (k === 'close') return setOpen(false);
      if (k === 'reset') prefs = { size: 0 };
      else if (k === 'larger') prefs.size = Math.min(4, (prefs.size || 0) + 1);
      else if (k === 'smaller') prefs.size = Math.max(0, (prefs.size || 0) - 1);
      else prefs[k] = !prefs[k];
      apply(); sync();
    });
  })();

  // Limited-time menu sections remove themselves once their end date has passed.
  $$('[data-until]').forEach(function (el) { if (Date.now() >= Date.parse(el.getAttribute('data-until'))) el.remove(); });

  // Mobile nav
  var btn = $('.menu-btn'), nav = $('.nav');
  if (btn && nav) {
    btn.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
      btn.textContent = open ? 'Close' : 'Menu';
    });
  }

  // Open-now status, computed in New York time from the hours embedded in the page
  var statusEl = $('[data-hours]');
  if (statusEl) {
    try {
      var hours = JSON.parse(statusEl.getAttribute('data-hours')); // index 0 = Monday
      var parts = new Intl.DateTimeFormat('en-US', { timeZone: 'America/New_York', weekday: 'short', hour: 'numeric', minute: 'numeric', hour12: false }).formatToParts(new Date());
      var get = function (t) { return parts.filter(function (p) { return p.type === t; })[0].value; };
      var idx = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].indexOf(get('weekday'));
      var now = (parseInt(get('hour'), 10) % 24) + parseInt(get('minute'), 10) / 60;
      var fmt = function (h) { h = h % 24; var ap = h >= 12 ? 'pm' : 'am'; var x = h % 12 || 12; return x + ap; };
      var today = hours[idx], prev = hours[(idx + 6) % 7], msg, on = false;
      if (prev.open !== null && prev.close > 24 && now < prev.close - 24) { on = true; msg = 'Open now until ' + fmt(prev.close); }
      else if (today.open !== null && now >= today.open && now < today.close) { on = true; msg = 'Open now until ' + fmt(today.close); }
      else if (today.open !== null && now < today.open) { msg = 'Opens today at ' + fmt(today.open); }
      else {
        for (var i = 1; i <= 7; i++) { var d = hours[(idx + i) % 7]; if (d.open !== null) { msg = 'Closed now. Opens ' + (i === 1 ? 'tomorrow' : d.day) + ' at ' + fmt(d.open); break; } }
      }
      var out = $('[data-status]'); if (out) { out.innerHTML = '<span class="dot' + (on ? ' on' : '') + '"></span><strong>' + msg + '</strong>'; }
      $$('[data-day]').forEach(function (li) { if (parseInt(li.getAttribute('data-day'), 10) === idx) li.classList.add('today'); });
    } catch (e) { /* leave the static hours in place */ }
  }

  // Gallery filters
  var filters = $$('.filters button');
  filters.forEach(function (b) {
    b.addEventListener('click', function () {
      filters.forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
      var f = b.getAttribute('data-filter');
      $$('.masonry button').forEach(function (t) { t.hidden = f !== 'all' && t.getAttribute('data-cat') !== f; });
    });
  });

  // Lightbox
  var thumbs = $$('.masonry button');
  if (thumbs.length && typeof HTMLDialogElement !== 'undefined') {
    var dlg = document.createElement('dialog');
    dlg.className = 'lightbox';
    dlg.innerHTML = '<img alt=""><div class="lb-bar"><span></span><div><button type="button" data-step="-1">Previous</button> <button type="button" data-step="1">Next</button> <button type="button" data-close>Close</button></div></div>';
    document.body.appendChild(dlg);
    var cur = 0;
    var visible = function () { return thumbs.filter(function (t) { return !t.hidden; }); };
    var show = function (i) {
      var v = visible(); cur = (i + v.length) % v.length;
      var im = $('img', v[cur]);
      $('img', dlg).src = v[cur].getAttribute('data-full'); $('img', dlg).alt = im.alt;
      $('span', dlg).textContent = im.alt;
    };
    thumbs.forEach(function (t) { t.addEventListener('click', function () { show(visible().indexOf(t)); dlg.showModal(); }); });
    dlg.addEventListener('click', function (e) {
      if (e.target === dlg || e.target.hasAttribute('data-close')) dlg.close();
      var s = e.target.getAttribute && e.target.getAttribute('data-step'); if (s) show(cur + parseInt(s, 10));
    });
    dlg.addEventListener('keydown', function (e) { if (e.key === 'ArrowRight') show(cur + 1); if (e.key === 'ArrowLeft') show(cur - 1); });
  }

  // Menu tabs: highlight the section in view
  var tabs = $$('.tabs a');
  if (tabs.length && 'IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) tabs.forEach(function (a) { a.classList.toggle('on', a.getAttribute('href') === '#' + e.target.id); }); });
    }, { rootMargin: '-30% 0px -60% 0px' });
    $$('.menu-sec').forEach(function (s) { io.observe(s); });
  }

  // Inquiry form: there is no server behind this static site, so the form opens a pre-filled email.
  var form = $('form.inquiry');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var d = new FormData(form), lines = [];
      d.forEach(function (v, k) { if (v) lines.push(k + ': ' + v); });
      var subject = (form.getAttribute('data-subject') || 'Event inquiry') + (d.get('Event type') ? ' - ' + d.get('Event type') : '');
      window.location.href = 'mailto:' + form.getAttribute('data-to') + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(lines.join('\n'));
      var note = $('.sent', form); if (note) note.hidden = false;
    });
  }
})();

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

  // Site-wide pop-up (set in src/content.mjs). Stops by itself once its end time has passed.
  var promoRaw = document.body.getAttribute('data-promo');
  if (promoRaw && typeof HTMLDialogElement !== 'undefined') {
    try {
      var promo = JSON.parse(promoRaw), key = 'promo-closed-' + promo.id, closedAt = 0;
      try { closedAt = parseInt(localStorage.getItem(key) || '0', 10); } catch (e) { /* storage blocked */ }
      if (Date.now() < Date.parse(promo.until) && Date.now() - closedAt > 24 * 60 * 60 * 1000) {
        var pd = document.createElement('dialog');
        pd.className = 'promo';
        pd.setAttribute('aria-label', promo.label);
        pd.innerHTML = '<button type="button" class="promo-close" aria-label="Close">\u00d7</button><a target="_blank" rel="noopener"><img width="900" height="1350"></a>';
        $('a', pd).href = promo.url;
        $('img', pd).src = promo.image; $('img', pd).alt = promo.alt;
        document.body.appendChild(pd);
        pd.addEventListener('close', function () { try { localStorage.setItem(key, String(Date.now())); } catch (e) { /* storage blocked */ } });
        pd.addEventListener('click', function (e) { if (e.target === pd || e.target.classList.contains('promo-close')) pd.close(); });
        $('img', pd).addEventListener('load', function () { if (!pd.open) pd.showModal(); });
      }
    } catch (e) { /* no pop-up */ }
  }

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

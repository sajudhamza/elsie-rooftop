// Static site generator for Elsie Rooftop + Elsie Penthouse. No dependencies.
// Run: node build.mjs   -> writes HTML into ./public
import { mkdirSync, writeFileSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { SITE, graphFor, menuLd, eventsLd, faqLd, robotsTxt, llmsTxt } from './src/seo.mjs';
import { venue as V, hours, spaces, whatsOn, penthouseNights, menus, press, rooftopFaq, penthouseFaq, promo, penthousePromo, homeFeature } from './src/content.mjs';

const ROOT = dirname(fileURLToPath(import.meta.url));
const OUT = join(ROOT, 'public');
const dims = JSON.parse(readFileSync(join(ROOT, 'src/img-dims.json'), 'utf8'));
const VER = '17'; // bump when site.css or site.js changes, so browsers fetch the new file
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
// Each floor has its own pop-up: Penthouse pages show the Penthouse one, the rest show the Rooftop one
const promoAttr = (theme) => {
  const p = theme === 'penthouse' ? penthousePromo : promo;
  return p && Date.now() < Date.parse(p.until) ? ` data-promo="${esc(JSON.stringify(p))}"` : '';
};

const img = (name, alt, sizes = '(max-width: 860px) 100vw, 50vw', eager = false) => {
  const [w, h] = dims[name] || [900, 600];
  return `<img src="/assets/img/${name}-900.webp" srcset="/assets/img/${name}-900.webp 900w, /assets/img/${name}-1800.webp 1800w" sizes="${sizes}" width="${w}" height="${h}" alt="${esc(alt)}"${eager ? ' fetchpriority="high"' : ' loading="lazy" decoding="async"'}>`;
};
const frame = (name, alt, ratio = 'r-32', sizes) => `<div class="frame ${ratio}">${img(name, alt, sizes)}</div>`;
const fmtHour = (h) => { h %= 24; return `${h % 12 || 12}${h >= 12 ? 'pm' : 'am'}`; };
const hoursRows = () => hours.map((d, i) => `<li data-day="${i}"><span class="n">${d.day}</span><span class="p">${d.open === null ? 'Closed' : `${fmtHour(d.open)} to ${fmtHour(d.close)}`}</span></li>`).join('');
const hoursJson = esc(JSON.stringify(hours));

const floors = (theme) => `<div class="floors" role="group" aria-label="Choose a floor">
  <a href="/"${theme === 'rooftop' ? ' aria-current="true"' : ''}><b>25</b> Rooftop</a>
  <a href="/penthouse/"${theme === 'penthouse' ? ' aria-current="true"' : ''}><b>24</b> Penthouse</a>
</div>`;

const NAV = {
  rooftop: [['About', '/about/'], ['Menus', '/menus/'], ["What's on", '/whats-on/'], ['Private events', '/private-events/'], ['Gallery', '/gallery/'], ['Press', '/press/'], ['Hours & location', '/hours-location/']],
  penthouse: [['The space', '/penthouse/#space'], ['Events', '/penthouse/events/'], ['Gallery', '/penthouse/gallery/'], ['Press', '/penthouse/press/'], ['FAQ', '/penthouse/faq/']],
};

const layout = ({ theme = 'rooftop', path, title, desc, body, extraLd = [] }) => {
  const jsonld = graphFor({ theme, path, title, desc, extra: extraLd });
  const isPh = theme === 'penthouse';
  const cta = isPh ? `<a class="btn btn-brass" href="/penthouse/inquire/">Inquire</a>` : `<a class="btn btn-brass" href="${V.reserveUrl}" rel="noopener">Reserve</a>`;
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${SITE}${path}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:type" content="website">
<meta property="og:url" content="${SITE}${path}">
<meta property="og:site_name" content="Elsie Rooftop">
<meta property="og:locale" content="en_US">
<meta name="twitter:card" content="summary_large_image">
<meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1">
<meta name="geo.region" content="US-NY">
<meta name="geo.placename" content="New York">
<meta name="geo.position" content="40.7537642;-73.986739">
<meta property="og:image" content="${SITE}/assets/img/${isPh ? 'ph-lounge' : 'bar-chandelier'}-1800.webp">
<meta name="theme-color" content="${isPh ? '#120b08' : '#12352b'}">
<link rel="icon" href="/assets/img/favicon.png">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=League+Gothic&family=Open+Sans:wght@400;600&display=swap" rel="stylesheet">
<link rel="stylesheet" href="/assets/site.css?v=${VER}">
<script type="application/ld+json">${JSON.stringify(jsonld).replace(/</g, '\\u003c')}</script>
</head>
<body class="t-${theme}"${promoAttr(theme)}>
<a class="skip" href="#main">Skip to content</a>
<header class="site-head">
  <div class="wrap">
    <a class="brand" href="${isPh ? '/penthouse/' : '/'}" aria-label="${isPh ? 'Elsie Penthouse home' : 'Elsie Rooftop home'}">
      <img src="/assets/img/${isPh ? 'logo-script-white' : 'logo-white'}.png" alt="${isPh ? 'Elsie' : 'Elsie Rooftop'}" width="96" height="46">${isPh ? '<span class="brand-sub">Penthouse</span>' : ''}
    </a>
    <nav class="nav" id="nav" aria-label="${isPh ? 'Penthouse' : 'Main'}">
      ${NAV[theme].map(([t, h]) => `<a href="${h}"${h === path ? ' aria-current="page"' : ''}>${esc(t)}</a>`).join('\n      ')}
      ${floors(theme)}
    </nav>
    <div class="head-cta">
      ${floors(theme)}
      ${cta}
      <button class="menu-btn" type="button" aria-expanded="false" aria-controls="nav">Menu</button>
    </div>
  </div>
</header>
<main id="main">
${body}
</main>
<footer class="site-foot">
  <div class="wrap">
    <div class="foot-grid">
      <div>
        <img src="/assets/img/logo-white.png" alt="Elsie Rooftop" width="133" height="64">
        <p>${V.street}<br>${V.city}</p>
        <p><a href="${V.mapsUrl}" rel="noopener">Get directions</a></p>
      </div>
      <div>
        <h3>Rooftop, floor 25</h3>
        <ul>${NAV.rooftop.map(([t, h]) => `<li><a href="${h}">${esc(t)}</a></li>`).join('')}<li><a href="/faq/">FAQ</a></li></ul>
      </div>
      <div>
        <h3>Penthouse, floor 24</h3>
        <ul><li><a href="/penthouse/">Overview</a></li>${NAV.penthouse.slice(1).map(([t, h]) => `<li><a href="${h}">${esc(t)}</a></li>`).join('')}<li><a href="/penthouse/inquire/">Inquire</a></li></ul>
      </div>
      <div>
        <h3>Contact</h3>
        <ul>
          <li>Reservations <a href="${V.phoneMainHref}">${V.phoneMain}</a></li>
          <li>Events <a href="${V.phoneHostHref}">${V.phoneHost}</a></li>
          <li><a href="mailto:${V.emailInfo}">${V.emailInfo}</a></li>
          <li><a href="mailto:${V.emailEvents}">${V.emailEvents}</a></li>
          <li><a href="${V.instagram}" rel="noopener">Instagram</a> and <a href="${V.facebook}" rel="noopener">Facebook</a></li>
        </ul>
      </div>
    </div>
    <div class="foot-base"><span>© ${new Date().getFullYear()} Elsie Rooftop</span><span>All ages until 7pm. 21 and over after 7pm.</span><span><a href="/accessibility/">Accessibility statement</a></span><span>Powered by The Wiry</span></div>
  </div>
</footer>
<script src="/assets/site.js?v=${VER}" defer></script>
</body>
</html>
`;
};

const pageHead = (h1, lede, image, alt) => image
  ? `<section class="page-head has-img">${img(image, alt, '100vw', true)}<div class="wrap"><h1>${h1}</h1>${lede ? `<p class="lede">${lede}</p>` : ''}</div></section>`
  : `<section class="page-head"><div class="wrap"><h1>${h1}</h1>${lede ? `<p class="lede">${lede}</p>` : ''}</div></section>`;

// Publication logos on the press tiles: [file, width, height, width on the tile in %].
// Add a line here (and the file in public/assets/img/press/) for a new publication; without one the name is set as text.
const PRESS_LOGOS = {
  'Forbes': ['forbes.svg', 200, 54, 60],
  'amNewYork': ['amny.webp', 520, 144, 60],
  'BroadwayWorld': ['broadwayworld.webp', 299, 179, 50],
  'Time Out New York': ['time-out.svg', 102, 56, 48],
  'Chilled Magazine': ['chilled.webp', 520, 115, 66],
  'Metropolis': ['metropolis.svg', 703, 179, 60],
  'Business of Home': ['business-of-home.webp', 500, 217, 54],
  'UrbanDaddy': ['urbandaddy.svg', 100, 8.4, 74],
  'The Infatuation': ['infatuation.svg', 1780, 220, 70],
  'NYC Tourism': ['nyc-tourism.svg', 967, 1000, 30, true], // true: the logo does not spell out the name, so the caption does
  'The Rooftop Guide': ['rooftop-guide.svg', 755, 752, 34, true],
  'The Hungry Post': ['hungry-post.webp', 202, 26, 66],
};
const pressList = (items) => `<ul class="press-grid">${items.map((p) => {
  const [file, w, h, pct, named] = PRESS_LOGOS[p.pub] || [];
  const logo = file ? `<img src="/assets/img/press/${file}" alt="${esc(p.pub)}" width="${Math.round(w)}" height="${Math.round(h)}" style="width:${pct}%" loading="lazy" decoding="async">` : `<span class="pub">${esc(p.pub)}</span>`;
  return `<li><a href="${p.url}" rel="noopener"><span class="tile">${logo}</span><span class="t">${esc(p.title)}</span><span class="when">${named ? `${esc(p.pub)}, ` : ''}${named && p.date === 'Ongoing' ? 'ongoing' : p.date}</span></a></li>`;
}).join('')}</ul>`;
const faqItems = (items) => items.map(([q, a]) => `<details class="qa"><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('');
const slug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

// `place` is the name used in the confirmation shown after a lead is sent. Tripleseat's script calls
// TS.custom_success_callback when it exists, so the wording lives here and not in the Tripleseat account.
const inquiryForm = (place = 'Elsie Rooftop') => `<div class="ts-form">
  <script src="${esc(V.tripleseatForm)}"></script>
  <script>if(window.TS){TS.custom_success_callback=function(){var f=document.querySelector((TS.lead_form_embed&&TS.lead_form_embed.form_selector)||'#tripleseat_embed_form')||document.getElementById('tripleseat_embed_form');if(!f)return;var x=document.getElementById('errorExplanation');if(x)x.remove();var d=document.createElement('div');d.className='ts-done';d.id='tsLeadSuccessMessage';d.setAttribute('role','status');d.tabIndex=-1;d.innerHTML=${JSON.stringify(`<h2>Request received!</h2><p>Thank you for reaching out to ${esc(place)}! We’ve received your inquiry and will follow up within 24 hours. Please note that we communicate through our event platform, TripleSeat, which can sometimes filter into spam or junk folders. Be sure to check there if you don’t see an email from us, or feel free to contact us directly.</p>`)};f.replaceWith(d);var h=d.parentNode.querySelector('.hint');if(h)h.remove();d.scrollIntoView({behavior:'smooth',block:'center'});d.focus({preventScroll:true});};}</script>
  <noscript><p>The inquiry form needs JavaScript. Email <a class="link" href="mailto:${V.emailEvents}">${V.emailEvents}</a> or call <a class="link" href="${V.phoneHostHref}">${V.phoneHost}</a> instead.</p></noscript>
  <p class="hint">Replies come through Tripleseat, our event platform. If you have not heard from us within 12 business hours, check your spam folder. If the form does not appear, email <a href="mailto:${V.emailEvents}">${V.emailEvents}</a> or call <a href="${V.phoneHostHref}">${V.phoneHost}</a>.</p>
</div>`;

// Dated nights carry data-until, so the page drops them by itself once they have passed
const liveNights = () => penthouseNights.filter((e) => !e.until || Date.now() < Date.parse(e.until));
const nightRows = () => liveNights().map((e) => `<li${e.until ? ` data-until="${e.until}"` : ''}><span class="n">${esc(e.name)}</span><span class="p muted">${esc(e.when)}</span><span class="d">${esc(e.note)}${e.url ? ` <a class="link" href="${esc(e.url)}" rel="noopener">${e.cta || 'Details'}</a>` : ''}${e.phone ? ` <a class="link" href="${e.phoneHref}">Call ${e.phone}</a>` : ''}</span></li>`).join('');
const nightFeatures = () => liveNights().filter((e) => e.feature).map((e) => `
<section class="sec sec-alt"${e.until ? ` data-until="${e.until}"` : ''}>
  <div class="wrap split top">
    <a class="frame r-45 poster" href="${esc(e.url)}" rel="noopener">${img(e.feature.image, e.feature.alt)}</a>
    <div>
      <h2>${esc(e.feature.title)}</h2>
      <p class="lede">${esc(e.feature.lede)}</p>
      <ul class="rows" style="margin-top:28px">${e.feature.details.map(([n, p, d]) => `<li><span class="n">${esc(n)}</span><span class="p muted">${esc(p)}</span>${d ? `<span class="d">${esc(d)}</span>` : ''}</li>`).join('')}</ul>
      <div class="actions"><a class="btn" href="${esc(e.url)}" rel="noopener">${e.cta || 'Get tickets'}</a></div>
      ${e.phone ? `<p style="margin-top:18px">Questions about this night? Call <a class="link" href="${e.phoneHref}">${e.phone}</a>.</p>` : ''}
      ${e.feature.fine ? `<p class="fine" style="margin-top:18px">${esc(e.feature.fine)}</p>` : ''}
    </div>
  </div>
</section>`).join('');

const whatsOnRows = () => whatsOn.map((e) => `<li><span class="n">${esc(e.name)}</span><span class="p muted">${esc(e.when)}</span><span class="d">${esc(e.note)}${e.url ? ` <a class="link" href="${e.url}" rel="noopener">${e.cta || 'Details'}</a>` : ''}</span></li>`).join('');

const homeFeatureBlock = (f) => f && Date.now() < Date.parse(f.until) ? `
<section class="sec sec-dark" id="new-years-eve" data-until="${f.until}">
  <div class="wrap split">
    <div>
      <h2>${esc(f.title)}</h2>
      <p class="lede">${esc(f.lede)}</p>
      <p>${esc(f.text)}</p>
      <div class="actions"><a class="btn btn-brass" href="${esc(f.url)}" rel="noopener">${esc(f.cta)}</a></div>
    </div>
    ${frame(f.image, f.alt, 'r-32', '(max-width: 860px) 100vw, 45vw')}
  </div>
</section>
` : '';

// Each page() call below registers one page; they are all written to disk at the end of this file.
const pages = [];
const page = (p) => pages.push(p);

/* ---------- ROOFTOP ---------- */

page({
  path: '/', title: 'Elsie Rooftop | Rooftop Bar in Midtown Manhattan, NYC',
  desc: 'Year-round rooftop bar and event space on the 25th floor of 1412 Broadway in Midtown Manhattan, near Bryant Park and Times Square. Cocktails, brunch and skyline views.',
  body: `
<section class="hero">
  <div class="hero-copy">
    <h1><span>Twenty-five</span><span>stories above</span><span>Broadway</span></h1>
    <p class="lede">A rooftop bar named for Elsie de Wolfe, the decorator who always knew how to throw a party. Cocktails, shared plates and the Midtown skyline, all year.</p>
    <div class="actions"><a class="btn btn-brass" href="${V.reserveUrl}" rel="noopener">Reserve a table</a><a class="btn btn-ghost" href="/menus/">See the menus</a></div>
  </div>
  <div class="hero-media">${img('bar-chandelier', 'The main bar at Elsie Rooftop under its brass helix chandelier and glass roof', '(max-width: 860px) 100vw, 55vw', true)}<span class="floor-mark" aria-hidden="true"><small>Floor</small>25</span></div>
</section>
<div class="status" data-hours="${hoursJson}"><div class="wrap"><span data-status><strong>Open seven days a week.</strong></span><span>${V.street}, ${V.city}</span><a class="link" href="/hours-location/">Hours and directions</a></div></div>
${homeFeatureBlock(homeFeature)}
<section class="sec">
  <div class="wrap split">
    <div>
      <h2>Celebrate the Elsie way</h2>
      <p class="lede">Elsie Rooftop pays homage to Elsie de Wolfe, the pioneering designer who traded the heavy Victorian style of her era for something lighter, brighter and unapologetically glamorous.</p>
      <p>Twenty-five stories above Midtown, we carry her legacy forward with handcrafted cocktails, skyline views and a setting made for celebrating life's pleasures.</p>
      <div class="actions"><a class="link" href="/about/">Read our story</a></div>
    </div>
    <div class="pair">${frame('greenhouse-terrace', 'The glass-roofed terrace lined with climbing greenery', 'r-45', '(max-width: 860px) 60vw, 28vw')}${frame('lantern', 'A wrought iron lantern glowing among the ferns', 'r-34', '(max-width: 860px) 40vw, 20vw')}</div>
  </div>
</section>

<section class="sec sec-alt">
  <div class="wrap">
    <div class="sec-head"><h2>Cocktails with a view</h2><p>From champagne toasts to handcrafted cocktails and shareable bites, our menu is designed for lingering. Settle in for golden hour with the Empire State Building in view.</p></div>
    <div class="split wide-media top">
      <div>
        <ul class="rows">
          ${menus.beverages.groups.find((g) => g.signature).items.slice(0, 4).map(([n, p, d]) => `<li><span class="n">${esc(n)}</span><span class="p">${p}</span><span class="d">${esc(d)}</span></li>`).join('')}
        </ul>
        <div class="actions"><a class="btn" href="/menus/">View all menus</a></div>
      </div>
      <div class="trio">${frame('martini-skyline', 'A martini held up against the Midtown skyline at dusk', 'r-34', '(max-width: 860px) 50vw, 20vw')}${frame('sliders-martini', 'Beef sliders with a martini', 'r-34', '(max-width: 860px) 50vw, 20vw')}${frame('orchid-highball', 'A violet highball topped with an orchid', 'r-34', '20vw')}</div>
    </div>
  </div>
</section>

<section class="sec">
  <div class="wrap"><div class="sec-head"><h2>Host the unforgettable</h2><p>Five distinct spaces on the roof, plus the Elsie Penthouse on the 24th floor. We host everything from intimate dinners to full-scale weddings.</p></div></div>
  <div class="rail" tabindex="0" aria-label="Event spaces">
    ${spaces.map((s) => `<article class="card">${frame(s.img, `${s.name} at Elsie Rooftop`, 'r-45', '380px')}<h3>${esc(s.name)}</h3><p>${esc(s.note)}</p></article>`).join('')}
  </div>
  <div class="wrap"><div class="actions"><a class="btn" href="/private-events/">Plan an event</a><a class="btn btn-ghost" href="mailto:${V.emailEvents}">Email ${V.emailEvents}</a></div></div>
</section>

<section class="band">
  <div class="wrap">
    <div>
      <span class="big" aria-hidden="true">24</span>
      <h2>One floor down, a different night</h2>
      <p class="lede">Elsie Penthouse is our event floor: a ballroom and a parlor in amber light, built for galas, weddings and parties that run late.</p>
      <div class="actions"><a class="btn btn-brass" href="/penthouse/">Visit Elsie Penthouse</a></div>
    </div>
    ${frame('ph-lounge', 'The Parlor at Elsie Penthouse with leather banquettes and a glowing coffered ceiling', 'r-32', '(max-width: 860px) 100vw, 45vw')}
  </div>
</section>

<section class="sec">
  <div class="wrap split top">
    <div>
      <h2>There's always something happening</h2>
      <p class="lede">Our calendar is filled with nights worth dressing up for. Signature events sell out, so book ahead.</p>
      <div class="actions"><a class="btn" href="${V.ticketsUrl}" rel="noopener">Get tickets</a><a class="btn btn-ghost" href="/whats-on/">See what's on</a></div>
    </div>
    <ul class="rows">${whatsOnRows()}</ul>
  </div>
</section>

<section class="sec sec-alt" id="at-a-glance">
  <div class="wrap">
    <div class="sec-head"><h2>Elsie Rooftop at a glance</h2><p>The short version, for planning a night out in Midtown.</p></div>
    <dl class="glance">
      <div><dt>What it is</dt><dd>A year-round rooftop bar, cocktail lounge and event space named for the decorator Elsie de Wolfe.</dd></div>
      <div><dt>Where</dt><dd>${V.street}, ${V.city}, between 39th and 40th Streets in Midtown Manhattan. Two blocks from Bryant Park and a short walk from Times Square.</dd></div>
      <div><dt>Hours</dt><dd>Open seven days a week. Monday to Thursday 5pm to 12am. Friday 5pm to 4am. Saturday 11am to 4am. Sunday 11am to 12am.</dd></div>
      <div><dt>The view</dt><dd>The Midtown skyline from wraparound terraces, including the Empire State Building.</dd></div>
      <div><dt>All seasons</dt><dd>An indoor lounge plus enclosed, heated terraces, so the roof is open in winter and in the rain.</dd></div>
      <div><dt>Drinks and food</dt><dd>Cocktails from $23 to $25, mocktails at $18, shareable plates from $20 to $28, plus wine, beer, champagne and bottle service.</dd></div>
      <div><dt>Brunch</dt><dd>Saturdays and Sundays, 11am to 3pm, with a 90-minute bottomless option at $45 per person.</dd></div>
      <div><dt>Age and dress</dt><dd>All ages until 7pm, 21 and over after. Business or smart casual dress is suggested.</dd></div>
      <div><dt>Reservations</dt><dd>Book on <a class="link" href="${V.reserveUrl}" rel="noopener">OpenTable</a> or call <a class="link" href="${V.phoneMainHref}">${V.phoneMain}</a>. Parties of 8 or more: <a class="link" href="mailto:${V.emailEvents}">${V.emailEvents}</a>.</dd></div>
      <div><dt>Private events</dt><dd>Five spaces on the roof and the Elsie Penthouse on the 24th floor, for dinners, weddings and corporate parties.</dd></div>
    </dl>
    <div class="actions"><a class="link" href="/faq/">More questions answered</a></div>
  </div>
</section>

<section class="sec sec-dark">
  <div class="wrap">
    <div class="sec-head"><h2>In the press</h2><a class="link" href="/press/">Read the coverage</a></div>
    <ul class="pubs">${[...new Set(press.filter((p) => p.scope === 'rooftop').map((p) => p.pub))].map((p) => `<li>${esc(p)}</li>`).join('')}</ul>
  </div>
</section>

<section class="sec">
  <div class="wrap split top">
    <div>
      <h2>Find us</h2>
      <p class="lede">${V.street}<br>${V.city}</p>
      <p>Between 39th and 40th Streets, two blocks from Bryant Park. Take the elevator to 25.</p>
      <p>Reservations <a class="link" href="${V.phoneMainHref}">${V.phoneMain}</a></p>
      <div class="actions"><a class="btn" href="${V.reserveUrl}" rel="noopener">Reserve a table</a><a class="btn btn-ghost" href="${V.mapsUrl}" rel="noopener">Get directions</a></div>
    </div>
    <div><ul class="rows">${hoursRows()}</ul><p class="fine" style="margin-top:14px">Guests of all ages are welcome until 7pm. After 7pm we are 21 and over.</p></div>
  </div>
</section>`,
});

page({
  path: '/about/', title: 'About Elsie Rooftop | Midtown NYC Rooftop Bar near Bryant Park',
  desc: 'Elsie Rooftop pays homage to Elsie de Wolfe, the world’s most famous decorator, 25 stories above Midtown near Bryant Park.',
  body: `
${pageHead('About Elsie Rooftop', 'A villa on the roof, named for the woman who invented interior decorating and never missed a party.', 'garden-banquettes', 'The covered terrace with banquettes under hanging ferns and the Midtown skyline through the windows')}
<section class="sec">
  <div class="wrap split">
    <div>
      <h2>Lady Mendl's kind of room</h2>
      <p class="lede">Elsie de Wolfe, the world's most famous decorator, always knew how to throw a party. Twenty-five stories above Midtown near Bryant Park, Elsie Rooftop pays homage to one of society's most renowned doyennes, with a lavish setting that ranks among New York's best rooftop bars.</p>
      <p>Like Lady Mendl herself, Elsie knows how to host. Drawing on New York City's energy and savoir faire, our rooftop is an all-season destination with elegant indoor and outdoor seating, bespoke cocktails and a seasonal menu of elevated light fare.</p>
      <blockquote><p>Be pretty if you can, be witty if you must, but be gracious if it kills you.</p><cite>Elsie de Wolfe</cite></blockquote>
    </div>
    ${frame('chandelier-detail', 'The brass helix chandelier seen from below against the skylight', 'r-45')}
  </div>
</section>
<section class="sec sec-alt">
  <div class="wrap">
    <div class="sec-head"><h2>Light, air and comfort</h2><p>De Wolfe swapped dark Victorian parlors for mirrors, pale colors and fresh greenery. The rooftop follows her lead.</p></div>
    <div class="grid-3">
      <article class="card">${frame('bar-day', 'The marble bar and arched mirrors in daylight', 'r-32', '(max-width: 900px) 100vw, 33vw')}<h3>The bar</h3><p>A marble bar, burnished mirrors and arched doors, designed by Delphine Mauroit when Elsie opened in 2018.</p></article>
      <article class="card">${frame('garden-banquettes', 'Banquettes under hanging ferns along the terrace windows', 'r-32', '(max-width: 900px) 100vw, 33vw')}<h3>The terraces</h3><p>Wraparound terraces with banquettes, hedges and hanging ferns, enclosed and heated when the weather turns.</p></article>
      <article class="card">${frame('terrace-palms', 'Palms framing the Midtown skyline from the terrace', 'r-32', '(max-width: 900px) 100vw, 33vw')}<h3>The view</h3><p>The Midtown skyline on every side, with the Empire State Building in sight from the terraces.</p></article>
    </div>
  </div>
</section>
<section class="sec">
  <div class="wrap">
    <div class="facts">
      <div><b>25th</b><span>floor of 1412 Broadway, between 39th and 40th Streets</span></div>
      <div><b>Five</b><span>spaces on the roof, plus the Penthouse on 24</span></div>
      <div><b>All year</b><span>indoor lounge with enclosed, heated terraces</span></div>
      <div><b>7pm</b><span>all ages before, 21 and over after</span></div>
    </div>
    <p style="margin-top:28px">Business or smart casual dress is suggested. Guests of all ages are welcome until 7pm, including weekend brunch. After 7pm, Elsie Rooftop is 21 and over. Exceptions may be made for private events.</p>
  </div>
</section>
<section class="cta"><div class="wrap"><h2>Come up for golden hour</h2><div class="actions" style="margin:0"><a class="btn" href="${V.reserveUrl}" rel="noopener">Reserve a table</a></div></div></section>`,
});

const liveGroups = (m) => m.groups.filter((g) => !g.until || Date.now() < Date.parse(g.until));
const menuGroup = (g) => `<div class="menu-group${g.items.length > 8 ? ' long' : ''}"${g.until ? ` data-until="${g.until}"` : ''}><h3>${esc(g.name)}${g.priceNote ? `<small>${g.priceNote}</small>` : ''}</h3><ul class="rows">${g.items.map(([n, p, d]) => `<li><span class="n">${esc(n)}</span><span class="p">${p}</span>${d ? `<span class="d">${esc(d)}</span>` : ''}</li>`).join('')}</ul></div>`;
const menuPhotos = { brunch: [['cheers-table', 'A toast over a full table on the terrace'], ['toast-bites', 'Toasted bites to share'], ['table-spread', 'Plates and a cocktail on the terrace'], ['sliders-spread', 'Sliders with a cocktail']], bites: [['sliders-martini', 'Beef sliders'], ['deviled-eggs', 'Deviled eggs'], ['kabobs', 'Thai chicken kabobs with avocado green sauce'], ['crudo-wine', 'Crudo with a glass of white wine']], beverages: [['basil-coupe', 'A pale green cocktail with a basil leaf'], ['menu-cocktail', 'A coupe beside the Elsie menu'], ['orchid-highball', 'A violet highball with an orchid'], ['martini-view', 'A martini with olives against the skyline']], bottles: [['back-bar', 'Bottles on the mirrored brass back bar'], ['wine-banquette', 'White wine on a banquette table'], ['menu-reserved', 'A reserved table with a cocktail and menu'], ['disco-ball', 'A gold mirror ball above the bar']] };

page({
  path: '/menus/', title: 'Menus: Cocktails, Bites, Brunch and Bottle Service | Elsie Rooftop NYC', extraLd: [menuLd()],
  desc: 'Bites, weekend brunch, signature cocktails, wine and bottle service at Elsie Rooftop in Midtown Manhattan.',
  body: `
${pageHead('Menus', 'Shareable plates, weekend brunch, signature cocktails and bottles for the table. Prices are in US dollars.')}
<nav class="tabs" aria-label="Menu sections"><div class="wrap">${Object.entries(menus).map(([k, m]) => `<a href="#${k}">${m.title}</a>`).join('')}</div></nav>
${Object.entries(menus).map(([k, m]) => `<section class="menu-sec" id="${k}"><div class="wrap"><h2>${m.title}</h2>${m.intro ? `<p class="lede menu-intro">${esc(m.intro)}</p>` : ''}<div class="menu-photos">${menuPhotos[k].map(([n, a]) => frame(n, a, 'r-11', '(max-width: 700px) 50vw, 25vw')).join('')}</div><div class="menu-cols">${liveGroups(m).map(menuGroup).join('')}</div>${m.footnote ? `<p class="fine">${m.footnote}</p>` : ''}</div></section>`).join('')}
<section class="cta"><div class="wrap"><h2>Hungry yet?</h2><div class="actions" style="margin:0"><a class="btn" href="${V.reserveUrl}" rel="noopener">Reserve a table</a></div></div></section>`,
});

page({
  path: '/whats-on/', title: "What's On: Rooftop Events and Parties in Midtown NYC | Elsie Rooftop", extraLd: eventsLd('rooftop'),
  desc: 'Elsie Rewind on Sundays, Salsa on the Rooftop, Velvet & Vinyl, weekend brunch and seasonal parties at Elsie Rooftop and Elsie Penthouse.',
  body: `
${pageHead("What's on", 'From Salsa on the Rooftop to Velvet & Vinyl, our calendar is filled with nights worth dressing up for.', 'friends-terrace', 'Two friends laughing over spritzes on the terrace')}
<section class="sec">
  <div class="wrap split top">
    <div>
      <h2>Regular nights</h2>
      <p class="lede">Dates change with the season. Tickets and the full calendar live on our ticketing page, and signature events sell out.</p>
      <div class="actions"><a class="btn" href="${V.ticketsUrl}" rel="noopener">See dates and tickets</a><a class="btn btn-ghost" href="${V.instagram}" rel="noopener">Follow on Instagram</a></div>
    </div>
    <ul class="rows">${whatsOnRows()}</ul>
  </div>
</section>
<section class="sec sec-alt">
  <div class="wrap">
    <div class="sec-head"><h2>Through the year</h2><p>The big nights on the calendar. Night events are 21 and over.</p></div>
    <div class="grid-3">
      <article class="card">${frame('disco-ball', 'A gold mirror ball', 'r-32', '(max-width: 900px) 100vw, 33vw')}<h3>New Year's Eve</h3><p>Parties on both floors, with tickets for the Rooftop and the Penthouse sold separately.</p></article>
      <article class="card">${frame('party-bar', 'A crowd gathered at the main bar', 'r-32', '(max-width: 900px) 100vw, 33vw')}<h3>Halloween weekend</h3><p>Two costume parties, Friday and Saturday, on the enclosed and heated rooftop.</p></article>
      <article class="card">${frame('greenhouse-terrace', 'The glass-roofed terrace in afternoon light', 'r-32', '(max-width: 900px) 100vw, 33vw')}<h3>Pride and summer day parties</h3><p>Afternoon parties with DJs on the terraces when the weather is at its best.</p></article>
    </div>
  </div>
</section>
<section class="cta"><div class="wrap"><h2>Bring a group of eight or more</h2><div class="actions" style="margin:0"><a class="btn" href="/private-events/">Plan an event</a></div></div></section>`,
});

page({
  path: '/private-events/', title: 'Private Events: Rooftop Event Space in Midtown Manhattan | Elsie Rooftop',
  desc: 'Host a private event at Elsie Rooftop or Elsie Penthouse in Midtown NYC: five rooftop spaces and a 24th-floor event floor for dinners, weddings and corporate parties.',
  body: `
${pageHead('Host the unforgettable', 'Five spaces on the roof and a full event floor below, for anything from an intimate dinner to a full-scale wedding.', 'party-bar', 'Guests mingling by the main bar during a private event')}
<section class="sec">
  <div class="wrap">
    <div class="sec-head"><h2>The spaces</h2><p>Book one, combine a few, or take the whole roof. For parties of 8 or more, start with the events team.</p></div>
    <div class="grid-3">${spaces.map((s) => `<article class="card">${frame(s.img, `${s.name} at Elsie Rooftop`, 'r-32', '(max-width: 900px) 100vw, 33vw')}<h3>${esc(s.name)}</h3><p>${esc(s.note)}</p></article>`).join('')}</div>
  </div>
</section>
${V.tourUrl ? `<section class="sec sec-alt" id="tour">
  <div class="wrap">
    <div class="sec-head"><h2>Walk through it first</h2><p>Take the 3D tour to move through the bar and the terraces before you visit.</p></div>
    <iframe class="map" style="filter:none" src="${esc(V.tourUrl)}" title="3D virtual tour of Elsie Rooftop" loading="lazy" allow="fullscreen; xr-spatial-tracking" allowfullscreen></iframe>
    <p class="fine" style="margin-top:14px"><a href="${esc(V.tourUrl)}" rel="noopener">Open the tour in a new window</a></p>
  </div>
</section>` : ''}
<section class="band">
  <div class="wrap">
    <div><span class="big" aria-hidden="true">24</span><h2>Need a whole floor?</h2><p class="lede">Elsie Penthouse has a ballroom and a parlor one floor below the roof, set up for seated dinners, receptions and dancing.</p><div class="actions"><a class="btn btn-brass" href="/penthouse/">Explore the Penthouse</a></div></div>
    ${frame('ph-wide-amber', 'The Penthouse ballroom set with round tables in amber light', 'r-32', '(max-width: 860px) 100vw, 45vw')}
  </div>
</section>
<section class="sec" id="inquire">
  <div class="wrap split top">
    <div>
      <h2>Inquire now</h2>
      <p class="lede">Tell us about your event and a member of our sales team will be in touch.</p>
      <p>Events <a class="link" href="${V.phoneHostHref}">${V.phoneHost}</a><br>Email <a class="link" href="mailto:${V.emailEvents}">${V.emailEvents}</a></p>
    </div>
    ${inquiryForm()}
  </div>
</section>`,
});

const galleryRooftop = [
  ['bar-chandelier', 'The main bar under the brass chandelier', 'venue'], ['martini-skyline', 'A martini against the skyline', 'drinks'], ['greenhouse-terrace', 'The glass-roofed terrace', 'venue'], ['sliders-martini', 'Sliders and a martini', 'food'],
  ['lantern', 'A lantern among the ferns', 'venue'], ['basil-coupe', 'A basil cocktail in a coupe', 'drinks'], ['terrace-doors', 'Doors open onto the covered terrace', 'venue'],
  ['deviled-eggs', 'Deviled eggs', 'food'], ['garden-banquettes', 'Banquettes under hanging ferns', 'venue'], ['orchid-highball', 'A violet highball with an orchid', 'drinks'], ['friends-terrace', 'Friends on the terrace', 'people'],
  ['terrace-palms', 'Palms framing the Midtown view', 'venue'], ['kabobs', 'Thai chicken kabobs', 'food'], ['bar-night', 'The bar at night', 'venue'], ['menu-cocktail', 'A coupe beside the Elsie menu', 'drinks'],
  ['party-bar', 'A party at the main bar', 'people'], ['crudo-wine', 'Crudo and white wine', 'food'], ['palm-lounge', 'Lounge seating under the glass roof', 'venue'], ['back-bar', 'The mirrored back bar', 'venue'],
  ['disco-ball', 'A gold mirror ball', 'venue'], ['flatbread', 'Margherita flatbread', 'food'], ['glass-roof-lounge', 'The lounge under the glass roof', 'venue'], ['menu-reserved', 'A reserved table', 'drinks'],
  ['hummus', 'Red pepper hummus with pita', 'food'], ['courtyard', 'A hedge-lined terrace corner', 'venue'], ['wine-banquette', 'Wine on a banquette table', 'drinks'],
  ['banquette-row', 'A row of banquettes along the windows', 'venue'], ['chandelier-detail', 'The chandelier from below', 'venue'],
  ['guest-cocktail', 'A guest with a green cocktail', 'people'], ['pink-coupe', 'A pink cocktail with a cucumber ribbon', 'drinks'], ['octopus', 'Grilled octopus', 'food'], ['cheers-table', 'A toast over a full table', 'people'],
  ['citrus-sour', 'A sour with a dried citrus wheel', 'drinks'], ['watermelon-salad', 'Watermelon and feta salad', 'food'], ['bartender-pour', 'A bartender pouring at the marble bar', 'people'], ['old-fashioned', 'An old fashioned in sunlight', 'drinks'],
  ['tuna-plate', 'Seared tuna with jalapeño', 'food'], ['rose-coupe', 'A coupe with a petal garnish', 'drinks'], ['table-spread', 'Plates and a cocktail on the terrace', 'food'], ['martini-menu', 'A martini beside the Elsie menu', 'drinks'],
  ['sliders-spread', 'Sliders, hummus and a cocktail', 'food'], ['red-highball', 'A red highball', 'drinks'], ['crudo-plate', 'A plated crudo', 'food'], ['berry-coupe', 'A berry cocktail at the table', 'drinks'], ['toast-bites', 'Toasted bites to share', 'food'],
];
const galleryPh = [
  ['ph-lounge', 'The Parlor with leather banquettes'], ['ph-party', 'Guests dancing at a Penthouse party'], ['ph-cocktails', 'Four cocktails lined up on the bar'], ['ph-hallway', 'The mirrored hallway'], ['ph-wide-amber', 'The Ballroom set for dinner in amber light'], ['ph-table-drapes', 'A round table beside red drapery'],
  ['ph-bar-wide', 'The bar along the Ballroom wall'], ['ph-columns', 'Wood columns and herringbone floor'], ['ph-powder-room', 'The powder room with ring mirrors'],
  ['ph-dancefloor', 'The open dance floor'], ['ph-dinner-warm', 'Dinner tables in warm light'], ['ph-windows', 'Tables along the windows'],
  ['ph-foyer', 'The foyer with a hand-drawn mural'], ['ph-round-table', 'A table set for ten'], 
  ['ph-tables-day', 'The room in daylight'], ['ph-empty-floor', 'The empty Ballroom floor'],
];
const masonry = (items) => `<div class="masonry">${items.map(([n, a, c]) => `<button type="button" data-full="/assets/img/${n}-1800.webp"${c ? ` data-cat="${c}"` : ''} aria-label="View larger: ${esc(a)}">${img(n, a, '(max-width: 480px) 100vw, (max-width: 900px) 50vw, 33vw')}</button>`).join('')}</div>`;

page({
  path: '/gallery/', title: 'Photos of Elsie Rooftop | Midtown NYC Rooftop Bar',
  desc: 'Photos of Elsie Rooftop: the bar, the terraces, cocktails and food.',
  body: `
${pageHead('Gallery', 'The bar, the terraces, the plates and the people.')}
<section class="sec"><div class="wrap">
  <div class="filters" role="group" aria-label="Filter photos">${[['all', 'Everything'], ['venue', 'The space'], ['drinks', 'Drinks'], ['food', 'Food'], ['people', 'People']].map(([f, l], i) => `<button type="button" data-filter="${f}" aria-pressed="${i === 0}">${l}</button>`).join('')}</div>
  ${masonry(galleryRooftop)}
  <div class="actions"><a class="btn btn-ghost" href="/penthouse/gallery/">See the Penthouse gallery</a></div>
</div></section>`,
});

page({
  path: '/press/', title: 'Press Coverage of Elsie Rooftop | Midtown NYC Rooftop Bar',
  desc: 'Press coverage of Elsie Rooftop from Forbes, Time Out New York, amNewYork, BroadwayWorld, Metropolis, The Infatuation and more.',
  body: `
${pageHead('Press', 'What has been written about Elsie since the doors opened in 2018.')}
<section class="sec"><div class="wrap">
  ${pressList(press.filter((p) => p.scope === 'rooftop'))}
  <div class="split top" style="margin-top:clamp(48px,7vw,96px)">
    <div><h2>Press inquiries</h2></div>
    <div><p class="lede">Writing about Elsie, or need photography? Email <a class="link" href="mailto:${V.emailInfo}">${V.emailInfo}</a> and we will get back to you.</p><p>Looking for coverage of the event floor? See <a class="link" href="/penthouse/press/">Elsie Penthouse press</a>.</p></div>
  </div>
</div></section>`,
});

page({
  path: '/hours-location/', title: 'Hours, Location and Directions | Elsie Rooftop, 1412 Broadway NYC',
  desc: 'Elsie Rooftop is at 1412 Broadway, 25th floor, New York, NY 10018. Open seven days a week. Hours, directions, contact details and common questions.',
  body: `
${pageHead('Hours and location', `${V.street}, ${V.city}`)}
<section class="sec" data-hours="${hoursJson}">
  <div class="wrap split top">
    <div>
      <h2>Hours</h2>
      <p class="lede" data-status style="margin-top:20px"></p>
      <ul class="rows" style="margin-top:24px">${hoursRows()}</ul>
      <p class="fine" style="margin-top:14px">Guests of all ages are welcome until 7pm. After 7pm we are 21 and over. For private event closures and updates, follow us on <a href="${V.instagram}" rel="noopener">Instagram</a>.</p>
    </div>
    <div>
      <h2>Contact</h2>
      <ul class="rows" style="margin-top:24px">
        <li><span class="n">Main reservations</span><span class="p"><a href="${V.phoneMainHref}">${V.phoneMain}</a></span></li>
        <li><span class="n">Host an event</span><span class="p"><a href="${V.phoneHostHref}">${V.phoneHost}</a></span></li>
        <li><span class="n">General inquiries</span><span class="p"><a href="mailto:${V.emailInfo}">${V.emailInfo}</a></span></li>
        <li><span class="n">Event inquiries</span><span class="p"><a href="mailto:${V.emailEvents}">${V.emailEvents}</a></span></li>
      </ul>
      <div class="actions"><a class="btn" href="${V.reserveUrl}" rel="noopener">Reserve a table</a><a class="btn btn-ghost" href="${V.mapsUrl}" rel="noopener">Get directions</a></div>
    </div>
  </div>
</section>
<section class="sec sec-alt">
  <div class="wrap split top">
    <div>
      <h2>Getting here</h2>
      <p class="lede">1412 Broadway sits between 39th and 40th Streets, two blocks from Bryant Park.</p>
      <p>Times Sq–42 St and 42 St–Bryant Pk subway stations are each a few minutes' walk. Enter the lobby and take the elevator to the 25th floor. Elsie Penthouse is on 24.</p>
    </div>
    <iframe class="map" src="${esc(V.mapsEmbed)}" title="Map showing Elsie Rooftop at 1412 Broadway" loading="lazy"></iframe>
  </div>
</section>
<section class="sec" id="faq">
  <div class="wrap faq-layout">
    <aside><h2>Good to know</h2><p style="margin-top:16px"><a class="link" href="/faq/">All ${rooftopFaq.length} questions</a></p></aside>
    <div>${faqItems(rooftopFaq.slice(2, 9))}</div>
  </div>
</section>`,
});

page({
  path: '/faq/', title: 'Elsie Rooftop FAQ | Hours, Prices, Dress Code and Reservations',
  desc: 'Answers about Elsie Rooftop in Midtown Manhattan: where it is, hours, prices, views, brunch, dress code, age policy, reservations, private events and how to get there.',
  extraLd: [faqLd(rooftopFaq)],
  body: `
${pageHead('Questions about Elsie Rooftop', 'Hours, prices, the view, brunch, reservations and getting here.')}
<section class="sec"><div class="wrap faq-layout">
  <aside><p class="muted">Reservations ${V.phoneMain}<br>${V.emailInfo}</p><p style="margin-top:20px"><a class="link" href="/penthouse/faq/">Elsie Penthouse questions</a></p></aside>
  <div>${rooftopFaq.map(([q, a]) => `<details class="qa" open><summary><h2 class="qa-q">${esc(q)}</h2></summary><p>${esc(a)}</p></details>`).join('')}</div>
</div></section>
<section class="cta"><div class="wrap"><h2>Ready to come up?</h2><div class="actions" style="margin:0"><a class="btn" href="${V.reserveUrl}" rel="noopener">Reserve a table</a></div></div></section>`,
});

const a11yFeatures = ['Accessible public entrance', 'Accessible elevator, with an accessible route to it from the public entrance', 'Accessible emergency exit', 'Accessible public restroom', 'Visual (strobe light) alarms', 'Braille signage throughout', 'Accessible food and beverage service at Elsie Rooftop', 'Service animals are welcome'];
const a11yTools = ['Larger or smaller text', 'High contrast', 'Highlighted links and buttons', 'Marked headings', 'A plain, readable font', 'Animations switched off'];

page({
  path: '/accessibility/', title: 'Accessibility at Elsie Rooftop | Midtown NYC Rooftop Bar',
  desc: 'Accessibility at Elsie Rooftop: the accessible features of the venue at 1412 Broadway, the standards this website follows, and how to tell us about a problem.',
  body: `
${pageHead('Accessibility at Elsie Rooftop', 'We want guests of all abilities to enjoy Elsie, on the roof and on this website.')}
<section class="sec"><div class="wrap faq-layout">
  <aside><h2>At the venue</h2></aside>
  <div>
    <p class="lede">Elsie Rooftop is on the 25th floor of ${V.street.replace(/,.*/, '')} and is reached by elevator from the lobby.</p>
    <ul class="rows" style="margin-top:24px">${a11yFeatures.map((f) => `<li><span class="n">${f}</span></li>`).join('')}</ul>
    <p style="margin-top:24px">Elsie Rooftop is ADA compliant in accordance with the Department of Justice 2010 ADA Standards for Accessible Design. If you would like to check a detail before you visit, call <a class="link" href="${V.phoneMainHref}">${V.phoneMain}</a> and we will help you plan.</p>
  </div>
</div></section>
<section class="sec sec-alt"><div class="wrap faq-layout">
  <aside><h2>On this website</h2></aside>
  <div>
    <p class="lede">We base our website accessibility standards on the Web Content Accessibility Guidelines (WCAG) 2.1, level A and AA.</p>
    <p style="margin-top:20px">We work to maintain, assess and improve the usability of this site, so it works with a keyboard, with screen readers and with other assistive technology.</p>
    <p style="margin-top:20px">The accessibility button in the corner of every page opens a set of display options. Your choices are remembered as you move around the site.</p>
    <ul class="rows" style="margin-top:24px">${a11yTools.map((f) => `<li><span class="n">${f}</span></li>`).join('')}</ul>
  </div>
</div></section>
<section class="sec"><div class="wrap faq-layout">
  <aside><h2>Other services</h2></aside>
  <div>
    <p>Some parts of this site come from other companies, including OpenTable for reservations, Tripleseat for event inquiries, Google Maps, and ticketing pages for our events. We link to <a class="link" href="${V.instagram}" rel="noopener">Instagram</a> and <a class="link" href="${V.facebook}" rel="noopener">Facebook</a> too. These services may have accessibility issues that are beyond our control. If one of them gets in your way, contact us and we will take your reservation or inquiry by phone or email.</p>
  </div>
</div></section>
<section class="sec sec-alt"><div class="wrap faq-layout">
  <aside><h2>We welcome feedback</h2></aside>
  <div>
    <p class="lede">If you have difficulty using this website, or a question about access at the venue, tell us.</p>
    <p style="margin-top:20px">Call <a class="link" href="${V.phoneMainHref}">${V.phoneMain}</a> or email <a class="link" href="mailto:${V.emailInfo}">${V.emailInfo}</a> with a description of the problem and your contact details. Your experience matters to us.</p>
  </div>
</div></section>`,
});

/* ---------- PENTHOUSE (sub-site at /penthouse/) ---------- */

const phPress = press.filter((p) => p.scope === 'penthouse');
const allPhFaq = penthouseFaq.flatMap((g) => g.items);

page({
  theme: 'penthouse', path: '/penthouse/', title: 'Elsie Penthouse | Private Event Space in Midtown Manhattan, NYC',
  desc: 'Elsie Penthouse is a private event floor at 1412 Broadway, one floor below Elsie Rooftop: a ballroom and a parlor for galas, weddings, corporate events and ticketed nights.',
  body: `
<section class="hero">
  <div class="hero-copy">
    <h1><span>The party is</span><span>always above</span><span>the city</span></h1>
    <p class="lede">Elsie Penthouse is the event floor beneath Elsie Rooftop. A ballroom, a parlor and a bar, for private parties, galas and nights that run late.</p>
    <div class="actions"><a class="btn" href="/penthouse/inquire/">Plan your event</a><a class="btn btn-ghost" href="/penthouse/gallery/">See the rooms</a></div>
  </div>
  <div class="hero-media">${img('ph-lounge', 'The Parlor at Elsie Penthouse: leather banquettes, club chairs and a glowing coffered ceiling', '(max-width: 860px) 100vw, 55vw', true)}<span class="floor-mark" aria-hidden="true"><small>Floor</small>24</span></div>
</section>

<section class="sec" id="space">
  <div class="wrap">
    <div class="sec-head"><h2>The space</h2><p>From glamorous private parties to exclusive soirées, the Penthouse is designed for those who want their events to be as bold as they are beautiful.</p></div>
    <div class="grid-2">
      <article class="card">${frame('ph-wide-amber', 'The Ballroom set with round tables under an amber coffered ceiling', 'r-32')}<h3>The Ballroom</h3><p>A wide herringbone floor, wood-clad columns and a bar along the wall. Set it for a seated dinner, clear it for dancing, or do both in one night.</p></article>
      <article class="card">${frame('ph-lounge', 'The Parlor with leather banquettes and club chairs', 'r-32')}<h3>The Parlor</h3><p>A lounge of leather banquettes, club chairs and low light, for cocktail receptions and smaller gatherings.</p></article>
    </div>
    <div class="facts" style="margin-top:clamp(40px,6vw,72px)">
      <div><b>24th</b><span>floor of 1412 Broadway, one below the Rooftop</span></div>
      <div><b>Two</b><span>rooms, booked together or on their own</span></div>
      <div><b>Private</b><span>events and ticketed nights, no walk-ins</span></div>
      <div><b>Midtown</b><span>two blocks from Bryant Park, near Times Square</span></div>
    </div>
  </div>
</section>

<section class="sec sec-alt">
  <div class="wrap">
    <div class="sec-head"><h2>From the door to the last dance</h2><p>A mirrored hallway on the way in, cocktails at the bar and a floor that fills up fast.</p></div>
    <div class="grid-3">
      <figure class="card" style="margin:0">${frame('ph-hallway', 'The mirrored hallway leading into Elsie Penthouse', 'r-45', '(max-width: 900px) 100vw, 33vw')}<h3>The arrival</h3><p>A mirrored hallway with a gilded ceiling.</p></figure>
      <figure class="card" style="margin:0">${frame('ph-cocktails', 'Four cocktails lined up on the Penthouse bar', 'r-45', '(max-width: 900px) 100vw, 33vw')}<h3>The bar</h3><p>Signature cocktails, made to order.</p></figure>
      <figure class="card" style="margin:0">${frame('ph-party', 'Guests dancing at a party in the Penthouse', 'r-45', '(max-width: 900px) 100vw, 33vw')}<h3>The party</h3><p>Room to mingle, toast and dance.</p></figure>
    </div>
  </div>
</section>

<section class="sec">
  <div class="wrap split top">
    <div>
      <h2>What happens here</h2>
      <p class="lede">The Penthouse has hosted seated galas, sunset DJ parties and New Year's Eve. Tell us what you have in mind.</p>
      <div class="actions"><a class="btn" href="/penthouse/events/">See event types</a></div>
    </div>
    <ul class="rows">
      <li><span class="n">Weddings and receptions</span><span class="d">Ceremony upstairs, dinner and dancing down here.</span></li>
      <li><span class="n">Galas and seated dinners</span><span class="d">Round tables across the Ballroom with the bar close by.</span></li>
      <li><span class="n">Corporate and brand events</span><span class="d">Launches, holiday parties and client nights in the middle of Midtown.</span></li>
      <li><span class="n">Ticketed nights</span><span class="d">Signature parties on the Elsie calendar, including New Year's Eve.</span></li>
    </ul>
  </div>
</section>

<section class="sec sec-alt">
  <div class="wrap">
    <div class="sec-head"><h2>In the press</h2><a class="link" href="/penthouse/press/">All coverage</a></div>
    ${pressList(phPress)}
  </div>
</section>

<section class="sec">
  <div class="wrap faq-layout">
    <aside><h2>Questions</h2><p style="margin-top:16px"><a class="link" href="/penthouse/faq/">Read all ${allPhFaq.length}</a></p></aside>
    <div>${faqItems([penthouseFaq[0].items[0], penthouseFaq[0].items[2], penthouseFaq[1].items[1], penthouseFaq[1].items[4]])}</div>
  </div>
</section>

<section class="cta"><div class="wrap"><h2>Bring us your date and headcount</h2><div class="actions" style="margin:0"><a class="btn" href="/penthouse/inquire/">Plan your event</a></div></div></section>`,
});

page({
  theme: 'penthouse', path: '/penthouse/events/', title: 'Weddings, Galas and Corporate Events | Elsie Penthouse NYC', extraLd: eventsLd('penthouse'),
  desc: 'Weddings, galas, corporate events and ticketed nights at Elsie Penthouse, the 24th-floor event space below Elsie Rooftop.',
  body: `
${pageHead('Events at the Penthouse', 'Private events most nights, and a few signature parties of our own.', 'ph-party', 'Guests dancing at a party in the Penthouse')}${nightFeatures()}
<section class="sec">
  <div class="wrap">
    <div class="sec-head"><h2>Private events</h2><p>Our events team plans each one with you: the room, the layout, the menu and the bar.</p></div>
    <div class="grid-2">
      <article class="card">${frame('ph-round-table', 'A round table set for ten beside red drapery', 'r-32')}<h3>Weddings and receptions</h3><p>Hold the ceremony or cocktail hour on the Rooftop terraces, then bring everyone down a floor for dinner and dancing.</p></article>
      <article class="card">${frame('ph-dinner-warm', 'Dinner tables across the Ballroom', 'r-32')}<h3>Galas and seated dinners</h3><p>The Ballroom takes round tables across the full floor. A theater company held its 30th anniversary gala here in 2026.</p></article>
      <article class="card">${frame('ph-bar-wide', 'The long bar on the Ballroom wall', 'r-32')}<h3>Corporate and brand events</h3><p>Holiday parties, launches and client evenings, two blocks from Bryant Park and a short walk from Times Square.</p></article>
      <article class="card">${frame('ph-cocktails', 'Four cocktails lined up on the Penthouse bar', 'r-32')}<h3>Birthdays and milestone parties</h3><p>Take the Parlor for a smaller crowd or both rooms when the guest list grows.</p></article>
    </div>
    <div class="actions"><a class="btn" href="/penthouse/inquire/">Plan your event</a></div>
  </div>
</section>
<section class="sec sec-alt">
  <div class="wrap split top">
    <div>
      <h2>Ticketed nights</h2>
      <p class="lede">Some nights the Penthouse is ours. Tickets go on sale on the Elsie ticketing page and signature events sell out.</p>
      <div class="actions"><a class="btn" href="${V.ticketsUrl}" rel="noopener">See dates and tickets</a></div>
    </div>
    <ul class="rows">${nightRows()}</ul>
  </div>
</section>`,
});

page({
  theme: 'penthouse', path: '/penthouse/gallery/', title: 'Photos of Elsie Penthouse | Midtown NYC Event Space',
  desc: 'Photos of Elsie Penthouse: the Ballroom, the Parlor, the bar, the hallway and a party in full swing.',
  body: `
${pageHead('Penthouse gallery', 'The Ballroom, the Parlor, the bar and the way in.')}
<section class="sec"><div class="wrap">${masonry(galleryPh)}<div class="actions"><a class="btn" href="/penthouse/inquire/">Plan your event</a><a class="btn btn-ghost" href="/gallery/">See the Rooftop gallery</a></div></div></section>`,
});

page({
  theme: 'penthouse', path: '/penthouse/press/', title: 'Press | Elsie Penthouse, Midtown NYC Event Space',
  desc: 'Press coverage of Elsie Penthouse, the 24th-floor event space in Midtown Manhattan, and of Elsie Rooftop one floor above.',
  body: `
${pageHead('Press', 'Coverage of the Penthouse, and of the Rooftop one floor up.')}
<section class="sec"><div class="wrap">
  <div class="faq-group"><h2>Elsie Penthouse</h2>${pressList(phPress)}</div>
  <div class="faq-group"><h2>Elsie Rooftop</h2>${pressList(press.filter((p) => p.scope === 'rooftop'))}</div>
  <p class="lede">Press inquiries: <a class="link" href="mailto:${V.emailInfo}">${V.emailInfo}</a></p>
</div></section>`,
});

page({
  theme: 'penthouse', path: '/penthouse/faq/', title: 'Elsie Penthouse FAQ | Event Space Questions Answered',
  desc: 'Answers about Elsie Penthouse: where it is, what rooms it has, how to book a private event, tickets, age limits, dress code and getting there.',
  extraLd: [faqLd(allPhFaq)],
  body: `
${pageHead('Questions, answered', 'If yours is not here, ask the events team.')}
<section class="sec"><div class="wrap faq-layout">
  <aside><ul>${penthouseFaq.map((g) => `<li><a class="link" href="#${slug(g.group)}">${esc(g.group)}</a></li>`).join('')}</ul><p style="margin-top:24px" class="muted">Events ${V.phoneHost}<br>${V.emailEvents}</p></aside>
  <div>${penthouseFaq.map((g) => `<div class="faq-group" id="${slug(g.group)}"><h2>${esc(g.group)}</h2>${faqItems(g.items)}</div>`).join('')}</div>
</div></section>
<section class="cta"><div class="wrap"><h2>Still deciding?</h2><div class="actions" style="margin:0"><a class="btn" href="/penthouse/inquire/">Talk to the events team</a></div></div></section>`,
});

page({
  theme: 'penthouse', path: '/penthouse/inquire/', title: 'Book an Event at Elsie Penthouse | Midtown Manhattan',
  desc: 'Send an event inquiry for Elsie Penthouse, the 24th-floor event space at 1412 Broadway in Midtown Manhattan.',
  body: `
${pageHead('Plan your event', 'Share the date, the headcount and what you have in mind. The events team will take it from there.')}
<section class="sec"><div class="wrap split top">
  <div>
    <h2>Talk to us</h2>
    <ul class="rows" style="margin-top:24px">
      <li><span class="n">Events line</span><span class="p"><a href="${V.phoneHostHref}">${V.phoneHost}</a></span></li>
      <li><span class="n">Email</span><span class="p"><a href="mailto:${V.emailEvents}">${V.emailEvents}</a></span></li>
      <li><span class="n">Address</span><span class="p">1412 Broadway, 24th Floor</span></li>
    </ul>
    <div style="margin-top:32px">${frame('ph-table-drapes', 'A round table set for dinner beside red drapery', 'r-32')}</div>
  </div>
  ${inquiryForm('Elsie Penthouse')}
</div></section>`,
});

/* ---------- write ---------- */
for (const p of pages) {
  const file = join(OUT, p.path, 'index.html');
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, layout(p));
}
const today = new Date().toISOString().slice(0, 10);
const urls = pages.map((p) => `  <url><loc>${SITE}${p.path}</loc><lastmod>${today}</lastmod></url>`).join('\n');
writeFileSync(join(OUT, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`);
writeFileSync(join(OUT, 'robots.txt'), robotsTxt());
writeFileSync(join(OUT, 'llms.txt'), llmsTxt(pages));
console.log(`Built ${pages.length} pages into ${OUT}`);

// Structured data, crawler rules and the llms.txt summary.
// Everything here is generated from src/content.mjs so it never drifts from what the pages say.
import { venue as V, hours, menus, spaces, whatsOn, penthouseNights, rooftopFaq, penthouseFaq, events } from './content.mjs';

export const SITE = 'https://www.elsierooftop.com';
const ROOFTOP_ID = `${SITE}/#rooftop`;
const PENTHOUSE_ID = `${SITE}/penthouse/#penthouse`;
const ORG_ID = `${SITE}/#organization`;
const GEO = { '@type': 'GeoCoordinates', latitude: 40.7537642, longitude: -73.986739 };
const img = (n) => `${SITE}/assets/img/${n}-1800.webp`;
const hhmm = (h) => `${String(h % 24).padStart(2, '0')}:00`;
const fmtHour = (h) => { h %= 24; return `${h % 12 || 12}${h >= 12 ? 'pm' : 'am'}`; };
const tel = (href) => href.replace('tel:', ''); // 'tel:+16468342291' -> '+16468342291'

const address = (floor) => ({ '@type': 'PostalAddress', streetAddress: `1412 Broadway, ${floor} Floor`, addressLocality: 'New York', addressRegion: 'NY', postalCode: '10018', addressCountry: 'US' });

const openingHours = () => hours.filter((d) => d.open !== null).map((d) => ({
  '@type': 'OpeningHoursSpecification', dayOfWeek: `https://schema.org/${d.day}`, opens: hhmm(d.open), closes: hhmm(d.close),
}));

const rooftopLd = () => ({
  '@type': ['BarOrPub', 'EventVenue'],
  '@id': ROOFTOP_ID,
  name: 'Elsie Rooftop',
  alternateName: 'Elsie Rooftop NYC',
  description: 'Elsie Rooftop is a year-round rooftop bar and event space on the 25th floor of 1412 Broadway in Midtown Manhattan, near Bryant Park and Times Square. It serves signature cocktails, shareable plates and weekend brunch, with an indoor lounge, enclosed heated terraces and views of the Empire State Building.',
  url: `${SITE}/`,
  telephone: tel(V.phoneMainHref),
  email: V.emailInfo,
  address: address('25th'),
  geo: GEO,
  hasMap: V.mapsUrl,
  openingHoursSpecification: openingHours(),
  priceRange: '$$$',
  servesCuisine: ['Cocktails', 'American', 'Small plates', 'Brunch'],
  acceptsReservations: V.reserveUrl,
  menu: `${SITE}/menus/`,
  image: [img('bar-chandelier'), img('garden-banquettes'), img('greenhouse-terrace'), img('martini-skyline')],
  sameAs: [V.instagram, V.facebook],
  parentOrganization: { '@id': ORG_ID },
  amenityFeature: ['Rooftop terraces', 'Enclosed and heated terraces, open year-round', 'Indoor lounge and bar', 'Skyline views including the Empire State Building', 'Weekend brunch', 'Bottle service', 'Private event spaces', 'Elevator access'].map((name) => ({ '@type': 'LocationFeatureSpecification', name, value: true })),
  containsPlace: spaces.map((s) => ({ '@type': 'Place', name: s.name, description: s.note })),
  knowsAbout: ['Rooftop bars in Midtown Manhattan', 'Rooftop brunch in New York City', 'Private event venues in New York City'],
});

const penthouseLd = () => ({
  '@type': 'EventVenue',
  '@id': PENTHOUSE_ID,
  name: 'Elsie Penthouse',
  description: 'Elsie Penthouse is a private event space on the 24th floor of 1412 Broadway in Midtown Manhattan, one floor below Elsie Rooftop. It has a Ballroom and a Parlor and hosts weddings, galas, corporate events and ticketed nights.',
  url: `${SITE}/penthouse/`,
  telephone: tel(V.phoneHostHref),
  email: V.emailEvents,
  address: address('24th'),
  geo: GEO,
  image: [img('ph-lounge'), img('ph-wide-amber'), img('ph-party')],
  publicAccess: false,
  parentOrganization: { '@id': ORG_ID },
  containsPlace: [{ '@type': 'Place', name: 'The Ballroom' }, { '@type': 'Place', name: 'The Parlor' }],
});

const orgLd = () => ({
  '@type': 'Organization', '@id': ORG_ID, name: 'Elsie Rooftop', url: `${SITE}/`,
  logo: `${SITE}/assets/img/logo-green.png`, sameAs: [V.instagram, V.facebook],
  contactPoint: [
    { '@type': 'ContactPoint', contactType: 'reservations', telephone: tel(V.phoneMainHref), email: V.emailInfo },
    { '@type': 'ContactPoint', contactType: 'private events', telephone: tel(V.phoneHostHref), email: V.emailEvents },
  ],
});
const siteLd = () => ({ '@type': 'WebSite', '@id': `${SITE}/#website`, name: 'Elsie Rooftop', url: `${SITE}/`, publisher: { '@id': ORG_ID } });

const price = (p) => (/^[\d,]+$/.test(p) ? { '@type': 'Offer', price: p.replace(/,/g, ''), priceCurrency: 'USD' } : undefined);
export const menuLd = () => ({
  '@type': 'Menu', '@id': `${SITE}/menus/#menu`, name: 'Elsie Rooftop menus', url: `${SITE}/menus/`, inLanguage: 'en',
  hasMenuSection: Object.entries(menus).map(([key, m]) => ({
    '@type': 'MenuSection', name: m.title, url: `${SITE}/menus/#${key}`, ...(m.intro ? { description: m.intro } : {}),
    hasMenuSection: m.groups.filter((g) => !g.until || Date.now() < Date.parse(g.until)).map((g) => ({
      '@type': 'MenuSection', name: g.name,
      hasMenuItem: g.items.map(([name, p, d]) => ({ '@type': 'MenuItem', name, ...(d ? { description: d } : {}), ...(price(p) ? { offers: price(p) } : {}) })),
    })),
  })),
});

// `where`: 'rooftop' or 'penthouse', so each floor's page lists its own events
export const eventsLd = (where, now = Date.now()) => events.filter((e) => e.where === where && (!e.until || now < Date.parse(e.until))).map((e) => ({
  '@type': 'Event', name: e.name, description: e.description, startDate: e.start, ...(e.end ? { endDate: e.end } : {}),
  eventStatus: 'https://schema.org/EventScheduled', eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
  location: { '@id': e.where === 'penthouse' ? PENTHOUSE_ID : ROOFTOP_ID, '@type': 'Place', name: e.where === 'penthouse' ? 'Elsie Penthouse' : 'Elsie Rooftop', address: address(e.where === 'penthouse' ? '24th' : '25th') },
  organizer: e.organizer ? { '@type': 'Organization', name: e.organizer } : { '@id': ORG_ID }, image: [img(e.image)], typicalAgeRange: '21-',
  ...(e.free ? { isAccessibleForFree: true } : {}),
  offers: { '@type': 'Offer', url: e.url, availability: 'https://schema.org/InStock', ...(e.free ? { price: '0', priceCurrency: 'USD' } : {}) },
  ...(e.schedule ? { eventSchedule: { '@type': 'Schedule', byDay: `https://schema.org/${e.schedule.day}`, repeatFrequency: 'P1W', startTime: e.schedule.startTime, startDate: e.start.slice(0, 10), scheduleTimezone: 'America/New_York' } } : {}),
}));

export const faqLd = (items) => ({ '@type': 'FAQPage', mainEntity: items.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) });

const crumbs = (path, title) => {
  const parts = path.split('/').filter(Boolean);
  if (!parts.length) return null;
  const list = [{ name: 'Elsie Rooftop', item: `${SITE}/` }];
  if (parts[0] === 'penthouse' && parts.length > 1) list.push({ name: 'Elsie Penthouse', item: `${SITE}/penthouse/` });
  list.push({ name: title.split('|')[0].trim(), item: `${SITE}${path}` });
  return { '@type': 'BreadcrumbList', itemListElement: list.map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c.name, item: c.item })) };
};

// One JSON-LD graph per page: the venue it is about, the page itself, breadcrumbs, plus anything page-specific.
export const graphFor = ({ theme, path, title, desc, extra = [] }) => {
  const isPh = theme === 'penthouse';
  const about = isPh ? PENTHOUSE_ID : ROOFTOP_ID;
  const nodes = [
    orgLd(), siteLd(),
    path === '/' ? rooftopLd() : path === '/penthouse/' ? penthouseLd() : null,
    { '@type': 'WebPage', '@id': `${SITE}${path}#webpage`, url: `${SITE}${path}`, name: title, description: desc, inLanguage: 'en-US', isPartOf: { '@id': `${SITE}/#website` }, about: { '@id': about }, dateModified: new Date().toISOString().slice(0, 10) },
    crumbs(path, title),
    ...extra,
  ].filter(Boolean);
  return { '@context': 'https://schema.org', '@graph': nodes };
};

// AI assistants and search crawlers are all welcome. Named explicitly so there is no doubt.
const AI_BOTS = ['GPTBot', 'OAI-SearchBot', 'ChatGPT-User', 'ClaudeBot', 'Claude-SearchBot', 'Claude-User', 'anthropic-ai', 'PerplexityBot', 'Perplexity-User', 'Google-Extended', 'GoogleOther', 'Applebot', 'Applebot-Extended', 'Bingbot', 'CCBot', 'Meta-ExternalAgent', 'Amazonbot', 'DuckAssistBot', 'MistralAI-User', 'YouBot', 'cohere-ai'];
export const robotsTxt = () => `# Elsie Rooftop welcomes search engines and AI assistants.\nUser-agent: *\nAllow: /\n\n${AI_BOTS.map((b) => `User-agent: ${b}\nAllow: /\n`).join('\n')}\nSitemap: ${SITE}/sitemap.xml\n`;

// llms.txt: a plain-language fact sheet for AI assistants (https://llmstxt.org).
export const llmsTxt = (pages) => {
  const hoursLines = hours.map((d) => `- ${d.day}: ${d.open === null ? 'Closed' : `${fmtHour(d.open)} to ${fmtHour(d.close)}`}`).join('\n');
  const live = (g) => !g.until || Date.now() < Date.parse(g.until);
  const cocktails = menus.beverages.groups.filter((g) => live(g) && /cocktail|classics|mocktail/i.test(g.name)).map((g) => `${g.name}: ${g.items.map(([n, p]) => `${n} ($${p})`).join(', ')}`).join('. ');
  const bites = menus.bites.groups[0].items.map(([n, p]) => `${n} ($${p})`).join(', ');
  const brunch = menus.brunch.groups[0].items.map(([n, p]) => `${n} ($${p})`).join(', ');
  const qa = (items) => items.map(([q, a]) => `### ${q}\n${a}`).join('\n\n');
  return `# Elsie Rooftop

> Elsie Rooftop is a year-round rooftop bar and event space on the 25th floor of 1412 Broadway in Midtown Manhattan, New York City, near Bryant Park and Times Square. It is named for the decorator Elsie de Wolfe and serves signature cocktails, shareable plates and weekend brunch, with an indoor lounge, enclosed heated terraces and views of the Empire State Building. Elsie Penthouse, on the 24th floor of the same building, is its private event space.

## Key facts

- Type: rooftop bar, cocktail lounge and event venue
- Address: 1412 Broadway, 25th Floor, New York, NY 10018 (between 39th and 40th Streets)
- Neighborhood: Midtown Manhattan, two blocks from Bryant Park and a short walk from Times Square
- Nearest subway: Times Sq–42 St and 42 St–Bryant Pk
- Reservations: ${V.reserveUrl} or ${V.phoneMain}
- Private events: ${V.emailEvents} or ${V.phoneHost}
- General inquiries: ${V.emailInfo}
- Open year-round: indoor lounge plus enclosed, heated terraces
- Views: Midtown skyline, including the Empire State Building
- Age policy: all ages until 7pm (including weekend brunch); 21 and over after 7pm
- Dress code: business or smart casual suggested
- Instagram: ${V.instagram}

## Hours

${hoursLines}

## Food and drink

- Cocktails. ${cocktails}
- Shareable plates: ${bites}
- Weekend brunch: ${menus.brunch.intro} Plates: ${brunch}
- Bottle service is available. Full menus with prices: ${SITE}/menus/

## Events

${whatsOn.map((e) => `- ${e.name}: ${e.when}. ${e.note}`).join('\n')}
- Tickets and the current calendar: ${V.ticketsUrl}

## Ticketed nights at Elsie Penthouse

${penthouseNights.filter((e) => !e.until || Date.now() < Date.parse(e.until)).map((e) => `- ${e.name}: ${e.when}. ${e.note}${e.url ? ` Tickets: ${e.url}` : ''}${e.phone ? ` Questions about this night: ${e.phone}` : ''}`).join('\n')}

## Private events

Elsie Rooftop has five event spaces on the roof: ${spaces.map((s) => s.name).join(', ')}. Elsie Penthouse on the 24th floor adds a Ballroom and a Parlor for weddings, galas, corporate events and parties. Inquiries: ${V.emailEvents}, ${V.phoneHost}.

## Common questions about Elsie Rooftop

${qa(rooftopFaq)}

## Common questions about Elsie Penthouse

${qa(penthouseFaq.flatMap((g) => g.items))}

## Pages

${pages.map((p) => `- [${p.title.split('|')[0].trim()}](${SITE}${p.path}): ${p.desc}`).join('\n')}
`;
};

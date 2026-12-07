/**
 * TivoroTV: central business configuration.
 * Every claim on the website is read from this file (or ./pricing.js).
 * `null` means "not confirmed": the UI hides it instead of guessing.
 */

export const site = {
  name: 'TivoroTV',
  shortName: 'TivoroTV',
  /** Other spellings people type into search (structured data, Google site name). */
  alternateNames: ['Tivoro TV', 'Tivoro IPTV', 'TivoroTV IPTV', 'Tivoro TV IPTV', 'Tivorotv', 'tivorotv.it.com'],
  contentUpdated: '2026-12-07',
  verification: { google: null, bing: null, yandex: null },
  legalName: null,
  /** www is the canonical host. Never mix it with the bare domain. */
  url: 'https://www.tivorotv.it.com',
  locale: 'en',
  ogLocale: 'en_US',
  tagline: 'Every match, series and channel you care about, one login.',
  description:
    'TivoroTV: the best IPTV subscription for the USA, Canada and Europe, with 50,000+ live channels, 200,000+ VOD movies and series in 4K, a free trial and 24/7 WhatsApp help.',
  ogImage: '/og/tivorotv-share.png',
  themeColor: '#0b1511',

  contact: {
    whatsappE164: '+447882781998',
    whatsappDigits: '447882781998',
    email: null,
  },

  social: [],
};

/** Confirmed business facts. `null` = unconfirmed, hidden on the site. */
export const facts = {
  channelCount: 50000,
  vodCount: 200000,
  serverUptime: '99.9%',
  maxQuality: '4K Ultra HD & Full HD',
  epgAvailable: true,
  catchUpAvailable: null,
  activationTime: null,
  supportHours: '24/7',
  paymentMethods: [],
  refundWindowDays: 5,
  freeTrial: true,
  jurisdiction: null,
  servingRegions: ['USA', 'Canada', 'Europe'],
};

const B = 'TivoroTV';

/** Prefilled WhatsApp messages, by context. */
export const whatsappMessages = {
  general: `Hello ${B}, which plan would suit my household best?`,
  header: `Hello ${B}, I have one quick question before I order.`,
  support: `Hello ${B}, I am stuck while setting up and could use a hand.`,
  help: (topic) => `Hello ${B}, the help article "${topic}" did not fully fix my problem.`,
  installation: (device) => `Hello ${B}, I am setting this up on my ${device}. Which player app do you recommend?`,
  plan: (planLabel, devices) =>
    `Hello ${B}, I would like the ${planLabel} plan for ${devices} screen${devices > 1 ? 's' : ''}. What happens next?`,
  planPrice: (planLabel, devices, price) =>
    `Hello ${B}, I would like the ${planLabel} plan for ${devices} screen${devices > 1 ? 's' : ''} at ${price}. What happens next?`,
  channels: `Hello ${B}, is the channel I follow included in your line-up?`,
  category: (name) => `Hello ${B}, what do I get in your ${name} section?`,
  freeTrial: `Hello ${B}, I would like a free trial before I decide.`,
  reseller: (credits, price) =>
    credits
      ? `Hello ${B}, I am considering the ${credits}-credit reseller pack (${price}).`
      : `Hello ${B}, could you explain how the reseller programme works?`,
  resellerDemo: `Hello ${B}, could I see the reseller panel before I buy credits?`,
  footer: `Hello ${B}, I would like to ask the team something.`,
};

/**
 * Support centre: topics and short articles. Each topic has a page (/support/<id>/);
 * articles are anchored sections (#<slug>). Paragraphs support [label](/path/) links and **bold**.
 */
export const helpCategories = [
  {
    id: 'getting-started',
    icon: 'play',
    title: 'Getting started',
    seoTitle: 'TivoroTV Setup Help: From Order to First Channel',
    metaDescription: 'TivoroTV getting started: order a plan, receive your Xtream, M3U or MAG login, install a player and open 50,000+ channels in 4K with 24/7 WhatsApp help.',
    intro: 'Your first day with the service, from ordering a plan to seeing the first live channel.',
    articles: [
      {
        slug: 'how-ordering-works',
        title: 'What happens after you order',
        body: [
          'Pick your screens and plan length on the [pricing page](/pricing/) or in the [order form](/order/). Both open WhatsApp with your choice already typed, so you only press send.',
          'Someone on the team replies, agrees the price and payment method with you, and activates your line. No payment is taken on this website.',
        ],
      },
      {
        slug: 'login-details',
        title: 'The three kinds of login',
        body: [
          'Your details come in one of three forms: **Xtream Codes** (a server address, a username and a password), an **M3U link**, or a **MAG portal** address for MAG boxes.',
          'Xtream Codes suits most modern players, since channel groups, the guide and the VOD shelves all load from it. An M3U link opens in nearly any player, VLC included. A MAG portal is only for MAG boxes and is tied to the MAC address printed on the box.',
        ],
      },
      {
        slug: 'choosing-a-player',
        title: 'Choosing a player app',
        body: [
          'TivoroTV runs inside player apps made by other companies, and the best one depends on your screen. When you order, the team names a good match for your exact model.',
          'Install it, then follow the [guide for your device](/installation/). One player can go on several devices; your plan only limits how many play together.',
        ],
      },
      {
        slug: 'first-sign-in',
        title: 'Your first sign-in',
        body: [
          'Type the details exactly as sent. Logins are case-sensitive, and a stray space after the password is enough to trigger an error. The first sync downloads the channel list and guide, so allow a minute or two.',
          'When it ends, star the channels you open daily so they stay at the top of your list.',
        ],
      },
      {
        slug: 'free-trial-steps',
        title: 'How the free trial works',
        body: [
          'Complete the [free trial form](/free-trial/) with your device, your player and a few channels you care about. WhatsApp opens with those answers ready to send.',
          'Test access arrives in the same chat at no cost. Choose a plan only if the picture convinces you, and use the [plan guide](/blog/pick-the-right-iptv-plan/) for ideas on what to test.',
        ],
      },
    ],
  },
  {
    id: 'troubleshooting',
    icon: 'wifi',
    title: 'Troubleshooting',
    seoTitle: 'TivoroTV IPTV Fixes: Buffering, Login & Guide',
    metaDescription: 'TivoroTV troubleshooting: fast fixes for buffering, a refused login, an empty TV guide, one dead channel or a crashing app, with 24/7 WhatsApp backup.',
    intro: 'The problems we hear about most, and how to fix them. If a fix fails, the team is on WhatsApp at any hour.',
    articles: [
      {
        slug: 'buffering',
        title: 'The picture freezes or buffers',
        body: [
          'Restart the screen and the router, and use a network cable instead of Wi-Fi if you can. Pause game downloads, cloud backups and any other streams in the house.',
          'Count your screens too: a phone or a spare TV left playing takes up one. The [buffering guide](/blog/stop-iptv-buffering/) covers every check in order.',
        ],
      },
      {
        slug: 'login-error',
        title: 'The player rejects the login',
        body: [
          'Enter the details again by hand rather than pasting. Check for capital letters, a zero where the letter O belongs, and a server address missing its “http://” or port number.',
          'Still rejected? Take a photo of the error and send it from the [contact page](/contact/). The team will check your line and resend the details if needed.',
        ],
      },
      {
        slug: 'blank-guide',
        title: 'The TV guide (EPG) is empty',
        body: [
          'Guide data often arrives a few minutes after the first sign-in. Open the player settings and choose “Refresh EPG” or “Update guide” once.',
          'Some players only fill the guide with an Xtream Codes login. If you are using an M3U link, ask the team whether another login type would suit your app better.',
        ],
      },
      {
        slug: 'one-channel-down',
        title: 'Only one channel fails',
        body: [
          'Try two or three other channels first. If they play, the fault is limited to that one channel, so send us its exact name and group.',
          'If nothing plays at all, restart the player and the router, then go through the [buffering steps](#buffering).',
        ],
      },
      {
        slug: 'app-crashes',
        title: 'The player keeps closing',
        body: [
          'Clear the app cache in the device settings, restart the device and free some storage. On a Fire TV Stick, a nearly full drive is the most common cause.',
          'If it still closes, reinstall the player or ask the team for a different app that suits your hardware.',
        ],
      },
    ],
  },
  {
    id: 'billing',
    icon: 'plans',
    title: 'Billing and account',
    seoTitle: 'TivoroTV Billing: Renewals, Screens & Refunds',
    metaDescription: 'TivoroTV billing help: how renewals, extra screens and the 5-day refund window work. Plans from $35 for 1 to 3 screens, never renewed automatically.',
    intro: 'Renewing, adding a screen, requesting a refund and keeping your login private.',
    articles: [
      {
        slug: 'renewing',
        title: 'Renewing your plan',
        body: [
          'Plans never renew by themselves, because this website holds no card details. Message the team before your plan ends, then choose the next length in that chat or on the [pricing page](/pricing/).',
        ],
      },
      {
        slug: 'upgrading-screens',
        title: 'Adding one more screen',
        body: [
          'Need another screen? Send your current plan details from the [contact page](/contact/) and the team will explain how it is added to your existing line.',
        ],
      },
      {
        slug: 'refunds',
        title: 'Requesting a refund',
        body: [
          'If a technical fault stops you watching and support cannot fix it within 5 days of purchase, you can ask for a refund. The full conditions are in the [refund policy](/refund-policy/).',
        ],
      },
      {
        slug: 'account-safety',
        title: 'Keep your login private',
        body: [
          'A login is meant for your own household. Do not post it online or pass it to people outside your home: shared lines can be stopped, and every extra viewer uses one of your screens.',
        ],
      },
    ],
  },
];

export const getHelpCategory = (id) => helpCategories.find((c) => c.id === id);

/** Flat search index for the support-centre search box. */
export const helpIndex = helpCategories.flatMap((c) =>
  c.articles.map((a) => ({
    category: c.title,
    categoryId: c.id,
    slug: a.slug,
    title: a.title,
    text: a.body.join(' ').replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/\*\*/g, ''),
  })),
);

export const faqCategories = [
  {
    id: 'basics',
    title: 'About TivoroTV',
    items: [
      { q: 'What is TivoroTV?', a: 'TivoroTV is an IPTV subscription: live TV plus on-demand films and series delivered over your home internet, with no dish and no cable box. Install a player app on a TV, stick, phone or computer, enter one login and your channels appear. Each common screen has a [setup guide](/installation/).' },
      { q: 'Is it written TivoroTV or Tivoro TV?', a: 'Both point to the same service. The name is written TivoroTV, and people also type Tivoro TV, Tivoro IPTV, TivoroTV IPTV or Tivorotv (the web address is tivorotv.it.com). Search any of them and you will land on this website.' },
      { q: 'What does a subscription include?', a: 'Every plan opens 50,000+ live channels and 200,000+ VOD movies and series, organised by country and category, in 4K and Full HD with a programme guide. The [channels page](/channels/) shows how the line-up is laid out.' },
      { q: 'Do I still need a dish or a cable box?', a: 'No. Everything travels over your internet line. What you need is a [supported screen](/devices/), a player app and the login we send you.' },
      { q: 'Can I try it before paying?', a: 'Yes. Send a [free trial request](/free-trial/) and the team replies on WhatsApp with test access, so you can judge the picture at home first.' },
      { q: 'Which countries is it for?', a: 'TivoroTV is made for homes in the USA, Canada and Europe, and the line-up carries channels from around the world. Live elsewhere? [Ask the team](/contact/) first and you will get a straight answer.' },
    ],
  },
  {
    id: 'plans',
    title: 'Plans and screens',
    items: [
      { q: 'How long can I subscribe for?', a: 'Plans run for 3, 6 or 12 months, each with 1, 2 or 3 screens. The [pricing page](/pricing/) lists every total next to its monthly equivalent.' },
      { q: 'What is a screen?', a: 'One screen is one device playing at a given moment. You can install the app on as many devices as you like; your plan sets how many may watch together.' },
      { q: 'Is a 2-screen plan better value than two single plans?', a: 'Yes. It costs 10% less than two 1-screen plans of the same length, which suits a shared household.' },
      { q: 'Can I add a screen or renew later?', a: 'Usually yes. [Message the team](/contact/) with your plan details and they will explain how to add a screen or renew.' },
      { q: 'Will my card be billed again automatically?', a: 'No. This website stores no card details, so nothing renews by itself. You decide when to renew, on WhatsApp.' },
    ],
  },
  {
    id: 'devices',
    title: 'Devices and apps',
    items: [
      { q: 'What can I watch on?', a: 'Fire TV and Firestick, Android TV and Google TV, Samsung and LG Smart TVs, Apple TV, MAG boxes, iPhone and iPad, Android phones and tablets, Windows PCs and Macs. See the [devices page](/devices/) for the whole list.' },
      { q: 'Which player app should I install?', a: 'It depends on your screen. When you order, the team suggests a player for your exact model, and the [login help](/support/getting-started/#login-details) explains what each app type expects.' },
      { q: 'Does it work outside my home?', a: 'Yes. The login works on any internet connection, provided you stay within the screen count of your plan.' },
    ],
  },
  {
    id: 'setup',
    title: 'Installing and signing in',
    items: [
      { q: 'How will I get my login?', a: 'After the order is confirmed, the team sends Xtream Codes details, an M3U link or a MAG portal address on WhatsApp. [This help article](/support/getting-started/#login-details) compares the three.' },
      { q: 'Is installation complicated?', a: 'Not really. Install a player, enter your details and wait for the first load. Every [setup guide](/installation/) takes a few minutes, and the team can talk you through it live.' },
      { q: 'Is a TV guide included?', a: 'Yes. The EPG comes with the service and appears in players that support it. If it shows empty, the [blank guide fix](/support/troubleshooting/#blank-guide) will help.' },
    ],
  },
  {
    id: 'payment',
    title: 'Payment and refunds',
    items: [
      { q: 'How do I pay?', a: 'Send your choice from the [pricing page or the order form](/order/). The team confirms the payment options and activates your line in the WhatsApp chat. Nothing is charged on this website.' },
      { q: 'What if it does not work on my setup?', a: 'If a technical problem prevents you from watching and the team cannot solve it within 5 days of purchase, you can ask for a refund. The conditions are in the [refund policy](/refund-policy/).' },
    ],
  },
  {
    id: 'help',
    title: 'Fixing problems',
    items: [
      { q: 'What internet speed do I need?', a: 'Allow about 10 Mbps per screen for Full HD and 25 Mbps or more per screen for 4K. A network cable beats Wi-Fi. The [buffering guide](/blog/stop-iptv-buffering/) walks through each check.' },
      { q: 'A channel will not load. What now?', a: 'Open two other channels to rule out your connection, restart the app, then [send us the channel name](/contact/). More fixes live on the [troubleshooting page](/support/troubleshooting/).' },
      { q: 'When is support available?', a: 'Around the clock. People answer WhatsApp messages 24/7 about setup, playback and your account.' },
    ],
  },
];

export const allFaq = faqCategories.flatMap((c) => c.items);

export const homeFaq = [
  faqCategories[0].items[0],
  faqCategories[0].items[1],
  faqCategories[0].items[4],
  faqCategories[1].items[1],
  faqCategories[2].items[0],
  faqCategories[4].items[1],
  faqCategories[5].items[0],
];

export const pricingFaq = [
  faqCategories[1].items[0],
  faqCategories[1].items[1],
  faqCategories[1].items[2],
  faqCategories[1].items[4],
  faqCategories[4].items[0],
  faqCategories[4].items[1],
];

export const trialFaq = [
  { q: 'Is the free trial really free?', a: 'Yes. It needs no card, and the team sends your test access on WhatsApp.' },
  { q: 'What should I check during the trial?', a: 'The live channels you actually watch, the TV guide, and how the picture looks on your own device and connection. Note your must-have channels in the form, and read the [plan guide](/blog/pick-the-right-iptv-plan/) for more ideas.' },
  { q: 'What happens when the trial is over?', a: 'You are not charged. If you liked it, choose a [plan](/pricing/) and the team switches it on.' },
  { q: 'Can I test on a MAG box?', a: 'Yes. Pick “MAG portal” in the form, then send the MAC address printed on the label under the box when the team answers.' },
];

export const resellerFaq = [
  { q: 'How much is one credit?', a: 'One credit equals one month of service for one client connection. A 12-month single-screen line takes 12 credits, and a 3-month two-screen line takes 6.' },
  { q: 'Who sets my clients’ prices?', a: 'You do. The [profit calculator](/reseller/#calculator) gives a quick estimate of your margin.' },
  { q: 'How do I get access to the panel?', a: 'Pick a credit pack and send the request on WhatsApp. Once payment is confirmed, the team opens your panel.' },
  { q: 'Can I see the panel before I buy?', a: 'Yes. Ask for a demo on WhatsApp and the team shows how lines are created and renewed.' },
  { q: 'Who supports my clients?', a: 'You are their first contact. The TivoroTV team backs you up 24/7 on WhatsApp, and your clients can read the free public [setup guides](/installation/).' },
];

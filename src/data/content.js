/** Marketing content blocks. Every claim here must stay accurate for TivoroTV. */

export const categoryTabs = [
  { id: 'all', label: 'All sections' },
  { id: 'sport', label: 'Live sport' },
  { id: 'screen', label: 'Films & series' },
  { id: 'live', label: 'News & networks' },
  { id: 'family', label: 'Kids & family' },
  { id: 'world', label: 'International' },
];

export const categories = [
  { id: 'soccer', tab: 'sport', icon: 'trophy', tone: 'orange', title: 'Football, league by league', text: 'Domestic leagues, European nights, cup draws and international windows, each grouped so a fixture is easy to spot in the guide.' },
  { id: 'us-leagues', tab: 'sport', icon: 'trophy', tone: 'pink', title: 'NBA, NHL, MLB and NFL packages', text: 'League networks and one channel per game, which keeps tonight’s matchup a single scroll away on a crowded schedule.' },
  { id: 'fight-race', tab: 'sport', icon: 'bolt', tone: 'butter', title: 'Motorsport and combat sport', text: 'Grand prix weekends, boxing cards and MMA events get their own groups, so they do not drown among everyday channels.' },
  { id: 'films', tab: 'screen', icon: 'film', tone: 'orange', title: 'A film shelf that keeps growing', text: 'New releases next to old favourites, part of 200,000+ VOD titles, each with a poster, a score and a short synopsis.' },
  { id: 'boxsets', tab: 'screen', icon: 'play', tone: 'pink', title: 'Series by season and episode', text: 'Shows are cut into seasons, so you can begin with episode one or pick up exactly where last night ended.' },
  { id: 'uhd', tab: 'screen', icon: 'spark', tone: 'butter', title: 'A dedicated 4K corner', text: 'Ultra HD channels and titles share a group, and Full HD versions sit beside them for slower lines and older TVs.' },
  { id: 'news', tab: 'live', icon: 'news', tone: 'orange', title: 'News around the clock', text: 'National and international bulletins, morning shows and late-night reports, on air whenever you switch on.' },
  { id: 'local', tab: 'live', icon: 'tv', tone: 'pink', title: 'Networks and local stations', text: 'Major US networks with affiliates sorted by city, each row showing what is on now and what follows.' },
  { id: 'lifestyle', tab: 'live', icon: 'music', tone: 'butter', title: 'Docs, cooking and music', text: 'Travel, food, reality and music channels for the evenings when there is nothing sporty on.' },
  { id: 'cartoons', tab: 'family', icon: 'kids', tone: 'orange', title: 'Kids’ channels', text: 'Cartoon and children’s networks sit in their own groups, and most player apps can hide adult sections behind a PIN.' },
  { id: 'family-films', tab: 'family', icon: 'users', tone: 'pink', title: 'Family movie night', text: 'Animated features and all-ages titles in the VOD shelves, ready for a Sunday afternoon on the sofa.' },
  { id: 'world', tab: 'world', icon: 'globe', tone: 'butter', title: 'Channels from home, wherever home is', text: 'Packages from Europe, Latin America, Africa, the Middle East and Asia, handy when a household speaks more than one language.' },
];

export const steps = [
  { n: 1, title: 'Choose your plan', text: 'Pick 3, 6 or 12 months and 1 to 3 screens on the [pricing page](/pricing/). Prefer to test first? Request a [free trial](/free-trial/).', href: '/pricing/', cta: 'See the plans' },
  { n: 2, title: 'Confirm on WhatsApp', text: 'Your choice becomes a ready-typed message. After payment is agreed, your [login details](/support/getting-started/#login-details) arrive in the same chat.', href: '/order/', cta: 'Open the order form' },
  { n: 3, title: 'Install a player and watch', text: 'Follow the [guide for your screen](/installation/), type in the login and the list loads. If a step blocks you, the team is on WhatsApp.', href: '/installation/', cta: 'Pick your device guide' },
];

/** Real customer reviews only. Leave empty until there are genuine, consented reviews. */
export const reviews = [];

export const screenFilters = [{ id: 'all', label: 'All' }];

const S = (name) => `/images/player/${name}.webp`;

const SIZE = {
  'tp-01': [1920, 952], 'tp-02': [1920, 951], 'tp-03': [1920, 968], 'tp-04': [1920, 946], 'tp-05': [1920, 952],
  'tp-06': [1920, 947], 'tp-07': [1920, 918], 'tp-08': [1920, 946], 'tp-09': [1920, 980], 'tp-10': [1920, 946],
  'tp-11': [1920, 951], 'tp-12': [1920, 950], 'tp-13': [1920, 971], 'tp-14': [1920, 950], 'tp-15': [1920, 974],
  'tp-16': [1920, 951],
};
export const screenSize = (src) => SIZE[src.split('/').pop().replace('.webp', '')] || [1920, 950];

/** Real player captures. Captions say only what is visible; channels come from all over the world. */
export const screens = [
  { id: 'euro-replay', tag: 'Football', image: S('tp-01'), title: 'Club football replays', text: 'A replay channel showing an evening match, with the full replay group listed down the left side.' },
  { id: 'disney-shelf', tag: 'Family', image: S('tp-02'), title: 'Family and animation posters', text: 'A poster wall for a family series category, newest titles first, with the year and a score under every poster.' },
  { id: 'tsn-hockey', tag: 'Hockey', image: S('tp-03'), title: 'Hockey with the timeline underneath', text: 'A live game in the player window, a Canadian sports group beside it and the schedule bar along the bottom.' },
  { id: 'f1-paddock', tag: 'Motorsport', image: S('tp-04'), title: 'Formula 1 and MotoGP group', text: 'A motorsport channel list on the left and a paddock interview playing live in the preview.' },
  { id: 'streaming-4k', tag: '4K series', image: S('tp-05'), title: '4K series from streaming services', text: 'An Ultra HD series category shown as posters, with the group names in a column on the left.' },
  { id: 'uk-general', tag: 'Networks', image: S('tp-06'), title: 'General entertainment channels', text: 'A mixed UK channel group, with a news programme running in the small preview window.' },
  { id: 'hbo-drama', tag: 'Premium', image: S('tp-07'), title: 'Premium drama group', text: 'Premium original channels listed on one side and a period drama on air next to them.' },
  { id: 'baseball', tag: 'Baseball', image: S('tp-08'), title: 'Baseball, a channel for every game', text: 'A baseball package where each fixture has its own entry, and a batter stepping up shown on screen.' },
  { id: 'abc-local', tag: 'Local TV', image: S('tp-09'), title: 'Local stations of a US network', text: 'Affiliates listed by city, a morning show on air and the programme bar running beneath the picture.' },
  { id: 'sky-studio', tag: 'Sports TV', image: S('tp-10'), title: 'Numbered premium sports channels', text: 'A premium sports package listed channel by channel, with a studio panel talking on air.' },
  { id: 'anime-wall', tag: 'Anime', image: S('tp-11'), title: 'The anime wall', text: 'Anime posters mixing long-running classics and recent seasons in one scrolling section.' },
  { id: 'uk-news', tag: 'News', image: S('tp-12'), title: 'A UK news group', text: 'Round-the-clock news channels in one category, with the live bulletin beside the channel names.' },
  { id: 'cbs-regional', tag: 'Local TV', image: S('tp-13'), title: 'Network stations from many cities', text: 'One network group with stations from several cities and a regional feature playing in the preview.' },
  { id: 'euro-replay-2', tag: 'Football', image: S('tp-14'), title: 'Another football replay', text: 'A second replay channel, this time a close-up of a player with the scoreline in the corner.' },
  { id: 'us-news', tag: 'News', image: S('tp-15'), title: 'US news by city', text: 'A news category listing stations city by city, with the programme on air shown on the right.' },
  { id: 'cfb', tag: 'American football', image: S('tp-16'), title: 'College football on Saturday', text: 'A game in progress on a sports network, with the day’s other matchups in the same group.' },
];

/** Headline numbers (confirmed facts only, see config/site.js). */
export const highlights = [
  { icon: 'tv', value: '50,000+', label: 'live channels' },
  { icon: 'film', value: '200,000+', label: 'VOD movies & series' },
  { icon: 'spark', value: '4K & FHD', label: 'picture quality' },
  { icon: 'shield', value: '99.9%', label: 'server uptime' },
  { icon: 'epg', value: 'EPG', label: 'TV guide included' },
  { icon: 'screens', value: '1 to 3', label: 'screens per plan' },
  { icon: 'chat', value: '24/7', label: 'WhatsApp help' },
  { icon: 'globe', value: 'USA, CA, EU', label: 'home markets' },
];

export const features = [
  { icon: 'spark', title: '4K when the stream offers it', text: 'Many channels and titles come in 4K, the rest in Full HD. The picture you get also depends on your TV and [your internet speed](/blog/stop-iptv-buffering/).' },
  { icon: 'epg', title: 'A programme guide that loads', text: 'The [EPG](/support/troubleshooting/#blank-guide) fills in inside supported players, so you can see tonight’s schedule at a glance.' },
  { icon: 'devices', title: 'Nothing new to buy', text: 'Add a player app to a [device you already have](/devices/): Fire TV, Smart TV, Apple TV, MAG, phone, tablet or computer.' },
  { icon: 'doc', title: 'Xtream, M3U or MAG', text: 'Three ways to sign in, and the [login help](/support/getting-started/#login-details) explains which one your player expects.' },
  { icon: 'grid', title: 'A line-up you can browse', text: 'Channels are grouped by type and country, which keeps the [full list](/channels/) manageable instead of endless.' },
  { icon: 'screens', title: 'A screen count that is clear', text: 'Install the player on as many devices as you want. The [plan](/pricing/) decides how many can play at the same moment.' },
  { icon: 'chat', title: 'Real people on WhatsApp', text: 'Message the [support team](/support/) at any hour and someone looks at your actual setup.' },
  { icon: 'gift', title: 'Test it before paying', text: 'Request a [free trial](/free-trial/) and judge the picture on your own TV and connection.' },
];

/** Short reassurances shown near the plans. */
export const promises = [
  { icon: 'gift', title: 'Free trial first', text: 'Try TivoroTV on your own screen with a [free trial](/free-trial/) before any money changes hands.' },
  { icon: 'plans', title: 'Plain pricing', text: 'Every [plan card](/pricing/) shows the full price, the length and the screens. No contract, no surprise add-ons.' },
  { icon: 'shield', title: '5-day refund window', text: 'If a technical fault stops playback and support cannot solve it, the [refund policy](/refund-policy/) covers you for 5 days.' },
  { icon: 'globe', title: 'Built for three regions', text: 'Made for homes in the USA, Canada and Europe, carrying channels from every part of the world.' },
];

/** Poster artwork for the on-demand marquee (small 240×360 WebP files). */
const PO = (n) => `/images/posters/tv-poster-${n}.webp`;
export const posterRows = [
  [
    { src: PO('01'), title: "The Sharks" },
    { src: PO('02'), title: "The Last House" },
    { src: PO('03'), title: "The Devil's Mouth" },
    { src: PO('04'), title: "In the Grey" },
    { src: PO('05'), title: "Elize" },
    { src: PO('06'), title: "The Odyssey" },
    { src: PO('07'), title: "Renfield" },
    { src: PO('08'), title: "The Roundup" },
    { src: PO('09'), title: "The Covenant" },
    { src: PO('10'), title: "Love Again" },
    { src: PO('11'), title: "Luther" },
    { src: PO('12'), title: "John Wick" },
    { src: PO('13'), title: "The Night Agent" },
  ],
  [
    { src: PO('14'), title: "Fall" },
    { src: PO('15'), title: "Fast X" },
    { src: PO('16'), title: "FUBAR" },
    { src: PO('17'), title: "Spider-Man: Across the Spider-Verse" },
    { src: PO('18'), title: "Avatar" },
    { src: PO('19'), title: "Mad God" },
    { src: PO('20'), title: "Extraction 2" },
    { src: PO('21'), title: "Men" },
    { src: PO('22'), title: "Crimes of the Future" },
    { src: PO('23'), title: "Creed III" },
    { src: PO('24'), title: "The Super Mario Bros. Movie" },
    { src: PO('25'), title: "The Gentleman Thief" },
  ],
];

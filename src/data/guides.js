import { devices } from './devices';

/**
 * Setup guides, one per supported device. Steps are app-neutral: the TivoroTV
 * team tells each customer which login type applies (Xtream Codes, M3U link
 * or MAG portal) and which player runs best on their hardware.
 */

const loginStep = {
  title: 'Enter your login details',
  body: 'Use the [login type](/support/getting-started/#login-details) that was sent to you: Xtream Codes (server address, username, password) or an M3U link. Type it in by hand. Logins are case-sensitive, and a space left after the password is the classic cause of a “login failed” message.',
};

const firstLoadStep = {
  title: 'Let it load, then save your favourites',
  body: 'The first sign-in downloads the channel list and the guide, which can take a minute or two. Open a group, start a channel and star the ones you watch every day so they float to the top.',
};

const sharedRequirements = [
  'An active TivoroTV plan or free trial, with the login sent to you on WhatsApp',
  'A stable internet connection (on a TV, a cable is steadier than Wi-Fi)',
  'A little free storage for one player app',
];

const sharedFixes = [
  {
    q: 'The player says my login is wrong',
    a: 'Enter the details by hand rather than pasting. Look at capital letters, a zero used in place of the letter O, and make sure the server address starts with “http://” and ends with its port. Still no luck? Send a screenshot from the [contact page](/contact/).',
  },
  {
    q: 'Channels freeze or buffer',
    a: 'Restart the device and the router, use a cable where possible and pause big downloads. Also check that you are within the screen count of [your plan](/pricing/). Our [buffering guide](/blog/stop-iptv-buffering/) lists every check.',
  },
  {
    q: 'The TV guide stays blank',
    a: 'Guide data can take a few minutes after the first sign-in. If nothing appears, look for “Refresh EPG” or “Update guide” in the player settings, or read the [blank guide fix](/support/troubleshooting/#blank-guide).',
  },
];

const deviceGuides = {
  firestick: {
    intro:
      'A Fire TV Stick makes nearly any HDMI television a TivoroTV screen. Install one player from the Amazon Appstore, enter your [login](/support/getting-started/#login-details) once, and your channel list is waiting every time you switch on.',
    requirements: ['A Fire TV Stick, Fire TV Cube or Fire TV Edition TV signed in to an Amazon account'],
    steps: [
      { title: 'Open Find, then Search', body: 'On the Fire TV home screen, highlight Find and choose Search. You can also hold the microphone button on the remote and say the name of the player our team gave you.' },
      { title: 'Download the player', body: 'Open the app page, press Get or Download and wait for the button to change to Open. Unsure which player to pick? [Ask us](/contact/) before installing anything.' },
      loginStep,
      firstLoadStep,
    ],
    troubleshooting: [
      { q: 'The player lags or closes', a: 'Go to Settings, Applications, Manage Installed Applications, choose the player, then Clear cache and Force stop. Restart from Settings, My Fire TV, Restart. A nearly full stick is the usual culprit, so delete apps you never open.' },
    ],
  },
  'android-tv': {
    intro:
      'Android TV and Google TV sets, Chromecast with Google TV and the NVIDIA Shield all take players straight from Google Play. Once signed in it feels like a built-in TV app, and the same login also runs on [Android phones](/installation/android/).',
    requirements: ['An Android TV or Google TV device signed in to a Google account'],
    steps: [
      { title: 'Launch Google Play', body: 'On Google TV, open the Apps tab and select Search for apps. On older Android TV models, start the Play Store from the apps row.' },
      { title: 'Install the player', body: 'Search for the player our team suggested (see [getting started](/support/getting-started/)), select Install, then Open.' },
      loginStep,
      firstLoadStep,
    ],
    troubleshooting: [
      { q: 'The app freezes on its logo', a: 'Open Settings, Apps, pick the player and clear its cache and data. Restart from Settings, System, Restart, then sign in again.' },
    ],
  },
  'samsung-tv': {
    intro:
      'Samsung Smart TVs run Tizen and come with a store that carries several IPTV players. Some accept your TivoroTV login on the TV itself; others show a device code that you activate on the player’s website. [LG owners](/installation/lg-tv/) follow nearly the same route.',
    requirements: ['A Samsung Smart TV (Tizen) that is online and signed in to a Samsung account'],
    steps: [
      { title: 'Go to Apps in Smart Hub', body: 'Press Home on the remote, open Apps and use the magnifier to search for the player our team named.' },
      { title: 'Install and launch', body: 'Choose Install, then Open. If the app shows a device ID or MAC address instead of a login form, write it down for the next step.' },
      { title: 'Activate the TV or sign in', body: 'For apps with a device code, visit the player’s website on a phone or PC, enter the code and add your M3U link or Xtream details there. Other apps take the login directly on the TV. You can also send the code to the [team](/contact/) to double-check it.' },
      firstLoadStep,
    ],
    troubleshooting: [
      { q: 'The player is missing from the store', a: 'App lists vary by country and model year. Ask for an alternative that runs on your set, or plug a [Firestick](/installation/firestick/) into an HDMI port as an easy workaround.' },
    ],
  },
  'lg-tv': {
    intro:
      'LG TVs run webOS and the LG Content Store. Install a player there and TivoroTV streams on the TV itself, with no extra box. The steps are close to those for [Samsung TVs](/installation/samsung-tv/).',
    requirements: ['An LG Smart TV (webOS) connected to the internet'],
    steps: [
      { title: 'Open the LG Content Store', body: 'Press Home on the Magic Remote and open the LG Content Store (labelled Apps on some models).' },
      { title: 'Install the player', body: 'Search for the player we recommended, choose Install and launch it from the home bar when it finishes.' },
      { title: 'Register the TV or sign in', body: 'If the app displays a MAC address or device key, register it on the player’s website along with your playlist. If not, type your login on the TV.' },
      firstLoadStep,
    ],
    troubleshooting: [
      { q: 'Fast sport looks choppy', a: 'Switch off TruMotion (motion smoothing) in the picture menu and use a network cable if you can. The [buffering guide](/blog/stop-iptv-buffering/) explains why a wired link is steadier.' },
    ],
  },
  'apple-tv': {
    intro: 'On Apple TV, TivoroTV plays in an App Store player controlled with the Siri Remote, one of the tidiest living-room setups you can have. Other screens are covered in the [setup guides](/installation/).',
    requirements: ['An Apple TV HD or Apple TV 4K on a current tvOS'],
    steps: [
      { title: 'Open the App Store', body: 'From the home screen, open the App Store and select Search.' },
      { title: 'Get the player', body: 'Look up the player we named, choose Get and open it once the download is done.' },
      loginStep,
      firstLoadStep,
    ],
    troubleshooting: [
      { q: 'The app will not launch after a tvOS update', a: 'Hold the TV button and choose Restart, or go to Settings, System, Restart. If that does not help, delete and reinstall the app, and [tell us](/contact/) if it happens again.' },
    ],
  },
  mag: {
    intro:
      'MAG boxes need no apps. They load TivoroTV from a portal that identifies the box by its MAC address. We link the box to your plan and send a [portal address](/support/getting-started/#login-details) for the settings menu.',
    requirements: ['A MAG box connected to your TV and the internet', 'The MAC address on the sticker under the box (usually beginning 00:1A:79)'],
    steps: [
      { title: 'Send us the MAC address', body: 'Message the MAC address from the sticker [on WhatsApp](/contact/). We attach it to your plan and reply with your portal URL.' },
      { title: 'Find the portal settings', body: 'On the box, open Settings, System settings, Servers, Portals.' },
      { title: 'Add the portal', body: 'Call Portal 1 “TivoroTV”, enter the portal URL exactly as sent and press OK.' },
      { title: 'Restart the box', body: 'Select Restart portal, or unplug the box for ten seconds. The channel list loads while it starts.' },
    ],
    troubleshooting: [
      { q: '“Authentication failed” appears at start-up', a: 'Compare the MAC address you sent with the sticker, character by character, check the portal URL for typos and restart. The [login help](/support/getting-started/#login-details) explains portals.' },
    ],
  },
  iphone: {
    intro: 'With an App Store player, TivoroTV goes wherever your iPhone or iPad goes: the kitchen, the garden, a hotel abroad. At home it pairs well with [Apple TV](/installation/apple-tv/).',
    requirements: ['An iPhone or iPad on a recent iOS or iPadOS'],
    steps: [
      { title: 'Install a player', body: 'Open the App Store, search for the player we suggested and tap Get.' },
      loginStep,
      firstLoadStep,
      { title: 'Optional: show it on the TV', body: 'Most players support AirPlay. Tap the AirPlay icon in the app, or open Control Center and choose Screen Mirroring.' },
    ],
    troubleshooting: [
      { q: 'Video stops on mobile data', a: 'Open Settings, Mobile Data (Cellular) and allow the player to use data. Live TV uses plenty of it, so see the [buffering guide](/blog/stop-iptv-buffering/) for ways to cut it down.' },
    ],
  },
  android: {
    intro: 'Google Play offers many IPTV players for Android phones and tablets, so TivoroTV can come with you anywhere with a [steady connection](/blog/stop-iptv-buffering/).',
    requirements: ['An Android phone or tablet with Google Play'],
    steps: [
      { title: 'Get a player', body: 'Open Google Play, search for the player we recommended and tap Install.' },
      loginStep,
      firstLoadStep,
      { title: 'Optional: cast to the TV', body: 'If the player supports Chromecast, tap the cast icon during playback to send the channel to your TV.' },
    ],
    troubleshooting: [
      { q: 'Playback stops when the screen turns off', a: 'Open Settings, Apps, your player, Battery and allow unrestricted background activity.' },
    ],
  },
  windows: {
    intro: 'On a Windows PC, use an IPTV player from the Microsoft Store or load your playlist into a media player such as VLC. The [Mac guide](/installation/mac/) is nearly the same.',
    requirements: ['A PC running Windows 10 or 11'],
    steps: [
      { title: 'Pick a player', body: 'Install the IPTV player we suggested from the Microsoft Store, or download VLC from its official website.' },
      { title: 'Load the playlist', body: 'In an IPTV player, sign in as described in the next step. In VLC, choose Media, Open Network Stream, paste your [M3U link](/support/getting-started/#login-details) and press Play.' },
      loginStep,
      { title: 'Browse the channels', body: 'In VLC, press Ctrl + L to show the whole playlist. A dedicated IPTV player adds groups, favourites and the guide.' },
    ],
    troubleshooting: [
      { q: 'VLC plays only one channel', a: 'Open View, Playlist (Ctrl + L) to list every channel and switch between them.' },
    ],
  },
  mac: {
    intro: 'On a Mac, watch TivoroTV in a native Mac App Store player, or open the playlist in VLC just as you would on a [Windows PC](/installation/windows/).',
    requirements: ['A Mac on a recent macOS'],
    steps: [
      { title: 'Pick a player', body: 'Install the player we recommended from the Mac App Store, or get VLC from its official site.' },
      { title: 'Load the playlist', body: 'In an IPTV player, enter your login. In VLC, choose File, Open Network, paste your [M3U link](/support/getting-started/#login-details) and click Open.' },
      loginStep,
      { title: 'Browse the channels', body: 'In VLC, open Window, Playlist to see every channel. Dedicated players add groups, favourites and the guide.' },
    ],
    troubleshooting: [
      { q: 'macOS blocks the app', a: 'Apps from outside the App Store may need approval under System Settings, Privacy & Security. Download only from the App Store or the developer’s own site, and [ask us](/contact/) if you are unsure.' },
    ],
  },
};

const relatedMap = {
  firestick: ['android-tv', 'samsung-tv', 'lg-tv'],
  'android-tv': ['firestick', 'android', 'samsung-tv'],
  'samsung-tv': ['lg-tv', 'firestick', 'android-tv'],
  'lg-tv': ['samsung-tv', 'firestick', 'android-tv'],
  'apple-tv': ['iphone', 'mac', 'firestick'],
  mag: ['android-tv', 'firestick', 'samsung-tv'],
  iphone: ['apple-tv', 'android', 'mac'],
  android: ['android-tv', 'iphone', 'windows'],
  windows: ['mac', 'android', 'firestick'],
  mac: ['windows', 'iphone', 'apple-tv'],
};

export const guides = devices
  .filter((d) => d.supported && deviceGuides[d.slug])
  .map((d) => {
    const g = deviceGuides[d.slug];
    return {
      slug: d.slug,
      device: d,
      title: `How to install IPTV on ${d.name}`,
      intro: g.intro,
      requirements: [...sharedRequirements, ...g.requirements],
      steps: g.steps,
      troubleshooting: [...g.troubleshooting, ...sharedFixes],
      faq: [
        {
          q: `Which player works best on ${d.short}?`,
          a: 'Player apps change often, so the [TivoroTV team](/contact/) names one that runs well on your exact model today. Ask on WhatsApp whenever you like.',
        },
        {
          q: `Does one plan cover ${d.short} and my other devices?`,
          a: 'Yes. Install the player on every device you own. How many can stream together depends on the [screens in your plan](/pricing/).',
        },
      ],
      related: (relatedMap[d.slug] || []).filter((s) => deviceGuides[s]),
    };
  });

export const getGuide = (slug) => guides.find((g) => g.slug === slug);

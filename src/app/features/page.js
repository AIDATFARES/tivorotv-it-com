import Image from 'next/image';
import Link from 'next/link';
import Icon from '@/components/Icon';
import Reveal from '@/components/Reveal';
import { CardGrid } from '@/components/Sections';
import { CtaBand, JsonLd, PageHero, SectionHead } from '@/components/ui';
import { whatsappMessages } from '@/config/site';
import { features } from '@/data/content';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, graph, webPageLd } from '@/lib/jsonld';

const title = 'TivoroTV IPTV Features: 4K, EPG Guide, VOD & Support';
const description =
  'TivoroTV features: the best IPTV subscription with 50,000+ channels and 200,000+ VOD movies & series, 4K and Full HD streams, a TV guide and 24/7 support.';
const path = '/features/';

export const metadata = buildMetadata({ title, description, path });

const deep = [
  {
    eyebrow: 'Live TV',
    title: 'Live TV laid out like a proper programme guide',
    text: 'Every channel carries its logo and what is on right now, and groups follow type and country. Hop from sport to news to entertainment with the remote, and pin the channels you watch most.',
    points: ['50,000+ live channels', 'What is on now and next, per channel', 'Favourites and recent channels in most players'],
    image: '/images/player/tp-09.webp',
    alt: 'TivoroTV player showing regional network stations by city, a morning show on air and the schedule bar underneath',
    w: 1920,
    h: 980,
    raw: true,
  },
  {
    eyebrow: 'VOD',
    title: '200,000+ VOD movies and series for when live TV can wait',
    text: 'Films and shows have their own shelves, each title with a poster and a rating. Episodes are grouped by season, and most players resume at the minute you stopped.',
    points: ['Full series and new films', 'Posters, scores and short synopses', 'Resume playback in most players'],
    image: '/images/player/tp-05.webp',
    alt: 'TivoroTV 4K series shelf with rows of posters, release years and scores',
    w: 1920,
    h: 952,
    raw: true,
  },
  {
    eyebrow: 'Every screen',
    title: 'One subscription for every screen in the house',
    text: 'Install the player on every device you own. Your plan sets how many play together, so a match, a drama and a cartoon can all run at once.',
    points: ['1, 2 or 3 screens together', 'Smart TVs, sticks, MAG boxes, phones and computers', 'Its own setup guide for each device'],
    image: '/images/sections/tv-device-lineup.webp',
    alt: 'Illustration of a TV, laptop, phone and streaming stick, all playing TivoroTV IPTV',
    w: 1200,
    h: 800,
  },
];

export default function FeaturesPage() {
  const crumbs = [{ name: 'Features', path }];
  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description }), breadcrumbLd(crumbs))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="Features"
        title="What every TivoroTV IPTV plan includes"
        lead="TivoroTV puts live TV, a VOD library, a programme guide and three login types into one subscription. Here is what each part means in everyday use, before you compare the [plans](/pricing/)."
      />
      <section className="section" aria-labelledby="all-features-title">
        <div className="container">
          <SectionHead eyebrow="Overview" title="Eight features in every plan" id="all-features-title">
            None of these is an add-on: they come with every [plan](/pricing/), whatever its length or number of screens.
          </SectionHead>
          <CardGrid items={features} cols={4} />
        </div>
      </section>

      {deep.map((d, i) => (
        <section key={d.title} className={`section${i % 2 === 0 ? ' section--alt' : ''}`} aria-labelledby={`deep-${i}`}>
          <div className={`container split${i % 2 ? ' split--reverse' : ''}`}>
            <Reveal className="split__media">
              <div className="media-frame media-frame--tilt">
                <Image src={d.image} alt={d.alt} width={d.w} height={d.h} sizes="(max-width: 900px) 100vw, 560px" unoptimized={d.raw} />
              </div>
            </Reveal>
            <Reveal>
              <span className="eyebrow">{d.eyebrow}</span>
              <h2 id={`deep-${i}`}>{d.title}</h2>
              <p className="lead">{d.text}</p>
              <ul className="check-list">
                {d.points.map((p) => <li key={p}><Icon name="check" /> <span>{p}</span></li>)}
              </ul>
            </Reveal>
          </div>
        </section>
      ))}

      <section className="section section--alt" aria-labelledby="login-title">
        <div className="container">
          <SectionHead eyebrow="Login options" title="Xtream, M3U or MAG: three ways in" id="login-title">
            The team sends whichever type suits your device. The [getting started help](/support/getting-started/#login-details) explains each one in more depth.
          </SectionHead>
          <div className="grid grid--3">
            <div className="card card--hover"><div className="icon-badge"><Icon name="lock" /></div><h3>Xtream Codes</h3><p>A server address, a username and a password. Channel groups, the guide and the VOD shelves all load through it, so most current players favour it.</p></div>
            <div className="card card--hover"><div className="icon-badge"><Icon name="doc" /></div><h3>M3U link</h3><p>One web address that almost any player can open, including <Link href="/installation/windows/">VLC on a computer</Link>.</p></div>
            <div className="card card--hover"><div className="icon-badge"><Icon name="box" /></div><h3>MAG portal</h3><p>Built for MAG set-top boxes and linked to the box’s MAC address. The <Link href="/installation/mag/">MAG guide</Link> shows where to enter it.</p></div>
          </div>
        </div>
      </section>

      <CtaBand
        title="Check every feature on your own TV"
        text="Ask for a [free trial](/free-trial/), or go straight to the plans."
        primary={{ href: '/pricing/', label: 'Choose a plan' }}
        whatsappMessage={whatsappMessages.freeTrial}
        whatsappLabel="Start a free trial"
      />
    </>
  );
}

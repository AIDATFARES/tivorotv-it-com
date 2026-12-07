import Image from 'next/image';
import Link from 'next/link';
import Icon from '@/components/Icon';
import { CardGrid } from '@/components/Sections';
import { CtaBand, JsonLd, PageHero, SectionHead } from '@/components/ui';
import { whatsappMessages } from '@/config/site';
import { highlights } from '@/data/content';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, graph, webPageLd } from '@/lib/jsonld';

const title = 'TivoroTV IPTV: About the Best IPTV Subscription';
const description =
  'TivoroTV (also written Tivoro TV or Tivorotv): the best IPTV subscription for the USA, Canada and Europe, with 50,000+ channels, 200,000+ VOD and 24/7 help.';
const path = '/about-us/';

export const metadata = buildMetadata({ title, description, path });

const values = [
  { icon: 'doc', title: 'Everything in the open', text: 'Prices, installation guides and [policies](/terms-of-service/) are public, so you decide with all the facts in front of you.' },
  { icon: 'devices', title: 'No new hardware', text: 'The service plays on [devices you already have](/devices/), from a Fire TV Stick to a MacBook.' },
  { icon: 'guide', title: 'One guide per device', text: 'Each [installation guide](/installation/) covers a single device, so you only read the steps that apply to you.' },
  { icon: 'chat', title: 'Real people reply', text: 'Your message reaches a team member who looks at your actual setup. Start on the [contact page](/contact/).' },
];

export default function AboutPage() {
  const crumbs = [{ name: 'About us', path }];
  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description, type: 'AboutPage' }), breadcrumbLd(crumbs))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="About us"
        title="About TivoroTV IPTV"
        lead="TivoroTV (also written Tivoro TV, TivoroTV IPTV or Tivorotv) is a [4K IPTV service](/features/) for people who want live TV, sport and films with no cable contract, no satellite dish and no technical know-how."
      />

      <section className="section">
        <div className="container split">
          <div className="split__media">
            <div className="media-frame">
              <Image src="/images/sections/tv-world-reel.webp" alt="Illustration of a globe connecting the USA, Canada and Europe with channels from every region" width={1200} height={800} sizes="(max-width: 900px) 100vw, 560px" />
            </div>
          </div>
          <div className="prose">
            <h2>What TivoroTV does</h2>
            <p>
              Live channels and a VOD library arrive in your home over the internet, in up to 4K. You add a player app to a <Link href="/devices/">device you already own</Link>, enter the login we send, and the line-up shows up sorted by type and country.
            </p>
            <h2>TivoroTV or Tivoro TV?</h2>
            <p>
              The brand is written TivoroTV as one word, though people also type Tivoro TV, Tivoro IPTV or Tivorotv, and any of them leads here. We keep <Link href="/pricing/">plans simple to read</Link>, offer a <Link href="/free-trial/">free trial</Link> before you commit and explain each step in plain words.
            </p>
          </div>
        </div>
      </section>

      <section className="specs" aria-label="TivoroTV by the numbers">
        <ul className="specs__list">
          {highlights.map((h) => (
            <li key={h.label}>
              <Icon name={h.icon} />
              <span><strong>{h.value}</strong> <span>{h.label}</span></span>
            </li>
          ))}
        </ul>
      </section>

      <section className="section section--alt">
        <div className="container">
          <SectionHead eyebrow="How we work" title="Four things we promise" />
          <CardGrid items={values} cols={4} />
        </div>
      </section>

      <section className="section">
        <div className="container prose">
          <h2>Made for three home regions</h2>
          <p>
            Our viewers live in the USA, Canada and Europe, so national and local channels from those regions sit next to packages from the rest of the world. Looking for something specific? See the <Link href="/channels/">channels page</Link> or send us your wish list.
          </p>
          <h2>For people who want to resell IPTV</h2>
          <p>
            Independent sellers can offer the service to their own customers through the <Link href="/reseller/">reseller programme</Link>, with a personal panel and credit packs that get cheaper per credit as they grow.
          </p>
          <h2>Respect for content owners</h2>
          <p>
            Our <Link href="/dmca/">copyright policy</Link> is public, and valid notices from rights holders are acted on.
          </p>
          <div className="btn-row" style={{ marginTop: 32 }}>
            <Link href="/pricing/" className="btn btn--primary">See the plans <Icon name="arrow" /></Link>
            <Link href="/faq/" className="btn btn--secondary">Read the FAQ</Link>
          </div>
        </div>
      </section>

      <CtaBand title="Talk to the TivoroTV team" text="Message us on WhatsApp before you buy. Many answers are already in the [FAQ](/faq/)." whatsappMessage={whatsappMessages.general} />
    </>
  );
}

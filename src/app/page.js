import Image from 'next/image';
import Link from 'next/link';
import Icon from '@/components/Icon';
import Pricing from '@/components/Pricing';
import FaqAccordion from '@/components/FaqAccordion';
import WhatsAppButton from '@/components/WhatsAppButton';
import Reveal from '@/components/Reveal';
import CategoryExplorer from '@/components/CategoryExplorer';
import ScreenGallery from '@/components/ScreenGallery';
import PosterMarquee from '@/components/PosterMarquee';
import { DeviceGrid, PostCard, Steps } from '@/components/Sections';
import { CtaBand, JsonLd, RichText, SectionHead } from '@/components/ui';
import { facts, whatsappMessages } from '@/config/site';
import { highlights, promises } from '@/data/content';
import { homeFaq } from '@/data/faq';
import { posts } from '@/data/blog';
import { resellerConfig } from '@/config/pricing';
import { activeDurations, formatMoney, getPrice, lowestPlanPrice } from '@/lib/pricing';
import { buildMetadata } from '@/lib/seo';
import { faqLd, graph, serviceLd, webPageLd } from '@/lib/jsonld';

const title = 'TivoroTV IPTV | Best Subscription with 50,000+ Channels';
const description =
  'TivoroTV (also typed Tivoro TV): the best IPTV subscription and #1 IPTV service for the USA, Canada & Europe with 50,000+ channels and 200,000+ VOD in 4K.';

export const metadata = buildMetadata({ title, description, path: '/' });

export default function HomePage() {
  const monthly = activeDurations()
    .map((d) => ({ d, p: getPrice(1, d.id).price }))
    .filter((x) => x.p != null)
    .map((x) => x.p / x.d.months);
  const lowestMonthly = monthly.length ? formatMoney(Math.min(...monthly)) : null;
  const packs = resellerConfig.packages;

  return (
    <>
      <JsonLd data={graph(webPageLd({ path: '/', name: title, description }), serviceLd(), faqLd(homeFaq))} />

      {/* Hero: framed player screenshot on the left, text on the right */}
      <section className="mi-hero" aria-labelledby="hero-title">
        <div className="container mi-hero__inner">
          <div className="mi-hero__copy hero-enter">
            <p className="mi-hero__pill">
              <b>4K</b> {lowestMonthly ? `Plans from ${lowestMonthly} a month` : 'IPTV for every screen'}
            </p>
            <h1 id="hero-title">
              <span className="gradient-text">TivoroTV</span> IPTV: live sport, new releases and 50,000+ channels behind a single login
            </h1>
            <p className="lead">
              TivoroTV (also written Tivoro TV) is an IPTV subscription for the USA, Canada and Europe. Your internet line carries <Link href="/channels/">50,000+ live channels</Link>, a library of 200,000+ movies and series, and 4K pictures wherever the source provides them. It runs on <Link href="/devices/">the TV, stick, phone or computer you already have</Link>, and every device gets its own <Link href="/installation/">setup guide</Link>.
            </p>
            <div className="btn-row">
              <Link href="/pricing/" className="btn btn--primary btn--lg">
                See plans and prices <Icon name="arrow" />
              </Link>
              {facts.freeTrial && (
                <WhatsAppButton message={whatsappMessages.freeTrial} size="lg" variant="outline">
                  Start with a free trial
                </WhatsAppButton>
              )}
            </div>
            <ul className="mi-hero__points">
              <li><Icon name="spark" /> 4K and Full HD picture</li>
              <li><Icon name="screens" /> Plans for 1, 2 or 3 screens</li>
              <li><Icon name="chat" /> WhatsApp support, 24/7</li>
            </ul>
          </div>

          <div className="mi-hero__stage">
            <div className="hero__screen">
              <Image
                src="/images/hero/tp-hero-nfl.webp"
                alt="TivoroTV IPTV player with the NFL package channel list on the left and a live American football game on the right"
                width={1920}
                height={950}
                sizes="(max-width: 960px) 100vw, 620px"
                priority
                unoptimized
              />
            </div>
            <span className="mi-hero__float mi-hero__float--a" aria-hidden="true">
              <Icon name="tv" /> {facts.channelCount.toLocaleString('en-US')}+ channels
            </span>
            <span className="mi-hero__float mi-hero__float--b" aria-hidden="true">
              <Icon name="spark" /> {lowestMonthly ? `From ${lowestMonthly}/mo` : '1 to 3 screens'}
            </span>
          </div>
        </div>
      </section>

      {/* Facts strip */}
      <section className="specs" aria-label="TivoroTV at a glance">
        <ul className="specs__list">
          {highlights.map((h) => (
            <li key={h.label}>
              <Icon name={h.icon} />
              <span><strong>{h.value}</strong> <span>{h.label}</span></span>
            </li>
          ))}
        </ul>
      </section>

      {/* Plans: three separate cards */}
      <section className="section" id="plans" aria-labelledby="plans-title">
        <div className="container">
          <SectionHead eyebrow="Plans & prices" title="Choose your TivoroTV plan: 3, 6 or 12 months" id="plans-title">
            Each plan unlocks the whole [channel line-up](/channels/), the VOD library, 4K and Full HD streams, the TV guide and [round-the-clock help](/support/). Pick 1, 2 or 3 screens; the longer the plan, the cheaper every month gets.
          </SectionHead>
          <Pricing />
          <div className="grid grid--4 promises">
            {promises.map((p, i) => (
              <Reveal key={p.title} delay={i * 0.05} className="promise">
                <Icon name={p.icon} />
                <div>
                  <h3>{p.title}</h3>
                  <p><RichText text={p.text} /></p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="section section--alt" aria-labelledby="how-title">
        <div className="container">
          <SectionHead eyebrow="How it works" title="From order to first channel in three steps" id="how-title">
            No engineer, no dish and no box to rent. A [supported device](/devices/) and your home internet are all it takes.
          </SectionHead>
          <Steps />
        </div>
      </section>

      {/* Player screenshot strip */}
      <section className="section" aria-labelledby="gallery-title">
        <div className="container">
          <SectionHead eyebrow="In the player" title="Real captures of the TivoroTV channel lists" id="gallery-title">
            Unedited screenshots from a player app: live sport next to its guide, news, networks, premium drama and 4K series shelves. All of it is part of one [TivoroTV plan](/pricing/), and the [channels page](/channels/) shows how it is grouped.
          </SectionHead>
          <ScreenGallery />
          <div className="gallery-cta">
            <div>
              <p className="gallery-cta__title">Seen something you like?</p>
              <p>Check the <Link href="/pricing/">plans</Link>, make sure your <Link href="/devices/">device</Link> is supported, or ask if your favourite channel is in the line-up.</p>
            </div>
            <div className="btn-row">
              <Link href="/pricing/" className="btn btn--primary">View the plans <Icon name="arrow" /></Link>
              <WhatsAppButton message={whatsappMessages.channels} variant="outline">Ask about a channel</WhatsAppButton>
            </div>
          </div>
        </div>
      </section>

      {/* On-demand posters: small marquee band */}
      <section className="section section--tight" aria-labelledby="vod-title">
        <div className="container vod-band__head">
          <SectionHead eyebrow="Films & series" title="200,000+ movies and series, ready when you are" id="vod-title">
            New releases, box sets and family favourites live in the on-demand library included with every [TivoroTV plan](/pricing/). Hover over the band to pause it.
          </SectionHead>
        </div>
        <PosterMarquee />
      </section>

      {/* Content sections */}
      <section className="section section--alt" aria-labelledby="cats-title">
        <div className="container">
          <SectionHead eyebrow="What you can watch" title="Sport, films, news and kids, neatly sorted" id="cats-title">
            Each type of programme has its own section, so tonight’s match or the next episode is only a few presses away.
          </SectionHead>
          <CategoryExplorer />
        </div>
      </section>

      {/* Devices */}
      <section className="section" aria-labelledby="devices-title">
        <div className="container">
          <SectionHead eyebrow="Devices" title="Works on the screens you already own" id="devices-title">
            Use TivoroTV on a [Fire TV Stick](/installation/firestick/), a [Samsung](/installation/samsung-tv/) or [LG](/installation/lg-tv/) Smart TV, [Android TV](/installation/android-tv/), Apple TV, a MAG box, phones, tablets and computers, each with a step-by-step guide.
          </SectionHead>
          <DeviceGrid limit={6} />
          <div className="btn-row" style={{ marginTop: 32 }}>
            <Link href="/devices/" className="btn btn--secondary">All supported devices <Icon name="arrow" /></Link>
            <Link href="/installation/" className="btn btn--ghost">Installation guides</Link>
          </div>
        </div>
      </section>

      {/* Reseller teaser */}
      <section className="section section--alt" aria-labelledby="resell-title">
        <div className="container">
          <div className="resell-teaser">
            <div>
              <span className="eyebrow">For resellers</span>
              <h2 id="resell-title">Sell IPTV under your own name with TivoroTV credits</h2>
              <p className="lead">
                Buy credits in bulk, create client lines from your own panel and set your own prices. One credit covers one month of one connection, and packs start at {packs[0].credits} credits for {formatMoney(packs[0].price)}.
              </p>
              <div className="btn-row">
                <Link href="/reseller/" className="btn btn--primary">Reseller details <Icon name="arrow" /></Link>
                <WhatsAppButton message={whatsappMessages.resellerDemo} variant="outline">Request a panel demo</WhatsAppButton>
              </div>
            </div>
            <ul className="resell-teaser__list">
              <li><Icon name="panel" /> <span><strong>Your own panel</strong> to create, renew and track lines</span></li>
              <li><Icon name="coins" /> <span><strong>Credit packs</strong> from {packs[0].credits} to {packs[packs.length - 1].credits} credits</span></li>
              <li><Icon name="calc" /> <span><strong>A profit calculator</strong> on the <Link href="/reseller/">reseller page</Link></span></li>
              <li><Icon name="chat" /> <span><strong>WhatsApp backup</strong> from the TivoroTV team</span></li>
            </ul>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section" aria-labelledby="faq-title">
        <div className="container faq-split">
          <div className="faq-split__aside">
            <SectionHead eyebrow="FAQ" title="Questions about TivoroTV, answered" id="faq-title">
              Short answers to what people ask most. The [full FAQ](/faq/) and the [help centre](/support/) go further.
            </SectionHead>
            <div className="faq-foot">
              <p>Something else on your mind?</p>
              <WhatsAppButton message={whatsappMessages.general} variant="outline">Message the team</WhatsAppButton>
            </div>
          </div>
          <FaqAccordion items={homeFaq} />
        </div>
      </section>

      {/* Blog */}
      <section className="section section--alt" aria-labelledby="blog-title">
        <div className="container">
          <SectionHead eyebrow="Blog" title="Two guides worth reading before you subscribe" id="blog-title">
            Practical, detailed articles from the team, both on the [blog](/blog/).
          </SectionHead>
          <div className="post-grid post-grid--two">
            {posts.map((p) => (
              <PostCard key={p.slug} post={p} />
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        title="Set up before the next big match"
        text="Pick a plan now, or [ask for a free trial](/free-trial/) and see the picture on your own TV first."
        primary={{ href: '/pricing/', label: 'Open the TivoroTV plans' }}
        whatsappMessage={whatsappMessages.freeTrial}
        whatsappLabel="Start with a free trial"
      />
    </>
  );
}

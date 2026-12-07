import Link from 'next/link';
import FaqAccordion from '@/components/FaqAccordion';
import { CtaBand, JsonLd, PageHero } from '@/components/ui';
import { whatsappMessages } from '@/config/site';
import { allFaq, faqCategories } from '@/data/faq';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, faqLd, graph, webPageLd } from '@/lib/jsonld';

const title = 'TivoroTV IPTV FAQ: Free Trial, Screens & Refunds';
const description =
  'TivoroTV FAQ about the best IPTV subscription: free trial, 50,000+ channels, 200,000+ VOD, 4K, 1 to 3 screens, devices, login types, payment and refunds.';
const path = '/faq/';

export const metadata = buildMetadata({ title, description, path });

export default function FaqPage() {
  const crumbs = [{ name: 'FAQ', path }];
  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description, type: 'FAQPage' }), breadcrumbLd(crumbs), faqLd(allFaq))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="FAQ"
        title="TivoroTV IPTV FAQ: your questions answered"
        lead="The questions customers ask most, before and after subscribing, grouped by topic. Detailed fixes are in the [support centre](/support/)."
      >
        <nav aria-label="FAQ topics" className="chip-row">
          {faqCategories.map((c) => (
            <a key={c.id} href={`#${c.id}`} className="chip">{c.title}</a>
          ))}
        </nav>
      </PageHero>

      <section className="section">
        <div className="container faq-layout">
          {faqCategories.map((c, i) => (
            <div key={c.id} id={c.id} className="faq-group">
              <h2><span aria-hidden="true">{String(i + 1).padStart(2, '0')}</span> {c.title}</h2>
              <FaqAccordion items={c.items} defaultOpen={-1} />
            </div>
          ))}
          <p className="muted">
            Need step-by-step instructions? Every device has its own <Link href="/installation/">installation guide</Link>.
          </p>
        </div>
      </section>

      <CtaBand
        title="Can’t find your question?"
        text="A real person replies on WhatsApp at any hour, or you can use the [contact page](/contact/)."
        primary={{ href: '/free-trial/', label: 'Get a free trial' }}
        whatsappMessage={whatsappMessages.general}
      />
    </>
  );
}

import type {ReactNode} from 'react';
import Link from '@docusaurus/Link';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';
import {BASE_URLS, useTopshipEnv} from '@site/src/utils/topshipEnv';

import styles from './index.module.css';

type WorkflowTrack = {
  badge: string;
  title: string;
  summary: string;
  endpoints: string[];
  to: string;
  cta: string;
};

const WORKFLOW_TRACKS: WorkflowTrack[] = [
  {
    badge: 'Domestic & Export',
    title: 'Standard parcel shipping',
    summary:
      'Quote shipping rates between cities, optionally schedule a rider pickup, save the shipment as a draft, and confirm payment from your wallet.',
    endpoints: ['/get-shipment-rate', '/save-shipment', '/pay-from-wallet'],
    to: '/docs/get-started/book-first-shipment',
    cta: 'Follow the booking tutorial →',
  },
  {
    badge: 'Cross-Border Imports',
    title: 'Shop & Ship orders',
    summary:
      'Calculate import rates from overseas hubs with live USD exchange breakdown, submit customs and item descriptions, and track arrival in Nigeria.',
    endpoints: ['/get-shopnship-rates', '/save-shopnship', '/pay-from-wallet'],
    to: '/docs/guides/book-shop-and-ship',
    cta: 'Read the Shop & Ship guide →',
  },
  {
    badge: 'Last-Mile Collection',
    title: 'Hub pickup & tracking',
    summary:
      'Compare pickup rates across Fez, Dellyman, Sendstack, Messenger, and Standard, then monitor all 27 shipment lifecycle states.',
    endpoints: ['/get-pickup-rates', '/track-shipment', '/get-shipments'],
    to: '/docs/guides/track-and-filter-shipments',
    cta: 'Explore tracking & filtering →',
  },
];

function Hero() {
  const env = useTopshipEnv();
  const baseUrl = BASE_URLS[env];

  return (
    <header className={styles.hero}>
      <div className="container">
        <div className={styles.heroGrid}>
          <div className={styles.heroCopy}>
            <span className={styles.eyebrow}>Topship Open Server API</span>
            <Heading as="h1" className={styles.heroTitle}>
              Programmable global shipping for African commerce
            </Heading>
            <p className={styles.heroLead}>
              Quote domestic and international rates, book export and Shop &amp;
              Ship import deliveries, generate waybills from your wallet, and
              track packages across 27 lifecycle states.
            </p>
            <div className={styles.heroActions}>
              <Link
                className="button button--primary button--lg"
                to="/docs/get-started/request-api-keys">
                Start the quickstart
              </Link>
              <Link
                className={styles.secondaryBtn}
                to="/docs/reference/authentication">
                Explore API reference
              </Link>
            </div>
          </div>

          <div className={styles.heroTerminal} aria-label="Sample API request">
            <div className={styles.terminalHeader}>
              <div className={styles.terminalDots} aria-hidden="true">
                <span className={styles.dotRed} />
                <span className={styles.dotAmber} />
                <span className={styles.dotGreen} />
              </div>
              <div className={styles.terminalEndpoint}>
                <span className={styles.methodBadge}>GET</span>
                <span className={styles.endpointPath}>/api/get-shipment-rate</span>
              </div>
              <span
                className={
                  env === 'live' ? styles.envBadgeLive : styles.envBadgeSandbox
                }>
                {env === 'live' ? 'Live' : 'Sandbox'}
              </span>
            </div>

            <div className={styles.terminalSection}>
              <div className={styles.paneLabel}>Request</div>
              <pre className={styles.terminalCode}>
                <code>
                  <span className={styles.tokenCmd}>curl</span>{' '}
                  <span className={styles.tokenFlag}>--get</span>{' '}
                  <span className={styles.tokenString}>
                    &quot;{baseUrl}/api/get-shipment-rate&quot;
                  </span>{' '}
                  <span className={styles.tokenPunct}>\</span>
                  {'\n  '}
                  <span className={styles.tokenFlag}>-H</span>{' '}
                  <span className={styles.tokenString}>
                    &quot;Authorization: Bearer YOUR_API_KEY&quot;
                  </span>{' '}
                  <span className={styles.tokenPunct}>\</span>
                  {'\n  '}
                  <span className={styles.tokenFlag}>--data-urlencode</span>{' '}
                  <span className={styles.tokenPunct}>&apos;shipmentDetail=&#123;</span>
                  {'\n    '}
                  <span className={styles.tokenKey}>&quot;senderDetails&quot;</span>
                  <span className={styles.tokenPunct}>: &#123; </span>
                  <span className={styles.tokenKey}>&quot;cityName&quot;</span>
                  <span className={styles.tokenPunct}>: </span>
                  <span className={styles.tokenString}>&quot;Yaba&quot;</span>
                  <span className={styles.tokenPunct}>, </span>
                  <span className={styles.tokenKey}>&quot;countryCode&quot;</span>
                  <span className={styles.tokenPunct}>: </span>
                  <span className={styles.tokenString}>&quot;NG&quot;</span>
                  <span className={styles.tokenPunct}> &#125;,</span>
                  {'\n    '}
                  <span className={styles.tokenKey}>&quot;receiverDetails&quot;</span>
                  <span className={styles.tokenPunct}>: &#123; </span>
                  <span className={styles.tokenKey}>&quot;cityName&quot;</span>
                  <span className={styles.tokenPunct}>: </span>
                  <span className={styles.tokenString}>&quot;Washington&quot;</span>
                  <span className={styles.tokenPunct}>, </span>
                  <span className={styles.tokenKey}>&quot;countryCode&quot;</span>
                  <span className={styles.tokenPunct}>: </span>
                  <span className={styles.tokenString}>&quot;US&quot;</span>
                  <span className={styles.tokenPunct}> &#125;,</span>
                  {'\n    '}
                  <span className={styles.tokenKey}>&quot;totalWeight&quot;</span>
                  <span className={styles.tokenPunct}>: </span>
                  <span className={styles.tokenNumber}>4</span>
                  {'\n  '}
                  <span className={styles.tokenPunct}>&#125;&apos;</span>
                </code>
              </pre>
            </div>

            <div className={styles.terminalResponseSection}>
              <div className={styles.paneHeader}>
                <span className={styles.paneLabel}>Response</span>
                <span className={styles.statusPill}>200 OK</span>
              </div>
              <pre className={styles.terminalCode}>
                <code>
                  <span className={styles.tokenPunct}>[&#123;</span>
                  {'\n  '}
                  <span className={styles.tokenKey}>&quot;mode&quot;</span>
                  <span className={styles.tokenPunct}>: </span>
                  <span className={styles.tokenString}>&quot;Express&quot;</span>
                  <span className={styles.tokenPunct}>,</span>
                  {'\n  '}
                  <span className={styles.tokenKey}>&quot;cost&quot;</span>
                  <span className={styles.tokenPunct}>: </span>
                  <span className={styles.tokenNumber}>4500000</span>
                  <span className={styles.tokenPunct}>,</span>
                  {'\n  '}
                  <span className={styles.tokenKey}>&quot;duration&quot;</span>
                  <span className={styles.tokenPunct}>: </span>
                  <span className={styles.tokenString}>&quot;3-5 business days&quot;</span>
                  <span className={styles.tokenPunct}>,</span>
                  {'\n  '}
                  <span className={styles.tokenKey}>&quot;currency&quot;</span>
                  <span className={styles.tokenPunct}>: </span>
                  <span className={styles.tokenString}>&quot;NGN&quot;</span>
                  <span className={styles.tokenPunct}>,</span>
                  {'\n  '}
                  <span className={styles.tokenKey}>&quot;pricingTier&quot;</span>
                  <span className={styles.tokenPunct}>: </span>
                  <span className={styles.tokenString}>&quot;Express&quot;</span>
                  {'\n'}
                  <span className={styles.tokenPunct}>&#125;]</span>
                </code>
              </pre>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}

export default function Home(): ReactNode {
  return (
    <Layout
      title="Topship Developers"
      description="Developer documentation for the Topship Open Server API: shipping quotes, Shop & Ship imports, pickup rates, wallet payments, and package tracking.">
      <Hero />
      <main className="container">
        <section className={styles.section}>
          <div className={styles.sectionHeader}>
            <Heading as="h2" className={styles.sectionTitle}>
              Choose your shipping workflow
            </Heading>
            <p className={styles.sectionSubtitle}>
              Topship supports three logistics models out of the box. Pick a
              workflow to see how the endpoints fit together.
            </p>
          </div>
          <div className={styles.trackGrid}>
            {WORKFLOW_TRACKS.map((track) => (
              <Link key={track.to} to={track.to} className={styles.trackCard}>
                <span className={styles.trackBadge}>{track.badge}</span>
                <Heading as="h3" className={styles.trackTitle}>
                  {track.title}
                </Heading>
                <p className={styles.trackSummary}>{track.summary}</p>
                <div className={styles.trackPills}>
                  {track.endpoints.map((ep) => (
                    <code key={ep}>{ep}</code>
                  ))}
                </div>
                <span className={styles.trackCta}>{track.cta}</span>
              </Link>
            ))}
          </div>
        </section>

        <section className={styles.section}>
          <div className={styles.conceptsBanner}>
            <div>
              <Heading as="h2" className={styles.conceptsTitle}>
                Essential integration concepts
              </Heading>
              <p className={styles.conceptsLead}>
                Avoid validation errors by reviewing Topship&apos;s kobo
                conversion rules, 45-character address line limits, 50 item
                categories, and 27 shipment statuses before going live.
              </p>
            </div>
            <div className={styles.conceptsLinks}>
              <Link to="/docs/concepts/pricing-and-charges" className={styles.conceptPill}>
                Pricing, kobo &amp; 7.5% VAT →
              </Link>
              <Link to="/docs/concepts/shipment-lifecycle" className={styles.conceptPill}>
                27 shipment statuses →
              </Link>
              <Link to="/docs/concepts/item-categories" className={styles.conceptPill}>
                50 item categories →
              </Link>
            </div>
          </div>
        </section>
      </main>
    </Layout>
  );
}

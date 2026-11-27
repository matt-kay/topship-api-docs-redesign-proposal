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

type EndpointItem = {
  method: 'GET' | 'POST';
  path: string;
  title: string;
  to: string;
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

const ENDPOINT_GROUPS: {group: string; items: EndpointItem[]}[] = [
  {
    group: 'Rates & Quotes',
    items: [
      {
        method: 'GET',
        path: '/api/get-shipment-rate',
        title: 'Shipment rates',
        to: '/docs/reference/rates-and-quotes/shipment-rates',
      },
      {
        method: 'GET',
        path: '/api/get-shopnship-rates',
        title: 'Shop & Ship rates',
        to: '/docs/reference/rates-and-quotes/shop-and-ship-rates',
      },
      {
        method: 'GET',
        path: '/api/get-pickup-rates',
        title: 'Pickup rates',
        to: '/docs/reference/rates-and-quotes/pickup-rates',
      },
    ],
  },
  {
    group: 'Locations',
    items: [
      {
        method: 'GET',
        path: '/api/get-countries',
        title: 'Countries',
        to: '/docs/reference/locations/countries',
      },
      {
        method: 'GET',
        path: '/api/get-states',
        title: 'States',
        to: '/docs/reference/locations/states',
      },
      {
        method: 'GET',
        path: '/api/get-cities',
        title: 'Cities',
        to: '/docs/reference/locations/cities',
      },
    ],
  },
  {
    group: 'Booking & Wallet Payment',
    items: [
      {
        method: 'POST',
        path: '/api/save-shipment',
        title: 'Save a shipment',
        to: '/docs/reference/shipments/save-shipment',
      },
      {
        method: 'POST',
        path: '/api/save-shopnship',
        title: 'Save a Shop & Ship order',
        to: '/docs/reference/shipments/save-shop-and-ship',
      },
      {
        method: 'POST',
        path: '/api/pay-from-wallet',
        title: 'Pay for a shipment',
        to: '/docs/reference/shipments/pay-from-wallet',
      },
    ],
  },
  {
    group: 'Tracking & Management',
    items: [
      {
        method: 'GET',
        path: '/api/track-shipment',
        title: 'Track a shipment',
        to: '/docs/reference/shipments/track-shipment',
      },
      {
        method: 'GET',
        path: '/api/get-shipments',
        title: 'Booked shipments',
        to: '/docs/reference/shipments/get-shipments',
      },
      {
        method: 'GET',
        path: '/api/get-shipment/{id}',
        title: 'Get a shipment by ID',
        to: '/docs/reference/shipments/get-shipment-by-id',
      },
      {
        method: 'POST',
        path: '/api/cancel-shipment',
        title: 'Cancel a shipment',
        to: '/docs/reference/shipments/cancel-shipment',
      },
    ],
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
            <div className={styles.quickFacts}>
              <div>
                <strong>Bearer Auth</strong>
                <span>Single token header</span>
              </div>
              <div>
                <strong>Kobo Pricing</strong>
                <span>All charges × 100 + 7.5% VAT</span>
              </div>
              <div>
                <strong>Draft → Pay Flow</strong>
                <span>Save drafts before debiting wallet</span>
              </div>
            </div>
          </div>

          <div className={styles.heroTerminal} aria-label="Sample API request">
            <div className={styles.terminalHeader}>
              <span className={styles.terminalDots} aria-hidden="true">
                <i />
                <i />
                <i />
              </span>
              <span className={styles.terminalTitle}>
                GET /api/get-shipment-rate ({env})
              </span>
            </div>
            <pre className={styles.terminalCode}>
              <code>{`curl --get "${baseUrl}/api/get-shipment-rate" \\
  -H "Authorization: Bearer YOUR_API_KEY" \\
  --data-urlencode 'shipmentDetail={
    "senderDetails": { "cityName": "Yaba", "countryCode": "NG" },
    "receiverDetails": { "cityName": "Washington", "countryCode": "US" },
    "totalWeight": 4
  }'

# Response (200 OK)
[
  {
    "mode": "Express",
    "cost": 4500000,
    "duration": "3-5 business days",
    "currency": "NGN",
    "pricingTier": "Express"
  }
]`}</code>
            </pre>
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
          <div className={styles.sectionHeader}>
            <Heading as="h2" className={styles.sectionTitle}>
              Endpoint directory
            </Heading>
            <p className={styles.sectionSubtitle}>
              Jump directly to any of the 13 Topship Open Server endpoints.
            </p>
          </div>
          <div className={styles.directoryGrid}>
            {ENDPOINT_GROUPS.map((group) => (
              <div key={group.group} className={styles.directoryGroup}>
                <Heading as="h3" className={styles.directoryGroupTitle}>
                  {group.group}
                </Heading>
                <ul className={styles.endpointList}>
                  {group.items.map((item) => (
                    <li key={item.to}>
                      <Link to={item.to} className={styles.endpointLink}>
                        <span
                          className={
                            item.method === 'GET'
                              ? styles.badgeGet
                              : styles.badgePost
                          }>
                          {item.method}
                        </span>
                        <span className={styles.endpointMeta}>
                          <strong>{item.title}</strong>
                          <code>{item.path}</code>
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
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

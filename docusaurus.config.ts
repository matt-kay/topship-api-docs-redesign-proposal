import { themes as prismThemes } from 'prism-react-renderer';
import type { Config } from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';

const config: Config = {
  title: 'Topship Developers',
  tagline: 'Build domestic, export, and Shop & Ship logistics into your commerce workflow',
  favicon: 'img/topship-icon.png',

  future: {
    v4: true,
  },

  url: 'https://your-docusaurus-site.example.com',
  baseUrl: '/',

  organizationName: 'matt-kay',
  projectName: 'topship-api-docs-redesign-proposal',

  onBrokenLinks: 'throw',

  i18n: {
    defaultLocale: 'en',
    locales: ['en'],
  },

  presets: [
    [
      'classic',
      {
        docs: {
          sidebarPath: './sidebars.ts',
          editUrl: 'https://github.com/matt-kay/topship-api-docs-redesign-proposal/edit/main/',
        },
        blog: false,
        theme: {
          customCss: './src/css/custom.css',
        },
      } satisfies Preset.Options,
    ],
  ],

  themeConfig: {
    image: 'img/docusaurus-social-card.jpg',
    colorMode: {
      respectPrefersColorScheme: true,
    },
    navbar: {
      title: 'Topship Developers',
      logo: {
        alt: 'Topship',
        src: 'img/topship-icon.png',
        height: 28,
      },
      items: [
        {
          type: 'docSidebar',
          sidebarId: 'getStartedSidebar',
          position: 'left',
          label: 'Get started',
        },
        {
          type: 'docSidebar',
          sidebarId: 'guidesSidebar',
          position: 'left',
          label: 'Guides & concepts',
        },
        {
          type: 'docSidebar',
          sidebarId: 'referenceSidebar',
          position: 'left',
          label: 'API reference',
        },
        {
          type: 'custom-envToggle',
          position: 'right',
        },
      ],
    },
    footer: {
      style: 'dark',
      links: [
        {
          title: 'Get started',
          items: [
            {label: 'Introduction', to: '/docs/get-started/introduction'},
            {label: 'Request API keys', to: '/docs/get-started/request-api-keys'},
            {label: 'Look up locations', to: '/docs/get-started/look-up-locations'},
            {label: 'Get a shipping quote', to: '/docs/get-started/get-first-quote'},
            {label: 'Book your first shipment', to: '/docs/get-started/book-first-shipment'},
          ],
        },
        {
          title: 'Guides & concepts',
          items: [
            {label: 'Book a Shop & Ship order', to: '/docs/guides/book-shop-and-ship'},
            {label: 'Track and filter shipments', to: '/docs/guides/track-and-filter-shipments'},
            {label: 'Shipment lifecycle', to: '/docs/concepts/shipment-lifecycle'},
            {label: 'Pricing, kobo, and VAT', to: '/docs/concepts/pricing-and-charges'},
            {label: 'Item categories and enums', to: '/docs/concepts/item-categories'},
          ],
        },
        {
          title: 'API endpoints',
          items: [
            {label: 'Authentication', to: '/docs/reference/authentication'},
            {label: 'Shipment rates', to: '/docs/reference/rates-and-quotes/shipment-rates'},
            {label: 'Save a shipment', to: '/docs/reference/shipments/save-shipment'},
            {label: 'Pay from wallet', to: '/docs/reference/shipments/pay-from-wallet'},
            {label: 'Track a shipment', to: '/docs/reference/shipments/track-shipment'},
          ],
        },
        {
          title: 'Support',
          items: [
            {label: 'Changelog', to: '/docs/get-started/changelog'},
            {label: 'Go live checklist', to: '/docs/guides/go-live'},
            {label: 'Email tech@topship.africa', href: 'mailto:tech@topship.africa'},
            {label: 'GitHub repository', href: 'https://github.com/matt-kay/topship-api-docs-redesign-proposal'},
          ],
        },
      ],
      copyright: `Copyright © ${new Date().getFullYear()} Kayode Matthew. Built with Docusaurus.`,
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
    },
  } satisfies Preset.ThemeConfig,
};

export default config;

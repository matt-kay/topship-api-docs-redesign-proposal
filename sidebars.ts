import type { SidebarsConfig } from '@docusaurus/plugin-content-docs';

const sidebars: SidebarsConfig = {
  getStartedSidebar: [
    {
      type: 'category',
      label: 'Welcome',
      collapsed: false,
      items: [
        'get-started/introduction',
        'get-started/changelog',
      ],
    },
    {
      type: 'category',
      label: 'Quickstart tutorial',
      collapsed: false,
      items: [
        'get-started/request-api-keys',
        'get-started/look-up-locations',
        'get-started/get-first-quote',
        'get-started/book-first-shipment',
      ],
    },
  ],
  guidesSidebar: [
    {
      type: 'category',
      label: 'Integration guides',
      collapsed: false,
      items: [
        'guides/book-shop-and-ship',
        'guides/track-and-filter-shipments',
        'guides/cancel-shipment',
        'guides/go-live',
      ],
    },
    {
      type: 'category',
      label: 'Core concepts',
      collapsed: false,
      items: [
        'concepts/shipment-lifecycle',
        'concepts/pricing-and-charges',
        'concepts/item-categories',
      ],
    },
  ],
  referenceSidebar: [
    'reference/authentication',
    {
      type: 'category',
      label: 'Rates and quotes',
      collapsed: false,
      items: [
        'reference/rates-and-quotes/shipment-rates',
        'reference/rates-and-quotes/shop-and-ship-rates',
        'reference/rates-and-quotes/pickup-rates',
      ],
    },
    {
      type: 'category',
      label: 'Locations',
      collapsed: false,
      items: [
        'reference/locations/countries',
        'reference/locations/states',
        'reference/locations/cities',
      ],
    },
    {
      type: 'category',
      label: 'Shipments',
      collapsed: false,
      items: [
        'reference/shipments/save-shipment',
        'reference/shipments/save-shop-and-ship',
        'reference/shipments/pay-from-wallet',
        'reference/shipments/get-shipments',
        'reference/shipments/get-shipment-by-id',
        'reference/shipments/track-shipment',
        'reference/shipments/cancel-shipment',
      ],
    },
  ],
};

export default sidebars;

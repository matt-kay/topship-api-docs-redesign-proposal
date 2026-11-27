# Topship developer documentation

A redesign of the [Topship Open Server](https://api-topship.com/shipping/docs#/) API documentation, built with [Docusaurus](https://docusaurus.io). The Topship API lets developers quote domestic and international shipping rates, book standard and Shop & Ship deliveries, pay from a Topship wallet, and track packages from their own apps.

This redesign replaces the single-page Docsify file with a purpose-built logistics developer portal featuring a split-hero landing page, interactive endpoint badges, workflow tracks, searchable enum tables, and an environment switcher.

## Portal design and arrangement
- **Three-part navigation**: the top navigation bar groups content into **Get started** for the overview, changelog, and quickstart tutorial, **Guides & concepts** for integration guides and core concepts in one unified sidebar, and **API reference** for authentication, rates and quotes, locations, and shipments.
- **Split-hero homepage**: features a dark-navy hero with a live curl request and response terminal preview, three shipping workflow cards for domestic and export, cross-border Shop & Ship imports, and last-mile collection, and a four-group interactive endpoint directory.
- **Endpoint badge banners**: reference pages use a custom `<EndpointBadge />` component that shows the HTTP method badge, full environment URL, active environment chip, and required bearer auth header.
- **Sandbox and Live switch**: a switch in the navigation bar changes the base URL in every code sample and endpoint banner between `https://topship-staging.africa/api` and `https://api-topship.com/api` across the site.
- **Consistent writing style**: content follows the [Google developer documentation style guide](https://developers.google.com/style), checked with [Vale](https://vale.sh).

## Content structure
The following table describes where each section of the portal lives:

| Navigation tab | Folder | Contents |
| :--- | :--- | :--- |
| Get started | `docs/get-started` | Introduction, Changelog, and the four-step Quickstart tutorial |
| Guides & concepts | `docs/guides` and `docs/concepts` | Task guides for Shop & Ship, tracking, cancellation, and going live, plus concept pages for the 27 shipment statuses, kobo pricing, 7.5% VAT, and 50 item categories |
| API reference | `docs/reference` | Authentication, Rates and quotes, Locations, and Shipments endpoint specifications |

## Requirements
- Node.js 20 or later
- [Vale](https://vale.sh/docs/install), to check writing style

## Run the site locally
1. Install dependencies:

   ```bash
   npm install
   ```

2. Start the development server:

   ```bash
   npm start
   ```

   The site opens at `http://localhost:3000`. Most changes reload automatically.

If you add or remove a file in `src/theme`, or move or rename pages, restart the server and clear the cache:

```bash
npm run clear && npm start
```

## Write and edit pages
Follow these conventions so new pages match the other pages on the site:

- **Endpoint banners**: on API reference pages, render `<EndpointBadge method="GET" path="/api/get-shipment-rate" />` under `## Endpoint` so the method badge and URL follow the Sandbox and Live switch.
- **Tables**: introduce every table with a sentence that calls it the following table and ends with a colon. In request field tables, use a **Required** column with `Yes` or `No`.
- **Code samples**: give each request a curl example and a JavaScript example, in `<Tabs>`. Use the sandbox base URL `https://topship-staging.africa/api` in examples.
- **Code that mustn't change with the switch**: add `noenv` to the code fence, for example ` ```js noenv `.
- **API field names**: write them exactly as the API expects or returns them, such as `senderDetails` in `/get-shipment-rate` and `senderDetail` in `/save-shipment`.
- **Links**: link to other pages with absolute paths, such as `/docs/reference/shipments/save-shipment`. The build fails on broken links.

## Check writing style
Run Vale on the docs before you open a pull request:

```bash
vale docs
```

The Vale configuration is in `.vale.ini`, and uses the Google style. To accept a correct term that Vale flags, such as a product or place name, add it to `styles/config/vocabularies/Topship/accept.txt`.

## Build
Build the static site:

```bash
npm run build
```

The build writes the site to the `build` folder, and fails if any page has a broken link. To preview the build, run `npm run serve`.

To check the TypeScript in `src`, run `npm run typecheck`.

## Project layout
The following table describes the main files and folders:

| Path | Contents |
| :--- | :--- |
| `docs/` | Documentation pages organized into `get-started`, `guides`, `concepts`, and `reference` |
| `src/pages/index.tsx` | Split-hero homepage, workflow track cards, and endpoint directory |
| `src/components/EndpointBadge/` | HTTP method badge and environment-aware endpoint banner |
| `src/components/EnvToggle/` | Sandbox and Live switch in the navigation bar |
| `src/components/EnvUrl/` | Inline endpoint URL component that follows the switch |
| `src/theme/` | Docusaurus overrides for code blocks, the navigation bar, and MDX components |
| `src/utils/topshipEnv.ts` | Stores the selected environment and swaps sandbox URLs for live URLs |
| `src/css/custom.css` | Site theme variables and rounded card-style table styles |
| `static/img/` | Topship icons and social card images |
| `styles/` | Vale styles and vocabulary |
| `docusaurus.config.ts` | Site configuration, navigation bar, and footer |
| `sidebars.ts` | Explicit sidebar layout for each navigation tab |

# Topship API documentation: portfolio case study

> [!NOTE]
> **Portfolio case study**: this project is an independent documentation engineering and developer experience redesign of the [Topship Open Server API documentation](https://api-topship.com/shipping/docs#/). It uses [Docusaurus](https://docusaurus.io) and [Vale](https://vale.sh) to demonstrate information architecture, workflow design, interactive developer tooling, and style guide automation.

The Topship Open Server API lets developers quote domestic and international shipping rates, book standard and Shop & Ship deliveries, pay from a Topship wallet, and track packages from their own apps.

This redesign transforms the original single-page Docsify file into a structured logistics developer portal with a three-pillar navigation architecture, a four-step onboarding quickstart, task-focused workflow guides, searchable enum and lifecycle reference tables, and an interactive **Sandbox / Live** environment switcher.

---

## 1. Original documentation and measurable friction points

The original Topship Open Server documentation presents several developer experience obstacles when onboarding, constructing requests, or debugging payload validation.

### Original pages

**Original introduction, base URLs, and flat single-file sidebar navigation:**
![Original Topship introduction page](static/img/before_1.png)

**Original `Get Pickup Rates` section with raw multi-line JSON in a `GET` query string:**
![Original Topship Get Pickup Rates section](static/img/before_2.png)

**Original `Track Shipments` section with overflowing inline enum strings and JSON syntax typos:**
![Original Topship Track Shipments section](static/img/before_3.png)

### Key measurable friction points

1. **Monolithic single-file architecture and out-of-order navigation: 960+ lines in 1 file with 0 tutorials or concept pages**
   - **The friction**: the entire original documentation lived inside a single Docsify Markdown file rendered as a flat 14-item sidebar in `before_1.png`. Endpoints appeared in an arbitrary sequence: rate and management endpoints came first, prerequisite location lookup endpoints such as `/get-countries`, `/get-states`, and `/get-cities` appeared near the bottom, and the two draft booking endpoints and `/pay-from-wallet` sat at the very end.
   - **Measurable impact**: a new developer had to scroll through **13 scattered endpoints across 960+ lines** to discover that booking requires a multi-step flow across location lookup, rate quoting, draft saving, and wallet payment.
2. **Raw JSON in `GET` URLs and invalid JSON schemas: 0 runnable code samples across all 13 endpoints**
   - **The friction**: four `GET` endpoints accept nested JSON objects inside query parameters such as `shipmentDetail`, `input`, and `filter`. As shown in `before_2.png`, the original examples pasted raw multi-line JSON directly into the URL string, which fails in curl, browsers, and standard HTTP clients unless serialized and URL-encoded. Furthermore, payload schemas contained invalid JSON syntax—such as missing closing quotes in `"weight": "number,` in `before_3.png`, typos like `"pickupCharge": "nunber"`, and double-encoded JSON strings in `shopnship.itemDescription` without serialization examples.
   - **Measurable impact**: **0 out of 13 endpoints** had copy-pasteable curl or JavaScript snippets, forcing developers to debug URL encoding and stringified JSON formatting by trial and error.
3. **Unreadable inline enum dumps: 50 item categories and 27 shipment statuses concatenated on single lines**
   - **The friction**: instead of documenting enums in reference tables, the original file repeated a 680-character `||`-delimited string of 50 item categories and a 420-character string of 27 shipment statuses inside 6 separate request and response blocks, overflowing off the right edge of the code viewer in `before_3.png`. Worse, different endpoints listed inconsistent subsets of those enums, such as 4 pricing tiers on `/get-shipment/{id}` versus 5 pricing tiers on `/get-shipments`.
   - **Measurable impact**: over **45% of the lines** in the original documentation consisted of repeated inline enum strings, with zero descriptions of what any of the 27 shipment statuses or 50 item categories represent.
4. **Scattered billing and validation traps with static sandbox URLs**
   - **The friction**: critical business rules—multiplying naira amounts by 100 into kobo except for `amountDue` inside Shop & Ship `itemDescription`, calculating `valueAddedTaxCharge` as strictly 7.5% of `totalCharge`, keeping `addressLine1` through `addressLine3` under 45 characters, and restricting `/cancel-shipment` to `Draft` or `Confirmed` shipments—appeared only as isolated notes on individual endpoints. Every request sample also hardcoded `https://topship-staging.africa/api` for sandbox.
   - **Measurable impact**: high risk of failed bookings or miscalculated wallet debits when moving from sandbox testing to `https://api-topship.com/api` in production.

---

## 2. Information architecture: proposed sidebar navigation and user journey

To replace the flat single-file list with a clear progression, the redesign organizes the portal into **three top-level navigation pillars** that group onboarding, task guides and domain rules, and endpoint specifications.

### Proposed sidebar navigation

```text
Topship Developers Portal
├── Get started
│   ├── Welcome
│   │   ├── Introduction
│   │   └── Changelog
│   └── Quickstart tutorial
│       ├── 1. Request your API keys
│       ├── 2. Look up locations
│       ├── 3. Get your first shipping quote
│       └── 4. Book and pay for your first shipment
├── Guides & concepts
│   ├── Integration guides
│   │   ├── Book a Shop & Ship order
│   │   ├── Track and filter shipments
│   │   ├── Cancel a shipment
│   │   └── Go live with the Topship API
│   └── Core concepts
│       ├── Shipment lifecycle          (draft-to-wallet flow + all 27 shipment statuses)
│       ├── Pricing, kobo, and VAT      (kobo conversion, 7.5% VAT formula, pricing tiers)
│       └── Item categories and enums   (all 50 item categories grouped by domain)
└── API reference
    ├── Authentication
    ├── Rates and quotes
    │   ├── Shipment rates              (GET /api/get-shipment-rate)
    │   ├── Shop & Ship rates           (GET /api/get-shopnship-rates)
    │   └── Pickup rates                (GET /api/get-pickup-rates)
    ├── Locations
    │   ├── Countries                   (GET /api/get-countries)
    │   ├── States                      (GET /api/get-states)
    │   └── Cities                      (GET /api/get-cities)
    └── Shipments
        ├── Save a shipment             (POST /api/save-shipment)
        ├── Save a Shop & Ship order    (POST /api/save-shopnship)
        ├── Pay for a shipment          (POST /api/pay-from-wallet)
        ├── Booked shipments            (GET /api/get-shipments)
        ├── Get a shipment by ID        (GET /api/get-shipment/{id})
        ├── Track a shipment            (GET /api/track-shipment)
        └── Cancel a shipment           (POST /api/cancel-shipment)
```

### Developer user journey

The redesigned architecture guides developers through four stages from initial discovery to production launch:

```mermaid
flowchart LR
    subgraph Stage1["1. Orient (Get started)"]
        A1["Review workflows on Homepage"] --> A2["Read Introduction and conventions"]
    end

    subgraph Stage2["2. Onboard (Quickstart tutorial)"]
        B1["Request Bearer API keys"] --> B2["Look up country and city codes"]
        B2 --> B3["Quote rate, save draft, and pay"]
    end

    subgraph Stage3["3. Build (Guides & concepts)"]
        C1["Apply kobo and 7.5% VAT rules"] --> C2["Map 50 categories and 27 statuses"]
        C2 --> C3["Integrate Shop & Ship and tracking"]
    end

    subgraph Stage4["4. Launch (API reference & Go live)"]
        D1["Verify schemas in API reference"] --> D2["Toggle switch to Live URLs"]
        D2 --> D3["Complete Go Live smoke tests"]
    end

    Stage1 --> Stage2
    Stage2 --> Stage3
    Stage3 --> Stage4
```

1. **Orient in `Get started`**: a developer lands on the split-hero homepage or [Introduction](docs/get-started/introduction.md), previews a working curl request and JSON response, compares the three shipping models—Domestic and Export, Cross-Border Shop & Ship Imports, and Last-Mile Hub Pickup—and reviews core conventions such as bearer auth, kobo pricing, and 45-character address limits.
2. **Onboard in `Quickstart tutorial`**: new developers follow a linear, 4-step path—[requesting API keys](docs/get-started/request-api-keys.md), [looking up locations](docs/get-started/look-up-locations.mdx), [getting a shipping quote](docs/get-started/get-first-quote.mdx), and [booking, paying for, and tracking a first shipment](docs/get-started/book-first-shipment.mdx) in sandbox.
3. **Build with `Guides & concepts`**: while building checkout and fulfillment flows, developers reference [Pricing, kobo, and VAT](docs/concepts/pricing-and-charges.md), look up valid enum strings in [Item categories and enums](docs/concepts/item-categories.md) and [Shipment lifecycle](docs/concepts/shipment-lifecycle.md), and follow task guides to [book Shop & Ship orders](docs/guides/book-shop-and-ship.mdx), [filter bookings](docs/guides/track-and-filter-shipments.mdx), and [cancel eligible drafts](docs/guides/cancel-shipment.mdx).
4. **Look up and launch with `API reference`**: developers inspect field-by-field tables and runnable curl and JavaScript tabs across all 13 endpoints, flip the navbar switch from **Sandbox** to **Live** to update every endpoint banner and snippet to `https://api-topship.com/api` for live calls, and complete the production checklist in [Go live with the Topship API](docs/guides/go-live.md).

---

## 3. Redesigned documentation screenshots

**Redesigned landing page with split-hero terminal preview, shipping workflow cards, and Sandbox/Live switch:**
![Redesigned Topship landing page](static/img/after_1.png)

**Redesigned `Get started` section with Welcome and 4-step Quickstart tutorial sidebar:**
![Redesigned Get started page](static/img/after_2.png)

**Redesigned `Guides & concepts` section unifying integration guides and core domain concepts:**
![Redesigned Guides and concepts page](static/img/after_3.png)

**Redesigned `API reference` section with categorized endpoints and environment-aware tables:**
![Redesigned API reference page](static/img/after_4.png)

---

## Portal design and arrangement
- **Three-part navigation**: the top navigation bar groups content into **Get started** for the overview, changelog, and quickstart tutorial, **Guides & concepts** for integration guides and core concepts in one unified sidebar, and **API reference** for authentication, rates and quotes, locations, and shipments.
- **Split-hero homepage**: features a dark-navy hero with a syntax-highlighted curl request and response terminal preview, three shipping workflow cards for domestic and export, cross-border Shop & Ship imports, and last-mile collection, and quick links to core integration concepts.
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
| `src/pages/index.tsx` | Split-hero homepage, workflow track cards, and concepts banner |
| `src/components/EndpointBadge/` | HTTP method badge and environment-aware endpoint banner |
| `src/components/EnvToggle/` | Sandbox and Live switch in the navigation bar |
| `src/components/EnvUrl/` | Inline endpoint URL component that follows the switch |
| `src/theme/` | Docusaurus overrides for code blocks, the navigation bar, and MDX components |
| `src/utils/topshipEnv.ts` | Stores the selected environment and swaps sandbox URLs for live URLs |
| `src/css/custom.css` | Site theme variables and rounded card-style table styles |
| `static/img/` | Topship icons, social card images, and before/after case study screenshots |
| `styles/` | Vale styles and vocabulary |
| `docusaurus.config.ts` | Site configuration, navigation bar, and footer |
| `sidebars.ts` | Explicit sidebar layout for each navigation tab |

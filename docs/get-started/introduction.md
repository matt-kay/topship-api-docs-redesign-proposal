---
sidebar_position: 1
description: What the Topship Open Server API does, how the developer portal organizes its guides and references, and how to start integrating.
---
# Introduction
The Topship Open Server API lets you quote domestic and international shipping rates, book export and Shop & Ship import deliveries, pay from your Topship wallet, and track packages from your own app or ecommerce store.

This portal covers every endpoint, validation rule, and workflow you need to build in sandbox and launch in live production.

## Who this portal is for
This documentation is for backend and full-stack developers integrating Topship shipping into an app, storefront, or order management system. To use it, you should know how to:

- Send HTTP requests and parse JSON responses.
- Serialize and URL-encode JSON objects in query parameters.
- Store bearer tokens securely on a server.

## Portal layout
This portal organizes documentation into three top-level areas so you can move from your first sandbox call to production Reference lookups without jumping across five menus.

The following table describes each area of the portal:

| Area | What it covers | Start with |
| :--- | :--- | :--- |
| Get started | Portal overview, changelog, and a four-step quickstart tutorial from requesting keys to booking and paying for a shipment | [Request your API keys](/docs/get-started/request-api-keys) |
| Guides & concepts | End-to-end task guides for Shop & Ship, tracking, cancellation, and production launch, paired with domain concepts for the 27-state lifecycle, kobo pricing, and 50 item categories | [Book a Shop & Ship order](/docs/guides/book-shop-and-ship) and [Shipment lifecycle](/docs/concepts/shipment-lifecycle) |
| API reference | Endpoint specifications grouped into authentication, rates and quotes, locations, and shipments | [Authentication](/docs/reference/authentication) |

## Core API capabilities
The following table summarizes what you can build with the Topship Open Server API:

| Capability | Endpoints | Reference |
| :--- | :--- | :--- |
| Rates and quotes | Standard shipping quotes, Shop & Ship import quotes with USD exchange rates, and last-mile pickup quotes | [Shipment rates](/docs/reference/rates-and-quotes/shipment-rates) |
| Location lookup | Supported countries, states, and cities with postal codes | [Countries](/docs/reference/locations/countries) |
| Draft booking | Save standard shipments and Shop & Ship orders as drafts before charging your wallet | [Save a shipment](/docs/reference/shipments/save-shipment) |
| Wallet payment | Pay for draft bookings from your Topship wallet to confirm shipment and generate labels and invoices | [Pay for a shipment](/docs/reference/shipments/pay-from-wallet) |
| Tracking and management | Filter booked shipments, retrieve individual bookings, track live package locations, and cancel eligible shipments | [Track a shipment](/docs/reference/shipments/track-shipment) |

## Environments
Topship provides separate sandbox and live environments. Use the **Sandbox / Live** toggle in the top navigation bar to switch every endpoint banner and code sample on the site between environments.

The following table lists the base URL for each environment:

| Environment | Base URL | When to use it |
| :--- | :--- | :--- |
| Sandbox | `https://topship-staging.africa/api` | Development and integration testing without dispatching real couriers |
| Live | `https://api-topship.com/api` | Production shipments and live wallet payments |

## Integration conventions
Keep these rules in mind as you build:

- **Bearer authentication**: send `Authorization: Bearer YOUR_API_KEY` on every request. See [Authentication](/docs/reference/authentication).
- **Amounts in kobo**: send all charges in kobo by multiplying the naira amount by 100, and set `valueAddedTaxCharge` to 7.5% of `totalCharge`. The only exception is `amountDue` inside the stringified `itemDescription` array on Shop & Ship orders. See [Pricing, kobo, and VAT](/docs/concepts/pricing-and-charges).
- **45-character address lines**: keep `addressLine1`, `addressLine2`, and `addressLine3` to 45 characters or fewer each.
- **Exact field names**: match the API's exact field names, such as plural `senderDetails` in `/get-shipment-rate` and singular `senderDetail` in `/save-shipment`.

## Contact support
To request sandbox and live API keys or get technical help with your integration, email `tech@topship.africa` to reach the Topship engineering team.

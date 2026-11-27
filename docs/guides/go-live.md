---
sidebar_position: 4
description: Move your Topship integration from sandbox to live, including live keys, wallet funding, and environment configuration.
---
# Go live with the Topship API
This guide shows you how to move your Topship integration from sandbox at `https://topship-staging.africa/api` to live at `https://api-topship.com/api` so you can book and pay for real shipments.

:::warning

Every call to `/api/pay-from-wallet` in the live environment debits real money from your Topship wallet and dispatches real couriers. Finish all testing in sandbox before you switch.

:::

## Before you begin
Verify that your integration handles the following rules in sandbox:

- **Charges in kobo**: multiplies naira amounts by 100, passes the exact `cost` from `/api/get-shipment-rate` as `shipmentCharge`, and sets `valueAddedTaxCharge` to 7.5% of `totalCharge`. See [Pricing, kobo, and VAT](/docs/concepts/pricing-and-charges).
- **Address length limit**: validates or truncates `addressLine1`, `addressLine2`, and `addressLine3` to 45 characters or fewer each before calling `/api/save-shipment`.
- **Valid item categories**: restricts item categories to Topship's enum list. See [Item categories and enums](/docs/concepts/item-categories).
- **Duplicate payment protection**: checks `isPaid` before calling `/api/pay-from-wallet` so you don't pay for an already-paid shipment.
- **Cancellation rules**: only allows customer self-cancellation when `shipmentStatus` is `Draft` or `Confirmed`. See [Cancel a shipment](/docs/guides/cancel-shipment).

## 1. Confirm your live API key
If you requested both sandbox and live keys when you sent an email to `tech@topship.africa` during setup, locate your live bearer token. If you only requested a sandbox key, send an email to `tech@topship.africa` with your full name, work email address, company phone number, and company name to request your production key.

## 2. Fund your live Topship wallet
`/api/pay-from-wallet` debits your Topship wallet balance. Top up your live wallet with enough funds to cover your shipments, including pickup charges, insurance, and the 7.5% VAT charge.

## 3. Switch your base URL and API key
Update your app configuration to use the live base URL and your live bearer token.

The following table compares the sandbox and live settings:

| Setting | Sandbox | Live |
| :--- | :--- | :--- |
| Base URL | `https://topship-staging.africa/api` | `https://api-topship.com/api` |
| `Authorization` header | `Bearer YOUR_SANDBOX_API_KEY` | `Bearer YOUR_LIVE_API_KEY` |

Keep the base URL and API key in environment variables so you can switch environments without changing code:

```js noenv
// Set TOPSHIP_ENV=live in your production environment
const isLive = process.env.TOPSHIP_ENV === "live";

export const topshipConfig = {
  baseUrl: isLive
    ? "https://api-topship.com/api"
    : "https://topship-staging.africa/api",
  apiKey: process.env.TOPSHIP_API_KEY,
};
```

:::tip

To preview live URLs in all code samples and endpoint tables across this site, select **Live** in the navigation bar.

:::

## 4. Verify your live setup
Run a non-billable smoke test against the live API before enabling live checkout for customers:

1. Call [`GET /api/get-countries`](/docs/reference/locations/countries) with your live base URL and live API key to confirm authentication works.
2. Call [`GET /api/get-shipment-rate`](/docs/reference/rates-and-quotes/shipment-rates) for one of your common shipping routes and confirm you receive live rate quotes.
3. Call [`GET /api/get-shipments`](/docs/reference/shipments/get-shipments) with `{"take":5,"page":1}` to confirm you can read your live account's shipment list.

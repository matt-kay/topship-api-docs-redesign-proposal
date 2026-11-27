---
sidebar_position: 2
description: How Topship represents monetary amounts in kobo, calculates the 7.5% VAT charge, and handles Shop & Ship charges.
---
# Pricing, kobo, and VAT
This page explains how the Topship API formats monetary values, which fields must come directly from quote endpoints, and how to calculate the required 7.5% value-added tax (VAT).

## Amounts are in kobo
All charges sent to and returned from Topship booking endpoints are in **kobo**, the smallest subunit of the Nigerian naira, where ₦1 equals 100 kobo. To convert a naira amount to kobo, multiply it by 100:

```text noenv
amount_in_kobo = amount_in_naira * 100
```

For example, ₦45,000.00 is `4500000` kobo.

:::warning

Only one field in the API is an exception to the kobo rule: the `amountDue` field inside the stringified `itemDescription` array when you [save a Shop & Ship order](/docs/reference/shipments/save-shop-and-ship). Every other charge field—including `shipmentCharge`, `pickupCharge`, `insuranceCharge`, `valueAddedTaxCharge`, and `initialCharge`—uses kobo.

:::

## Where each charge comes from
When you call [Save a shipment](/docs/reference/shipments/save-shipment), don't invent or estimate the base shipping cost. Topship validates the charges you send against its rate endpoints.

The following table describes each charge field on a standard shipment and where to get its value:

| Field | Unit | Where to get the value |
| :--- | :--- | :--- |
| `shipmentCharge` | Kobo | Must equal the `cost` field from the quote you selected in [Shipment rates](/docs/reference/rates-and-quotes/shipment-rates) |
| `pickupCharge` | Kobo | Use `0` when `itemCollectionMode` is `DropOff`. When `itemCollectionMode` is `PickUp`, use the `pickupCharge` from [Pickup rates](/docs/reference/rates-and-quotes/pickup-rates) |
| `insuranceCharge` | Kobo | Insurance fee for the selected `insuranceType` of `None`, `Premium`, or `Extended`. Use `0` when `insuranceType` is `None` |
| `discount` | Kobo | Discount applied to the shipment, in kobo. Use `0` if no discount applies |
| `valueAddedTaxCharge` | Kobo | Always 7.5% of `totalCharge` |

## How to calculate VAT
Topship charges 7.5% value-added tax on shipments. Both the [Booked shipments](/docs/reference/shipments/get-shipments) and [Save a shipment](/docs/reference/shipments/save-shipment) endpoints state that `valueAddedTaxCharge` is always 7.5% of the shipment's `totalCharge`:

```text noenv
valueAddedTaxCharge = 0.075 * totalCharge
```

In JavaScript, round to the nearest integer so you always send a whole number of kobo:

```js noenv
const shipmentCharge = 4500000; // From /get-shipment-rate
const pickupCharge = 150000;    // From /get-pickup-rates (or 0 for DropOff)
const insuranceCharge = 0;
const discount = 0;

const subtotal = shipmentCharge + pickupCharge + insuranceCharge - discount;
const valueAddedTaxCharge = Math.round(subtotal * 0.075);
```

## Pricing for Shop & Ship
Shop & Ship orders have two charge stages because Topship confirms the final weight when the package arrives at its overseas hub:

- **Initial charge, `initialCharge`**: must equal the `cost` returned by [Shop & Ship rates](/docs/reference/rates-and-quotes/shop-and-ship-rates) for the estimated item weights. The rate response also includes `foreignExchangeCost`, `foreignExchangeRate`, and `foreignExchangeCurrency` in USD for transparency.
- **Final charge, `finalCharge`**: calculated after Topship measures the `actualWeight` of the package at the warehouse. The response tracks payment of each stage with `isInitialChargePaid` and `isFinalChargePaid`.

## Pricing tiers
Each quote returned by Topship belongs to a `pricingTier` that reflects the speed and carrier class.

The following table compares the `pricingTier` values used by standard shipments and Shop & Ship orders:

| Pricing tier | Standard shipments via `/save-shipment` | Shop & Ship via `/save-shopnship` |
| :--- | :--- | :--- |
| `Budget` | Supported | Supported |
| `Express` | Supported | Supported |
| `Premium` | Supported | Supported |
| `FedEx` | Supported | Not used |
| `LastMileBudget` | Supported | Not used |
| `Standard` | Returned on some shipment records | Supported |
| `Regular` | Not used | Supported |

---
sidebar_position: 1
description: How a Topship shipment moves from a draft booking to delivery or cancellation, and what each status means.
---
# Shipment lifecycle
This page explains how a shipment moves from a draft booking to delivery, what each of the 27 `shipmentStatus` values means, and when you can still cancel a shipment through the API.

## Draft-first booking flow
Topship separates creating a shipment from paying for it:

1. **Get a quote**: call [Shipment rates](/docs/reference/rates-and-quotes/shipment-rates) or [Shop & Ship rates](/docs/reference/rates-and-quotes/shop-and-ship-rates) to get the shipping cost and pricing tier. If the courier picks up the item from the sender, also call [Pickup rates](/docs/reference/rates-and-quotes/pickup-rates).
2. **Save as draft**: call [Save a shipment](/docs/reference/shipments/save-shipment) or [Save a Shop & Ship order](/docs/reference/shipments/save-shop-and-ship). Topship stores the booking with `shipmentStatus` set to `Draft` and `isPaid` set to `false`, and assigns an `id` and `trackingId`.
3. **Pay from wallet**: call [Pay for a shipment](/docs/reference/shipments/pay-from-wallet) with the draft's `id`. Topship debits your wallet, marks `isPaid` as `true`, generates the shipping `label`, `invoice`, and `trackingUrl`, and moves the shipment into confirmation and fulfillment.
4. **Track progress**: call [Track a shipment](/docs/reference/shipments/track-shipment) with the `trackingId` or [Get a shipment by ID](/docs/reference/shipments/get-shipment-by-id) with the `id` to follow the shipment to delivery.

## Collection modes
When you save a shipment, you choose how Topship receives the package in `itemCollectionMode`:

- `DropOff`: the sender brings the package to a Topship drop-off hub. `pickupCharge` is `0`.
- `PickUp`: a last-mile partner—`Fez`, `Standard`, `Dellyman`, `Sendstack`, or `Messenger`—picks up the package from the sender's address and takes it to the nearest Topship hub. You must pass `pickupCharge`, `pickupId`, `deliveryLocation`, and `pickupPartner` from `/api/get-pickup-rates`.

## Shipment routes
The `shipmentRoute` field classifies where the package travels:

- `Domestic`: sender and receiver are in the same country.
- `Export`: package ships from Nigeria to another country.
- `Import`: package ships from another country into Nigeria.

## Shipment statuses
The following table describes every `shipmentStatus` value returned on shipment objects:

| Status | Stage | What it means |
| :--- | :--- | :--- |
| `Draft` | Booking | Saved in the database, but not paid for yet |
| `PaymentPending` | Booking | Payment started and is awaiting confirmation |
| `PendingConfirmation` | Booking | Paid and awaiting review or confirmation by Topship |
| `Confirmed` | Booking | Paid and confirmed, ready for pickup or drop-off |
| `ClarificationNeeded` | Booking | Topship needs additional information or documents before processing |
| `AwaitingDropOff` | Collection | Waiting for the sender to bring the package to a Topship hub |
| `AwaitingPickUp` | Collection | Scheduled for pickup from the sender's address |
| `RiderAssigned` | Collection | Topship assigned a dispatch rider to pick up the package |
| `PickupDispatched` | Collection | The rider is on the way to the sender's address |
| `PickupInProgress` | Collection | The rider is collecting the package from the sender |
| `SuccessfullyPicked` | Collection | The rider collected the package from the sender |
| `PickupFailed` | Collection | The rider couldn't collect the package |
| `PickupRescheduledByCourier` | Collection | The courier partner rescheduled the pickup |
| `PickupCancelled` | Collection | The pickup didn't proceed due to cancellation |
| `PickupCancelledByCourier` | Collection | The courier partner canceled the pickup |
| `PickupCancelledByMerchant` | Collection | You or the sender canceled the pickup |
| `PickupCancelledInternally` | Collection | Topship canceled the pickup internally |
| `ReceivedAtHub` | Transit | The package arrived at a Topship processing hub |
| `ShipmentProcessing` | Transit | Topship is weighing, labeling, or preparing the shipment for dispatch |
| `InTransit` | Transit | The shipment is in transit between hubs or countries |
| `ArrivedNigeria` | Transit | An import shipment has arrived in Nigeria for customs clearance and local delivery |
| `AssignedForDelivery` | Delivery | Assigned to a last-mile courier for final delivery to the receiver |
| `DeliveryInProgress` | Delivery | Out for final delivery to the receiver |
| `Delivered` | Delivery | Delivered to the receiver. This is a final status |
| `DeliveryFailed` | Delivery | Delivery attempt to the receiver failed |
| `CancellationPending` | Cancellation | Topship is processing a cancellation request |
| `Cancelled` | Cancellation | Topship canceled the shipment. This is a final status |

## When you can cancel a shipment
You can cancel a shipment through the [Cancel a shipment](/docs/reference/shipments/cancel-shipment) endpoint only when its `shipmentStatus` is `Draft` or `Confirmed`.

Once a shipment transitions past `Confirmed`—for example, to `AwaitingPickUp`, `RiderAssigned`, `ReceivedAtHub`, or `InTransit`—the API rejects cancellation requests. To cancel a shipment that's already in processing, contact Topship customer service. See [Cancel a shipment](/docs/guides/cancel-shipment).

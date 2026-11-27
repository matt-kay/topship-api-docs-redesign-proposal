---
sidebar_position: 1
description: Base URLs, bearer token headers, and payload format for the Topship API.
---
# Authentication
Every Topship API request requires an API key passed as a bearer token in the `Authorization` header. This page lists the base URLs for each environment, the required request headers, and how to format query parameters and JSON request bodies.

To get your sandbox and live API keys, see [Request your API keys](/docs/get-started/request-api-keys).

## Base URLs
The following table lists the base URL for each environment:

| Environment | Base URL | Purpose |
| :--- | :--- | :--- |
| Sandbox | `https://topship-staging.africa/api` | Development and integration testing |
| Live | `https://api-topship.com/api` | Production shipments and wallet payments |

Append every endpoint path to the base URL, such as `https://topship-staging.africa/api/get-shipment-rate` in sandbox.

## Bearer token header
Include your API key in the `Authorization` header of every request:

```text noenv
Authorization: Bearer YOUR_API_KEY
```

:::warning

Keep your API key on your backend server. Don't expose it in client-side browser code, mobile apps, or public repositories. Anyone with your live API key can book shipments and debit your Topship wallet.

:::

## Request headers by method
The following table lists the headers to send with each HTTP method:

| Method | Headers |
| :--- | :--- |
| `GET` | `Authorization: Bearer YOUR_API_KEY` |
| `POST` | `Authorization: Bearer YOUR_API_KEY` and `Content-Type: application/json` |

## Payload and query parameter format
All `POST` request bodies and all responses use JSON.

Several `GET` endpoints accept a JSON object inside a query parameter:

- [`GET /api/get-shipment-rate`](/docs/reference/rates-and-quotes/shipment-rates) takes a JSON object in `shipmentDetail`.
- [`GET /api/get-shopnship-rates`](/docs/reference/rates-and-quotes/shop-and-ship-rates) and [`GET /api/get-pickup-rates`](/docs/reference/rates-and-quotes/pickup-rates) take a JSON object in `input`.
- [`GET /api/get-shipments`](/docs/reference/shipments/get-shipments) takes a JSON object in `filter`.

When calling these `GET` endpoints, serialize the JSON object with `JSON.stringify()` and URL-encode it in the query string, for example with `URLSearchParams` in JavaScript or `--get --data-urlencode` in curl.

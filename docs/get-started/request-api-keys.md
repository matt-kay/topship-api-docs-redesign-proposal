---
sidebar_position: 1
description: Request your sandbox and live API keys from Topship technical support.
---
# Request your API keys
Every Topship API request requires an API key sent as a bearer token in the `Authorization` header. Follow this page to request your sandbox and live API keys.

## 1. Contact Topship technical support
To get your API keys for both sandbox and live environments, send an email to `tech@topship.africa` with the following details:

- Full name
- Work email address
- Company phone number
- Company name

You can use the following email template:

```text noenv
To: tech@topship.africa
Subject: API key request for [Company Name]

Hello Topship team,

Please issue sandbox and live API keys for our integration:

- Full name: Adaobi Okafor
- Work email address: adaobi@example.com
- Company phone number: +2348012345678
- Company name: Example Commerce Ltd

Thank you.
```

## 2. Store your API keys securely
When Topship replies with your keys, store them in environment variables or a secret manager on your server. Don't put your API keys in frontend browser code, mobile apps, or version control.

```bash noenv
export TOPSHIP_API_KEY="YOUR_SANDBOX_API_KEY"
```

## How to send your API key
Pass your API key in the `Authorization` header with the `Bearer` prefix on every request:

```text noenv
Authorization: Bearer YOUR_API_KEY
```

For full details on base URLs and headers, see [Authentication](/docs/reference/authentication).

## Next step
Now that you have your API key, [look up locations](/docs/get-started/look-up-locations) to verify your key and find the country and city names you need for quotes and bookings.

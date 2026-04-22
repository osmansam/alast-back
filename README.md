# alast-back

Core-only NestJS API that mirrors the base auth and webhook mechanism.

## Included

- Local login (`/auth/login`) with username + password
- JWT bearer auth for protected endpoints
- Global JWT guard with `@Public()` route bypass
- Webhook endpoint open to public (`/webhooks/orders`)

## Excluded

- Shopify and all other business modules

## Run

1. `cp .env.example .env`
2. `npm install`
3. `npm run start:dev`

## OpenAI card generation

Set `OPENAI_API_KEY` in your environment to enable AI-generated card sets.
`OPENAI_MODEL` is optional and defaults to `gpt-4.1-mini`.

The new generator endpoint is `POST /card-sets/:id/generate` with a body like:

```json
{
	"topic": "Photosynthesis",
	"counts": {
		"Claim": 2,
		"Evidence": 3
	}
}
```

## Test credentials

- username: `admin`
- password: `admin123`
# alast-back

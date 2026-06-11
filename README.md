# Retail AI Inventory MVP

Small retail shops can upload images of missing or low-stock products, review fake AI matching suggestions, and build a shortage list without connecting to a real AI service yet.

## Current Setup

- Next.js App Router with TypeScript
- Supabase Postgres is the planned database
- Mock products are used for early development
- `fakeAiMatchingService` is used instead of Google Vision API
- Google Vision integration is intentionally left for a later phase

## Local Development

```bash
npm install
npm run dev
```

Then open `http://localhost:3000`.

## First Pages

- `/products`: product database placeholder
- `/upload`: image upload placeholder
- `/review`: AI candidate review placeholder
- `/shortages`: shortage list placeholder

## Development Principle

Build this MVP in small steps. First prove the workflow with mock data, then add real Supabase data, and only later replace fake AI matching with Google Vision.

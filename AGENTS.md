# AGENTS.md

This project is a small retail shop MVP for image-upload-based shortage inventory management.

## Working Rules

- Explain work in simple language because the project owner is not a developer.
- Keep each task small and easy to review.
- Do not connect the real Google Vision API yet.
- Use mock products and `fakeAiMatchingService` for the current phase.
- Keep AI matching behind the `aiMatchingService` interface so it can be replaced later.
- Design the database for Supabase Postgres.
- Avoid building large advanced features before the basic workflow is proven.

## Current Priority

1. Project setup
2. Basic page routes
3. Supabase schema draft
4. Mock products
5. Fake AI matching service
6. Later: upload flow, review flow, shortage merging, and restock handling

# Frontend Data Integration Guidelines

**Status:** Required boundary for mock-first development  
**Backend API prefix:** `/api/wms/v1`

## Data flow

Feature screens consume repository contracts. Mock repositories and verified API adapters implement those contracts. Components must not import fixture arrays or call Axios directly.

```text
Feature page / hook
       |
       v
Feature use case or repository contract
       |
       +--------------------+
       |                    |
       v                    v
Mock repository       API repository
       |                    |
Synthetic fixtures     HTTP client + DTO mapping
```

## Mock data

- Keep fixtures under `src/data/mock/` or feature-local test fixtures when they are only test data.
- Use obviously synthetic names, identifiers, and quantities.
- Label preview/demo data in the UI.
- Include populated, empty, loading, error, validation, and operational exception scenarios.
- Mock behavior must never imply real authentication, tenant isolation, or backend authorization.
- Do not seed mock assumptions into production API adapters.

## Repository contracts

- Define the minimum operations and typed data shapes a feature needs.
- Keep transport DTOs separate from view models when their shapes differ.
- Make pagination, sorting, filtering, and error semantics explicit per endpoint.
- Avoid a universal response envelope assumption.
- Keep quantity handling decimal-safe.
- Preserve identifiers and timestamps without lossy conversions.

## API adapter readiness checklist

Before implementing a live adapter, verify:
- HTTP method and exact path from the backend source/API reference;
- request and response DTO shape;
- required permission and tenant context behavior;
- pagination, sorting, and filtering contract;
- validation and error codes;
- idempotency and concurrency/version behavior;
- date/time semantics, especially backend LocalDateTime;
- expected behavior for partial success and retries.

## Security and tenancy

- Backend authorization and tenant isolation are authoritative.
- Never trust a client-supplied tenant ID as proof of access.
- Frontend route guards and hidden actions are UX only.
- Tenant Owner does not automatically receive inventory-posting permission.
- Do not fake MFA, platform administrator, support grant, invitation, or tenant lifecycle workflows.

## Demo authentication

Demo accounts and demo login are a later delivery item, after the main frontend workflows are implemented. Until then, preview mode must be explicit and must not be confused with a real authenticated backend session. Demo identities must use synthetic data and must not be granted real backend credentials or production access.

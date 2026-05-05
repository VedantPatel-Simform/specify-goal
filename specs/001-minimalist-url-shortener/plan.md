# Implementation Plan: Minimalist URL Shortener

**Branch**: `001-minimalist-url-shortener` | **Date**: 2026-05-05 | **Spec**: [spec.md](specs/001-minimalist-url-shortener/spec.md)

## Summary

Create a small, single-node HTTP service that accepts a long URL and returns a short token which redirects to the original URL. Data is stored in-memory (ephemeral). The implementation will prioritize correctness, input validation, test coverage, and clear docs (quickstart + API contract).

## Technical Context

- Language/Version: **TypeScript / Node.js** (preferred per constitution: explicit types). NEEDS_CLARIFICATION only if you prefer another language.
- Primary Dependencies: `express` (or `fastify`) for HTTP, `zod` for input validation, `ts-node`/`tsc` for dev/testing. Testing: `vitest` or `jest`.
- Storage: In-memory Map keyed by `token` → `{ url, createdAt, accessCount, expiresAt? }`.
- API surface:
  - `POST /shorten` — body `{ url: string, alias?: string }` → returns `{ shortUrl }` (201) or validation error (400).
  - `GET /:token` — redirect to original URL (302) or 404 if unknown.
- Token generation: base62 random strings (default length 6). On collision, retry up to 5 times then increase length / fail (configurable).
- Concurrency: single-node JS event loop—Map operations are atomic enough for this scope; add a small in-process lock if needed for collision-critical sections.
- Observability: structured JSON logging for create/resolve events; minimal metrics (create_count, resolve_count, error_count).
- Security: validate URL scheme (`http`, `https`), max length (e.g., 2000 chars), sanitize inputs. Rate limiting optional (out of scope for MVP).

## Constitution Check

GATE: The project's constitution mandates TypeScript, explicit types, test-first development, and structured logging. The above technical context chooses TypeScript and includes tests and logging to comply. No constitution violations identified.

## Project Structure (selected)

```
backend/
├── src/
│   ├── server.ts         # Express/Fastify app + routes
│   ├── services/
│   │   └── shortener.ts  # token gen, store, business logic
│   ├── validators/
│   │   └── shorten.ts    # request validators (zod)
│   └── types/
├── tests/
│   ├── unit/
│   └── integration/
├── package.json
└── README.md
```

**Rationale**: keep the code minimal and focused in `backend/`; tests colocated under `tests/`.

## Complexity Tracking

No constitution violations requiring justification. Keep implementation simple and synchronous where possible.

---

# Phase 0 — Outline & Research (deliverable: `research.md`)

Tasks:

- R0.1: Decide custom alias policy (QUESTION: FR-006). Options: Disallow (simplest), Allow first-come-wins, Allow with suggestion/fallback. (Priority: P0)
- R0.2: Confirm `token` alphabet and default length (6 chars base62 recommended). (Priority: P1)
- R0.3: Confirm HTTP library (`express` vs `fastify`) and test runner (`vitest` vs `jest`). (Priority: P2)

Deliverable: `specs/001-minimalist-url-shortener/research.md` with decisions and rationale.

Acceptance: research.md resolves all NEEDS_CLARIFICATION items in `spec.md`.

# Phase 1 — Design & Contracts (deliverables: `data-model.md`, `contracts/`, `quickstart.md`)

Tasks:

- D1.1: Produce `data-model.md`: describe `ShortLink` fields and invariants (token uniqueness, max URL length).
- D1.2: Produce API contract (`contracts/shortener.post.json` and `contracts/redirect.get.json`) with example requests/responses.
- D1.3: Create `quickstart.md` with run steps: `npm install`, `npm run dev`, sample curl commands.
- D1.4: Update `.github/copilot-instructions.md` SPECKIT marker to reference this plan file (agent context update).

Acceptance: contracts are machine-checkable and tests will verify API shapes.

# Phase 2 — Implementation & Tests (deliverables: code, tests, README)

Tasks (implementation order):

- I2.1: Scaffold project (`package.json`, TypeScript config, linting). (P0)
- I2.2: Implement `services/shortener.ts` (in-memory Map, token gen, collision retry). (P0)
- I2.3: Implement validators and route handlers (`POST /shorten`, `GET /:token`). (P0)
- I2.4: Add unit tests for token generation, collision handling, and validators. (P0)
- I2.5: Add integration tests for the HTTP routes (shorten + redirect + error cases). (P0)
- I2.6: Add structured logging and minimal metrics counters. (P1)
- I2.7: Write README and quickstart and finalize `quickstart.md`. (P1)

CI: Ensure tests, type-check, and lint run in CI pipeline.

# Deliverables & Files to Create

- `specs/001-minimalist-url-shortener/plan.md` (this file)
- `specs/001-minimalist-url-shortener/research.md`
- `specs/001-minimalist-url-shortener/data-model.md`
- `specs/001-minimalist-url-shortener/contracts/` (JSON examples)
- `backend/` implementation files + `tests/`
- `README.md`, `quickstart.md`

# Risks & Mitigations

- Risk: Token collisions under high request rate. Mitigation: retry loop + increase token length on repeated collisions.
- Risk: Data loss on restart. Mitigation: document clearly in README and spec; optionally consider persistence as a future enhancement.
- Risk: Accepting unsafe redirect targets. Mitigation: validate scheme and possibly restrict to http/https only.

# Estimates (rough)

- Research & design (Phases 0–1): 2–4 hours
- Implementation & tests (Phase 2): 4–12 hours (depending on test coverage and CI setup)

# Next Steps

1. Resolve R0.1 (custom alias policy) — blocks Phase 1.
2. Run `/speckit.plan` workflow to write `research.md` and proceed with Phase 0 tasks.
3. After research, generate `data-model.md` and `contracts/` and then implement code per Phase 2.

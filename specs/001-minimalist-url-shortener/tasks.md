# Tasks: Minimalist URL Shortener

**Feature**: Minimalist URL Shortener
**Branch**: 001-minimalist-url-shortener
**Spec**: specs/001-minimalist-url-shortener/spec.md

## Phase 1 — Setup (Project initialization)

- [ ] T001 Initialize Node+TypeScript project: create `backend/package.json` and `backend/tsconfig.json`
- [ ] T002 Add runtime and dev dependencies in `backend/package.json` (express or fastify, zod, typescript, vitest, ts-node, @types/node)
- [ ] T003 Create project skeleton directories and files: `backend/src/server.ts`, `backend/src/services/`, `backend/src/validators/`, `backend/src/types/`
- [ ] T004 Create initial docs: `specs/001-minimalist-url-shortener/quickstart.md` and top-level `README.md`
- [ ] T005 Add lint/format configs: `backend/.eslintrc.json` and `backend/.prettierrc`

## Phase 2 — Foundational (blocking prerequisites)

- [ ] T006 [P] Create `specs/001-minimalist-url-shortener/research.md` to resolve FR-006 (custom alias policy), token alphabet and token length
- [ ] T007 [P] Create `specs/001-minimalist-url-shortener/data-model.md` describing `ShortLink` and invariants
- [ ] T008 [P] Create API contracts: `specs/001-minimalist-url-shortener/contracts/shortener.post.json` and `specs/001-minimalist-url-shortener/contracts/redirect.get.json`
- [ ] T009 Create TypeScript types for short links: `backend/src/types/shortlink.ts`
- [ ] T010 Implement token generator utility: `backend/src/services/token.ts` (base62, length config, collision retry)

## Phase 3 — User Stories (priority-ordered)

### User Story 1 - Shorten a URL (Priority: P1)

Goal: Accept a valid URL and return a short link that resolves to the original URL.
Independent test: `POST /shorten` returns short link; short link resolves to original URL via `GET /:token`.

- [ ] T011 [US1] Implement in-memory store and creation service: `backend/src/services/shortener.ts` (createShortLink(url, alias?))
- [ ] T012 [US1] Implement `POST /shorten` route handler: `backend/src/server.ts`
- [ ] T013 [US1] Implement request validator for shorten: `backend/src/validators/shorten.ts` (validate URL, optional alias)
- [ ] T014 [P] [US1] Add unit tests for token generation and shortener service: `tests/unit/shortener.spec.ts`
- [ ] T015 [US1] Add integration test for `POST /shorten` and resolution: `tests/integration/shorten.spec.ts`

### User Story 2 - Use a short link to navigate (Priority: P2)

Goal: Redirect visitors from short link to original URL.
Independent test: Visiting `GET /:token` yields HTTP redirect to original URL or 404 if unknown.

- [ ] T016 [US2] Implement `GET /:token` route handler for redirects: `backend/src/server.ts`
- [ ] T017 [US2] Increment access counter on resolve in `backend/src/services/shortener.ts`
- [ ] T018 [P] [US2] Add integration tests for redirect behavior and 404: `tests/integration/redirect.spec.ts`
- [ ] T019 [US2] Add 404 handler and clear error responses: `backend/src/server.ts` and tests `tests/integration/notfound.spec.ts`

### User Story 3 - Handle invalid inputs and lifecycle (Priority: P3)

Goal: Validate inputs; surface clear errors; document ephemeral lifecycle.
Independent test: Invalid URLs produce 400; after restart previously created links are not resolvable.

- [ ] T020 [US3] Enforce URL validation rules (scheme, max length) in `backend/src/validators/shorten.ts`
- [ ] T021 [US3] Add unit tests for invalid inputs and validation: `tests/unit/validators.spec.ts`
- [ ] T022 [US3] Document ephemeral behavior and restart implications in `README.md` and `specs/001-minimalist-url-shortener/quickstart.md`

## Final Phase — Polish & Cross-cutting Concerns

- [ ] T023 Add structured logging utility: `backend/src/logger.ts` and integrate in handlers/services
- [ ] T024 Add minimal metrics counters and optional `/metrics` endpoint: `backend/src/metrics.ts`
- [ ] T025 Add CI workflow for tests, types and lint: `.github/workflows/ci.yml`
- [ ] T026 Add lint fixes and formatting across created files: repo-wide
- [ ] T027 Create PR from `001-minimalist-url-shortener` with all changes and request review

## Dependencies

- Core dependency order: Phase 1 → Phase 2 → Phase 3 (US1 → US2 → US3).
- `T011` must complete before `T012` and `T015`.
- `T010` (token util) should be available before `T011`.

## Parallel Execution Examples

- While `T011` (service) is implemented, a different engineer can work `T013` (validator) and `T014` (unit tests scaffolding) in parallel — mark tasks with [P] where safe.
- `T006`, `T007`, and `T008` (research, data-model, contracts) are parallelizable documentation tasks.

## Implementation Strategy

- MVP: Implement User Story 1 end-to-end (T010–T015) so the service can issue and resolve short links.
- Next: Implement redirects and counting (T016–T019), then validation, docs, and polish (T020–T027).

## Format Validation

All tasks follow the required checklist format: each item has `- [ ] T###`, story labels for story tasks, and explicit file paths.

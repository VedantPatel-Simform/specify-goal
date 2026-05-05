# Research: Minimalist URL Shortener — Decisions

## R0.1: Custom alias policy (FR-006)

Decision: Support custom aliases in v1 using "first-come-wins" semantics.

- Alias rules: must match `^[A-Za-z0-9_-]{3,64}$` (3–64 chars; letters, digits, underscore, hyphen).
- Aliases are case-sensitive ("Foo" != "foo").
- On conflict (alias already exists) the API responds `409 Conflict` with a clear error message.

Rationale: This keeps the behavior useful to users who want a readable alias while remaining simple to implement in an in-memory store.

Acceptance scenarios added to the spec and tests should assert alias creation and conflict handling.

## R0.2: Token alphabet and length

Decision: Use Base62 alphabet (`0-9a-zA-Z`), default length 6. On repeated collisions a fallback token of length 8 will be generated.

Rationale: 62^6 provides ~56.8 billion possibilities which is sufficient for a single-node, low-traffic service. Fallback reduces chance of edge-case collisions.

## R0.3: HTTP library and test runner

Decision: Use `express` for the HTTP server and `vitest` for tests. This aligns with the repository constitution that favors Express and TypeScript.

Rationale: Express is lightweight, ubiquitous, and matches the `Express Backend Constitution`. `vitest` provides fast TypeScript-friendly test runner.

## Open items (future)

- Consider case-insensitive alias policy if UX requires (not in v1).
- Consider persistence strategy for durable aliases in a later phase.

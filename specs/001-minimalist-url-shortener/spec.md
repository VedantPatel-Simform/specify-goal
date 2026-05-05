# Feature Specification: Minimalist URL Shortener

**Feature Branch**: `001-minimalist-url-shortener`  
**Created**: 2026-05-05  
**Status**: Draft  
**Input**: User description: "make a spec for minimalist url shortner that stores data in memory"

## User Scenarios & Testing _(mandatory)_

### User Story 1 - Shorten a URL (Priority: P1)

A user wants to convert a long URL into a short, shareable link quickly and reliably.

**Why this priority**: Core user value — creates the fundamental product capability.

**Independent Test**: Submit a valid URL to the service and verify the returned short link resolves to the original URL.

**Acceptance Scenarios**:

1. **Given** a valid URL, **When** a user requests a short link, **Then** the system returns a short link and the short link resolves to the original URL.
2. **Given** the same original URL submitted multiple times, **When** the user shortens it again, **Then** the system creates a (new) short link for each request.

---

### User Story 2 - Use a short link to navigate (Priority: P2)

A recipient of a short link should be redirected to the original URL when visiting the short link.

**Why this priority**: Delivers the visible end-to-end value of the feature.

**Independent Test**: Open a short link in a browser or HTTP client and verify it redirects to the original URL.

**Acceptance Scenarios**:

1. **Given** a valid stored short link, **When** a user visits the short link, **Then** the system redirects (HTTP 3xx) to the original URL.
2. **Given** a non-existent or expired short link, **When** a user visits it, **Then** the system returns a clear "not found" response.

---

### User Story 3 - Handle invalid inputs and lifecycle (Priority: P3)

Users must not be able to create short links for obviously invalid inputs and should get clear errors.

**Why this priority**: Prevents garbage data and supports predictable behaviour.

**Independent Test**: Submit invalid inputs and verify the system returns validation errors.

**Acceptance Scenarios**:

1. **Given** an invalid URL input, **When** a user attempts to shorten it, **Then** the system returns a validation error and does not create a short link.

---

### Edge Cases

- Very long URLs (e.g., > 2000 characters) — system should reject or handle deterministically.
- URLs with unusual schemes (ftp, data) — treat as invalid unless explicitly supported.
- High-frequency collisions when generating tokens — system must ensure uniqueness.
- Service restart — in-memory data will be lost; previously issued short links will no longer resolve.

## Requirements _(mandatory)_

### Functional Requirements

- **FR-001**: The system MUST accept a valid original URL and create a short link that uniquely identifies it at creation time.
  - _Acceptance_: Given a well-formed URL, when requested, then a short link is returned and resolves to the original URL.

- **FR-002**: The system MUST resolve a stored short link to the original URL and respond with a redirect.
  - _Acceptance_: Given an existing short link, when visited, then the user is redirected to the original URL.

- **FR-003**: The system MUST validate inputs and reject malformed URLs with a descriptive error.
  - _Acceptance_: Given an invalid URL, when shortening is attempted, then the system returns a validation error and does not create a short link.

- **FR-004**: The system MUST ensure short-token uniqueness within the in-memory store at the time of creation.
  - _Acceptance_: If a generated token collides with an existing token, the system retries (or regenerates) until a unique token is created.

- **FR-005**: The system MUST document and expose the expected data lifecycle: in-memory storage is intentionally ephemeral and data can be lost on service restart.
  - _Acceptance_: After a full service restart, previously created short links no longer resolve.

- **FR-006**: The system MAY allow users to specify a custom alias for a short link. For v1 the system **supports** custom aliases using "first-come-wins" semantics.
  - Alias rules: must match `^[A-Za-z0-9_-]{3,64}$` (3–64 characters; letters, digits, underscore, hyphen).
  - Aliases are case-sensitive ("Foo" != "foo").
  - If a requested alias is already in use the API MUST respond with `409 Conflict` and a descriptive error.

  _Acceptance_: Given a valid custom alias not already used, when shortening with the alias, then the system creates a short link using that alias. Given a custom alias already in use, when shortening with the alias, then the system returns `409 Conflict` and does not create a new short link.

### Key Entities _(include if feature involves data)_

- **OriginalURL**: The full URL supplied by the user (attribute: `url`).
- **ShortLink**: Representation of the shortened resource (attributes: `token`, `createdAt`, `accessCount`, optional `expiresAt`).

## Success Criteria _(mandatory)_

### Measurable Outcomes

- **SC-001**: Users can shorten a valid URL and receive a working short link within 2 seconds (95th percentile).
- **SC-002**: Short links issued during normal operation resolve successfully at least 99.5% of the time (excluding service restarts).
- **SC-003**: The system returns a clear "not found" or validation error for invalid or unknown short links 100% of the time.
- **SC-004**: The ephemeral nature of the store is documented and verified: after a service restart, short links created before the restart are not resolvable.

## Assumptions

- The service is a single-node, low-traffic component intended for lightweight or development usage, not a production-grade HA service.
- Data is stored in-memory and is intentionally ephemeral per the user request — persistence and backups are out of scope for this feature.
- No authentication or per-user quotas are required for v1; the service is publicly usable.
- Analytics, vanity domains, and custom domains are out of scope for v1 unless clarified.

## Constraints & Non-Goals

- No guarantees about durability or cross-node availability — restarts will clear all data.
- This feature does not include advanced analytics, long-term storage, or commercial SLAs.

## Notes

- Implementation details (languages, frameworks) are intentionally omitted. The spec focuses on user value and testable requirements.

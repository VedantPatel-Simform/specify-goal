<!--
Sync Impact Report

- Version change: 0.0.0 → 0.1.0
- Modified principles: added Express.js backend-focused principles
- Added sections: Security & Deployment
- Removed sections: none
- Templates requiring updates: [.specify/templates/spec-template.md](.specify/templates/spec-template.md) ⚠ pending
- Follow-up TODOs: RATIFICATION_DATE unknown → TODO(RATIFICATION_DATE)
-->

# Express Backend Constitution

## Core Principles

### I. Minimal, Maintainable APIs

All public HTTP endpoints MUST be small, well-scoped, and documented. Each route handler MUST do one clear thing and delegate business logic to application services. Rationale: small handlers are easier to test, review, and reason about.

### II. Test-First Development (NON-NEGOTIABLE)

Unit tests for services and integration tests for HTTP routes MUST be added before or alongside implementation. Tests MUST be automated and runnable in CI. Rationale: prevents regressions and ensures contract stability.

### III. Explicit Types and Defensive Contracts

Use TypeScript with explicit types for request/response shapes, services, and configs. Avoid `any`. Validate incoming data at the boundary (e.g., `zod`, `ajv`). Rationale: clear types reduce runtime bugs and improve developer ergonomics.

### IV. Observability and Structured Logging

All services MUST emit structured logs (JSON) with correlation IDs for requests. Export basic metrics (request counts, latencies, error rates) and integrate with a metrics backend. Rationale: Enables debugging and SLO monitoring.

### V. Security and Least Privilege

Secrets MUST be stored in environment variables or a secrets manager. Sanitize inputs, use safe defaults for CORS, rate limiting, and auth. Perform dependency vulnerability checks regularly. Rationale: reduce attack surface.

## Security & Deployment

All deployments MUST pass security and lint checks before release. Container images (if used) MUST be minimal and scanned. CI pipelines MUST include steps for tests, linting, type checks, and vulnerability scanning. Rationale: keep releases reliable and secure.

## Development Workflow

- Pull requests require one approving reviewer and passing CI checks (tests, types, lint).
- Use feature branches and squash-merge with descriptive commit messages.
- Backwards-incompatible API changes MUST follow a documented deprecation plan: announce, provide migration guide, and bump major version.

## Governance

All changes to this constitution MUST be proposed via a documented PR describing the change, rationale, and migration steps. Amendments require at least one approver familiar with architecture and one maintainer approval.

**Version**: 0.1.0 | **Ratified**: TODO(RATIFICATION_DATE) | **Last Amended**: 2026-05-05

<!-- End of constitution -->

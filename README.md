# AegisBounty

**A defensive security and bug bounty research workspace.**

AegisBounty is an open-source workspace for organizing authorized security research, reviewing source code, validating program scope, assessing vulnerability severity, and keeping evidence-backed research notes.

> **Current status: early MVP.** The implemented feature is a local hostname scope-policy checker. The project is not a production security scanner and most planned modules are not implemented yet.

## Implemented today

- Local-only HTTP/HTTPS URL parsing for scope decisions.
- Exact hostname and wildcard subdomain rules.
- Explicit excluded-host rules that take precedence over allowed rules.
- Blocking for common private, loopback, link-local, multicast, and reserved IP destinations.
- Embedded URL credentials rejected.
- Automated regression tests for scope boundary cases.
- GitHub Actions workflow for type-checking, tests, and production build.

The scope checker does **not** perform DNS resolution, make network requests, scan targets, verify asset ownership, or grant authorization to test.

## Principles

- **Authorization first:** only assess assets that are explicitly in scope and that you are authorized to test.
- **Passive by default:** no attacks, exploitation, fuzzing, or intrusive network checks.
- **Evidence over claims:** findings should include reproducible evidence, validation status, and a clear outcome.
- **Scope is contextual:** an out-of-scope result must not globally suppress a similar code pattern elsewhere.
- **Human review:** automated analysis is advisory and must not be presented as a confirmed vulnerability without validation.

## Planned capabilities

- Program and asset scope management, including path-level rules.
- Defensive source-code review and finding triage.
- CVSS v3.1 base-score assistance.
- Evidence-backed vulnerability reports.
- Research history and lesson tracking.
- Safe, controlled local fixtures for testing analysis workflows.

## Tech stack

- Node.js + TypeScript
- Express 5
- Vite + React 19
- Zod for input validation
- Node.js built-in SQLite (planned for persistence)

## Getting started

Requirements: Node.js 20.19+ or 22.12+ and npm.

```bash
npm install
npm run dev
```

Open the local URL printed by Vite.

## Quality checks

```bash
npm run typecheck
npm test
npm run build
npm start
```

GitHub Actions runs type-checking, the test suite, and the production build on pushes and pull requests to `main`.

## Security boundaries

AegisBounty is a research organizer and defensive analysis tool, not permission to test any system. Always read the applicable program policy and obtain authorization before testing. Never submit secrets, private keys, access tokens, or sensitive customer data to the application.

See [SECURITY.md](./SECURITY.md) for reporting guidance, [ROADMAP.md](./ROADMAP.md) for planned work, and [CONTRIBUTING.md](./CONTRIBUTING.md) for contribution guidelines.

## License

MIT. See [LICENSE](./LICENSE).

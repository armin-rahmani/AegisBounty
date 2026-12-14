# AegisBounty

**A defensive security and bug bounty research workspace.**

AegisBounty is an open-source workspace for organizing authorized security research, reviewing source code, validating program scope, assessing vulnerability severity, and keeping evidence-backed research notes.

> **Current status:** early scaffold / MVP foundation. Features are being implemented incrementally. Do not treat this project as a production security scanner.

## Principles

- **Authorization first:** only assess assets that are explicitly in scope and that you are authorized to test.
- **Passive by default:** the initial release does not launch attacks, exploit targets, fuzz remote services, or perform intrusive network checks.
- **Evidence over claims:** findings should include reproducible evidence, validation status, and a clear outcome.
- **Scope is contextual:** an out-of-scope result must not globally suppress a similar code pattern elsewhere.
- **Human review:** automated analysis is advisory and must not be presented as a confirmed vulnerability without validation.

## Planned capabilities

- Program and asset scope management.
- Defensive source-code review and finding triage.
- CVSS v3.1 base-score assistance.
- Evidence-backed vulnerability reports.
- Research history and lesson tracking.
- Safe, controlled local fixtures for testing analysis workflows.

## Tech stack

- Node.js + TypeScript
- Express
- Vite + React
- Zod for input validation
- Node.js built-in SQLite (planned for persistence)

## Getting started

Requirements: Node.js 20.19+ or 22.12+ and npm.

```bash
npm install
npm run dev
```

Open the local URL printed by Vite.

## Available scripts

```bash
npm run dev       # development server
npm run build     # production build
npm run start     # production server
npm run typecheck # TypeScript checks
```

## Security boundaries

AegisBounty is a research organizer and defensive analysis tool, not permission to test any system. Always read the applicable program policy and obtain authorization before testing. Never submit secrets, private keys, access tokens, or sensitive customer data to the application.

## Roadmap

See [ROADMAP.md](./ROADMAP.md) for the implementation plan and [CONTRIBUTING.md](./CONTRIBUTING.md) for contribution guidelines.

## License

MIT. See [LICENSE](./LICENSE).

# Roadmap

This roadmap describes intended work, not completed features.

## Phase 1 — Safe foundation
- [x] Public repository scaffold and project documentation
- [x] Local-only hostname scope rule checker
- [x] Passive-by-default interface
- [x] Automated tests for scope boundary cases
- [x] Explicit excluded-host precedence
- [x] IPv4 and IPv6 literal classification for common non-public/reserved ranges
- [x] GitHub Actions type-check, test, and build workflow

## Phase 2 — Research records
- [ ] SQLite persistence and idempotent migrations
- [ ] Programs, assets, findings, evidence, and research-attempt records
- [ ] Validation state machine
- [ ] Separate false-positive, out-of-scope, duplicate, and confirmed outcomes

## Phase 3 — Defensive code review
- [ ] Local repository intake with commit pinning
- [ ] Safe archive and path handling
- [ ] Static source review workflows
- [ ] Evidence-linked findings and human review

## Phase 4 — Reporting and quality
- [ ] CVSS v3.1 calculator with test vectors
- [ ] Report builder that only exports eligible, validated findings
- [ ] OWASP reference library
- [ ] More integration and API tests

## Phase 5 — Evidence-based learning
- [ ] Discovery → validation → outcome → lesson extraction → knowledge update
- [ ] Track why an analysis was useful or wasted
- [ ] Keep scope outcomes contextual; never globally suppress a pattern because one target was out of scope
- [ ] Measure precision and usefulness over time

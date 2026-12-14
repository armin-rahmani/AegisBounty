# Contributing

Thanks for helping improve AegisBounty.

## Ground rules

1. Keep the project defensive and authorization-first.
2. Do not add active scanning, exploitation, credential attacks, or intrusive network behavior without a separate safety review and explicit opt-in design.
3. Include tests for security-sensitive parsing, scope rules, and validation logic.
4. Never commit secrets, API keys, tokens, private reports, or real customer data.
5. Distinguish confirmed vulnerabilities, unvalidated leads, false positives, duplicates, and out-of-scope observations.

## Development

```bash
npm install
npm run dev
npm run typecheck
npm run build
```

For changes to scope evaluation, add boundary tests (for example, exact host versus deceptive suffix, wildcard root versus subdomain, localhost, and private IP ranges).

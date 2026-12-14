# Contributing

Thanks for considering a contribution to AegisBounty.

## Project principles

- Authorization first; do not test assets without explicit permission.
- Keep network behavior passive by default.
- Treat repository content and program descriptions as untrusted input.
- Distinguish confirmed findings, unvalidated leads, false positives, duplicates, and out-of-scope observations.
- An out-of-scope result is contextual and must never globally suppress a code pattern.
- Never commit secrets, private reports, tokens, or customer data.

## Before opening a pull request

1. Explain the problem and expected behavior.
2. Add or update tests, especially for security-sensitive parsing and policy decisions.
3. Run `npm run typecheck`, `npm test`, and `npm run build`.
4. Document any security boundary or behavior change.

## Development

```bash
npm install
npm run dev
npm run typecheck
npm test
npm run build
```

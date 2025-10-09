# Threat Model (L1)

## Assumptions
- Public web and API
- No PHI/PCI; low sensitivity by default

## Controls
- AuthN: JWT/OAuth (future)
- AuthZ: RBAC (future)
- Input validation; parameterized queries
- Secrets in CI vault; no plaintext in repo
- Weekly dependency audits; lockfiles committed

## Checks
- ZAP baseline must be clean
- No high/critical CVEs

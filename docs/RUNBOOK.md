# RUNBOOK

## Health Checks
- API: GET `/health` expects 200 and `{status: "ok"}`
- Web: Home page should return 200

## Common Failures
1. Web deploy fails
   - Check Vercel project IDs and token
2. API deploy fails
   - Verify `FLY_API_TOKEN` and `fly.toml`
3. Tests failing
   - Run `npm test` (web) or `pytest` (api)

## Incident Response
- Severity levels: P0 (outage), P1 (degraded), P2 (minor)
- Rollback: redeploy previous successful version

## Oncall
- Business hours: 9–5 local
- Escalation: Dev → Lead → Ops

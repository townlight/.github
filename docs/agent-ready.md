# Agent-Ready Standard

Townlight products follow the [ForkCommons Agent-Ready Standard v1.0](https://github.com/forkcommons/.github/blob/main/docs/AGENT-READY-STANDARD.md). The standard defines a public discovery surface, a filtered public OpenAPI document, scoped agent tokens, operator policy controls, an audit trail, and human-only gates for official municipal decisions.

## What each product publishes

Every Townlight product repository publishes:

- `install-manifest.json` — product identity, version, license, repository/homepage, readiness level, platforms, health endpoint, public endpoints, operator controls, and human-only gates.
- `docs/AGENT-API.md` — the product's agent and API guide, including environment variables and examples.
- `docs/llms.txt` — a static copy of the live `/llms.txt` discovery document.
- `AGENTS.md` — repository boundaries and the CHECK TESTS TWICE rule.

Every running product service mounts the shared `townlight_core.agent_ready` helpers and exposes:

- `GET /robots.txt` with `Content-Signal: search=yes, ai-input=yes, ai-train=no` and `Allow` before `Disallow`.
- `GET /llms.txt` and `GET /api/v1/public/openapi.json` (public routes only, no security schemes or private prefixes).
- `GET /health` (exempt from the public-agents OFF switch).
- Operator controls: `GET/PUT /api/v1/agent/policy`, `GET/POST /api/v1/agent/tokens`, `DELETE /api/v1/agent/tokens/{token_id}`, `GET /api/v1/agent/audit` (human operator session required).
- `POST /api/v1/agent/mcp` — JSON-RPC 2.0 MCP endpoint authenticated with scoped `tl_agent_<id>.<secret>` bearer tokens.
- Human-only gates: delegated agent tokens are rejected on staff decisions and official actions; persisted workpaper routes require staff authorization when a database is configured.

The public-agents switch defaults to on for public discovery routes and can be turned off by the operator (`403 public_agents_disabled`). A polite per-client sliding-window rate limit returns `429 public_rate_limited` with `Retry-After`. The desktop/Station boundary does not expose a direct product MCP server; QuorumRelay is a standalone connector engine with its own Starlette-native Agent-Ready surface.

## Products and repositories

| Product | Repository | Manifest | Agent API guide |
|---|---|---|---|
| Townlight Core | [townlight/core](https://github.com/townlight/core) | [install-manifest.json](https://github.com/townlight/core/blob/main/install-manifest.json) | [docs/AGENT-API.md](https://github.com/townlight/core/blob/main/docs/AGENT-API.md) |
| Townlight Suite (umbrella) | [townlight/townlight](https://github.com/townlight/townlight) | [install-manifest.json](https://github.com/townlight/townlight/blob/main/install-manifest.json) | [docs/AGENT-API.md](https://github.com/townlight/townlight/blob/main/docs/AGENT-API.md) |
| Records | [townlight/sunshine](https://github.com/townlight/sunshine) | [install-manifest.json](https://github.com/townlight/sunshine/blob/main/install-manifest.json) | [docs/AGENT-API.md](https://github.com/townlight/sunshine/blob/main/docs/AGENT-API.md) |
| Meetings | [townlight/meetings](https://github.com/townlight/meetings) | [install-manifest.json](https://github.com/townlight/meetings/blob/main/install-manifest.json) | [docs/AGENT-API.md](https://github.com/townlight/meetings/blob/main/docs/AGENT-API.md) |
| Code | [townlight/ordinances](https://github.com/townlight/ordinances) | [install-manifest.json](https://github.com/townlight/ordinances/blob/main/install-manifest.json) | [docs/AGENT-API.md](https://github.com/townlight/ordinances/blob/main/docs/AGENT-API.md) |
| Access | [townlight/access](https://github.com/townlight/access) | [install-manifest.json](https://github.com/townlight/access/blob/main/install-manifest.json) | [docs/AGENT-API.md](https://github.com/townlight/access/blob/main/docs/AGENT-API.md) |
| Notice | [townlight/notice](https://github.com/townlight/notice) | [install-manifest.json](https://github.com/townlight/notice/blob/main/install-manifest.json) | [docs/AGENT-API.md](https://github.com/townlight/notice/blob/main/docs/AGENT-API.md) |
| Zoning | [townlight/zone](https://github.com/townlight/zone) | [install-manifest.json](https://github.com/townlight/zone/blob/main/install-manifest.json) | [docs/AGENT-API.md](https://github.com/townlight/zone/blob/main/docs/AGENT-API.md) |
| Planning | [townlight/plan](https://github.com/townlight/plan) | [install-manifest.json](https://github.com/townlight/plan/blob/main/install-manifest.json) | [docs/AGENT-API.md](https://github.com/townlight/plan/blob/main/docs/AGENT-API.md) |
| Permitting | [townlight/permit](https://github.com/townlight/permit) | [install-manifest.json](https://github.com/townlight/permit/blob/main/install-manifest.json) | [docs/AGENT-API.md](https://github.com/townlight/permit/blob/main/docs/AGENT-API.md) |
| Inspections (preview) | [townlight/inspect](https://github.com/townlight/inspect) | [install-manifest.json](https://github.com/townlight/inspect/blob/main/install-manifest.json) | [docs/AGENT-API.md](https://github.com/townlight/inspect/blob/main/docs/AGENT-API.md) |
| Station | [townlight/station](https://github.com/townlight/station) | [install-manifest.json](https://github.com/townlight/station/blob/main/install-manifest.json) | [docs/AGENT-API.md](https://github.com/townlight/station/blob/main/docs/AGENT-API.md) |
| Boards & Commissions | [townlight/boards](https://github.com/townlight/boards) | [install-manifest.json](https://github.com/townlight/boards/blob/main/install-manifest.json) | [docs/AGENT-API.md](https://github.com/townlight/boards/blob/main/docs/AGENT-API.md) |
| Contracts | [townlight/contracts](https://github.com/townlight/contracts) | [install-manifest.json](https://github.com/townlight/contracts/blob/main/install-manifest.json) | [docs/AGENT-API.md](https://github.com/townlight/contracts/blob/main/docs/AGENT-API.md) |
| Procurement | [townlight/procure](https://github.com/townlight/procure) | [install-manifest.json](https://github.com/townlight/procure/blob/main/install-manifest.json) | [docs/AGENT-API.md](https://github.com/townlight/procure/blob/main/docs/AGENT-API.md) |
| Data | [townlight/data](https://github.com/townlight/data) | [install-manifest.json](https://github.com/townlight/data/blob/main/install-manifest.json) | [docs/AGENT-API.md](https://github.com/townlight/data/blob/main/docs/AGENT-API.md) |
| Budget | [townlight/budget](https://github.com/townlight/budget) | [install-manifest.json](https://github.com/townlight/budget/blob/main/install-manifest.json) | [docs/AGENT-API.md](https://github.com/townlight/budget/blob/main/docs/AGENT-API.md) |
| Grants | [townlight/grants](https://github.com/townlight/grants) | [install-manifest.json](https://github.com/townlight/grants/blob/main/install-manifest.json) | [docs/AGENT-API.md](https://github.com/townlight/grants/blob/main/docs/AGENT-API.md) |
| 311 | [townlight/311](https://github.com/townlight/311) | [install-manifest.json](https://github.com/townlight/311/blob/main/install-manifest.json) | [docs/AGENT-API.md](https://github.com/townlight/311/blob/main/docs/AGENT-API.md) |
| Communications | [townlight/comms](https://github.com/townlight/comms) | [install-manifest.json](https://github.com/townlight/comms/blob/main/install-manifest.json) | [docs/AGENT-API.md](https://github.com/townlight/comms/blob/main/docs/AGENT-API.md) |
| Parks | [townlight/parks](https://github.com/townlight/parks) | [install-manifest.json](https://github.com/townlight/parks/blob/main/install-manifest.json) | [docs/AGENT-API.md](https://github.com/townlight/parks/blob/main/docs/AGENT-API.md) |
| Utilities | [townlight/utility](https://github.com/townlight/utility) | [install-manifest.json](https://github.com/townlight/utility/blob/main/install-manifest.json) | [docs/AGENT-API.md](https://github.com/townlight/utility/blob/main/docs/AGENT-API.md) |
| Library | [townlight/library](https://github.com/townlight/library) | [install-manifest.json](https://github.com/townlight/library/blob/main/install-manifest.json) | [docs/AGENT-API.md](https://github.com/townlight/library/blob/main/docs/AGENT-API.md) |
| Elections | [townlight/elections](https://github.com/townlight/elections) | [install-manifest.json](https://github.com/townlight/elections/blob/main/install-manifest.json) | [docs/AGENT-API.md](https://github.com/townlight/elections/blob/main/docs/AGENT-API.md) |
| QuorumRelay (preview) | [townlight/quorumrelay](https://github.com/townlight/quorumrelay) | [install-manifest.json](https://github.com/townlight/quorumrelay/blob/main/install-manifest.json) | [docs/AGENT-API.md](https://github.com/townlight/quorumrelay/blob/main/docs/AGENT-API.md) |
| Courts (parked) | [townlight/court](https://github.com/townlight/court) | [install-manifest.json](https://github.com/townlight/court/blob/main/install-manifest.json) | [docs/AGENT-API.md](https://github.com/townlight/court/blob/main/docs/AGENT-API.md) |
| HR (parked) | [townlight/hr](https://github.com/townlight/hr) | [install-manifest.json](https://github.com/townlight/hr/blob/main/install-manifest.json) | [docs/AGENT-API.md](https://github.com/townlight/hr/blob/main/docs/AGENT-API.md) |
| Legal (parked) | [townlight/legal](https://github.com/townlight/legal) | [install-manifest.json](https://github.com/townlight/legal/blob/main/install-manifest.json) | [docs/AGENT-API.md](https://github.com/townlight/legal/blob/main/docs/AGENT-API.md) |
| Safety (unpublished candidate) | [townlight/safety](https://github.com/townlight/safety) | [install-manifest.json](https://github.com/townlight/safety/blob/main/install-manifest.json) | [docs/AGENT-API.md](https://github.com/townlight/safety/blob/main/docs/AGENT-API.md) |

The public website at [townlight.org](https://townlight.org/) publishes [robots.txt](https://townlight.org/robots.txt), [llms.txt](https://townlight.org/llms.txt), and the [Agent-Ready overview](https://townlight.org/agent-ready.html). The fixture supply repository [townlight/third-party](https://github.com/townlight/third-party) has no runtime surface or manifest.

## How to verify

```bash
python <forkcommons-.github>/tools/forkcommons-agent-check/agent_check.py verify-manifest install-manifest.json
python -c "import json, jsonschema; jsonschema.validate(json.load(open('install-manifest.json')), json.load(open('<forkcommons-.github>/schemas/install-manifest.v1.schema.json')))"
```

Each product's CI also runs its `agent-manifest` job against the pinned ForkCommons checker and the pinned `townlight/core` candidate commit.

## Licensing

Licensing findings are report-only. Never edit `LICENSE`, `LICENSE-CODE`, `LICENSE-DOCS`, `NOTICE`, `THIRD-PARTY-NOTICES`, `OFL.txt`, `docs/licensing/*`, `packaging/`, or `installer/` files to resolve an audit finding; record the finding for the owner instead.

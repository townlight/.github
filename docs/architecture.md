# Townlight Beta 1 architecture

```mermaid
flowchart LR
  Staff[Named staff] --> Desktop[Tauri and WebView2 desktop]
  Desktop --> Python[Canonical Python product services]
  Python --> Core[Shared Core contracts]
  Python --> Data[PostgreSQL 17, PostGIS, pgvector and retained files]
  Meetings[Meetings authority] --> Station[Separate Station capture/media service]
  Station --> Original[Private locked original and hashes]
  Station --> Records[Explicit Records evidence handoff]
  Records --> Review[Separate response and release decisions]
```

Townlight setup bundles and provisions the Station service. Station runs as a separate process with its own database and media storage and hands verified originals to Records through explicit staff actions. Its media implementation uses CivicCast source. Standalone CivicCast retains its own repository, product, installation and data.

In the current Townlight for Windows 1.13.0.3 release, named staff use existing staff roles to connect the desktop client to a city-managed Windows host over private HTTPS. The shared host owns the database, managed files, Station and recording hardware; staff workstations use the same client and role-scoped access. A background publisher sends explicitly approved packet revisions and recordings to the configured resident portal. Records release decisions and resident-portal approvals are explicit staff actions. [Townlight for Windows 1.13.0.3 release](https://github.com/townlight/townlight/releases/tag/townlight-windows-v1.13.0.3) · [Acceptance and limits](https://github.com/townlight/townlight/releases/download/townlight-windows-v1.13.0.3/ACCEPTANCE-Windows-1.13.0.3.md) · [Windows staff workflows](https://townlight.org/manuals/windows-staff-workflows.html) · [Portal guide](https://townlight.org/manuals/portal.html).

Local Ollama and model-dependent operations are explicit; deterministic staff workflows can proceed without local AI. Retained sources, citations, visibility, review state, Records release decisions and portal approvals define the evidence boundary. AI drafts do not create official decisions.

## Agent-Ready boundary

```mermaid
flowchart LR
  Agent[External agent] -->|robots.txt, llms.txt, public OpenAPI| Public[Public discovery surface]
  Agent -->|scoped bearer token| MCP[Agent MCP and public API routes]
  Operator[Human operator] -->|operator session| Controls[Policy, token and audit controls]
  Controls --> Store[Local agent-access sidecar]
  MCP --> Store
  Agent -.->|blocked by human-only gate| Human[Staff decisions and official actions]
```

On `main` (unreleased; Windows 1.13.0.3 ships Core 1.3.0.dev4, which provides Level 1 install metadata only), each product service mounts the shared `townlight_core.agent_ready` helpers: `/robots.txt` with `Content-Signal`, `/llms.txt`, a filtered public-only `/api/v1/public/openapi.json`, operator policy/token/audit endpoints, a scoped-bearer MCP endpoint, a public-agents OFF switch with a polite per-client rate limit, and human-only gates that reject delegated agent tokens on staff decisions. The desktop/Station boundary does not expose a direct product MCP server; see [docs/agent-ready.md](agent-ready.md) and each product's `docs/AGENT-API.md`.

Use the [suite manual](https://townlight.org/manuals/suite.html), product architecture drawings and exact API, OpenAPI and protocol references for configuration and examples. The [Townlight for Windows 1.13.0.3 release](https://github.com/townlight/townlight/releases/tag/townlight-windows-v1.13.0.3) identifies its signed installer, corresponding source and acceptance evidence. The historical [Windows 1.9.1.1 release](https://github.com/townlight/townlight/releases/tag/townlight-windows-v1.9.1.1) keeps its own source and acceptance identity.

# Changelog

All notable changes to the Townlight organization profile and public routing documentation are documented here.

## [Unreleased]

### Changed

- Organization profile and routing docs updated to the current signed public beta **Townlight for Windows 1.13.0.3** (published 2026-12-27, MSI SHA-256 `fbc7740359a54c56eeccae3f1025efaff6589826e388c07e66c1a98fa47f626a`), 22 modules on Core 1.3.0.dev4, and the Safety 0.1.1 unpublished `inspections-preview` candidate note (Courts, HR, and Legal remain parked).
- Canonical site links and brand images now use `https://townlight.org/` instead of the legacy `townlight.github.io` host.
- License: versions already released keep the license they shipped with (AGPL-3.0-only); new versions are Apache-2.0 for code and CC BY 4.0 for documents.

### Added

- Added [docs/agent-ready.md](docs/agent-ready.md) describing the organization-wide ForkCommons Agent-Ready Standard v1.0 rollout, per-product `install-manifest.json` and `docs/AGENT-API.md` links, operator controls, human-only gates, and verification commands, plus Agent-Ready sections in the organization profile READMEs.
- Added `AGENTS.md` documenting the profile-and-routing repository boundary and verification rules.

### Fixed

- Pinned `actions/checkout` in the update-keeper workflows to full commit SHAs.
- Removed stale Windows 1.12.0.1 release text from the changelog and brought the organization profile, project status, architecture, deployment, getting-started, and contributing docs up to the 1.13.0.3 release truth.

### Removed

- The `site/` landing page, its contract tests and the Pages workflow (October 23, 2026). The organization front door now lives at <https://townlight.org/> in `townlight/townlight.github.io`; this repository is the profile and routing docs only.

### Added (earlier)

- Production-quality organization landing page with responsive, accessible navigation and evidence-based product positioning.
- Concise getting-started, architecture, status, contribution, and deployment documentation.
- GitHub Pages deployment workflow and dependency-free contract tests.

### Changed (earlier)

- Reworked the organization profile README into a clear visitor, evaluator, and contributor front door.

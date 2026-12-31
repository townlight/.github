<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://townlight.org/brand/svg/townlight-hall-lockup-tagline-reversed.svg">
    <img alt="Townlight: Municipal software cities can actually own." src="https://townlight.org/brand/svg/townlight-hall-lockup-tagline.svg" width="600">
  </picture>
</p>

**Signed Windows beta 1.13.0.3** · [Download signed MSI](https://github.com/townlight/townlight/releases/download/townlight-windows-v1.13.0.3/Townlight-Windows-x64-1.13.0.3.msi) · [Checksums](https://github.com/townlight/townlight/releases/download/townlight-windows-v1.13.0.3/SHA256SUMS-Windows-1.13.0.3.txt) · [Acceptance and limits](https://github.com/townlight/townlight/releases/download/townlight-windows-v1.13.0.3/ACCEPTANCE-Windows-1.13.0.3.md) · [Release](https://github.com/townlight/townlight/releases/tag/townlight-windows-v1.13.0.3) · [Suite manual](https://townlight.org/manuals/suite.html) · [Support](https://townlight.org/support.html) · [Website](https://townlight.org/)

Townlight is a municipal operations suite that a town installs on its own Windows computer and runs with its own staff. It is part of [Fork Commons](https://forkcommons.org/townlight.html).

Townlight for Windows 1.13.0.3 is the current signed public beta, published December 27, 2026. It is a feature update. It adds the Request pile and draft answers to Townlight Records on Windows: a clerk can bring in public records requests from email files, lists, or a read-only mailbox, count due dates under the Colorado and Massachusetts records laws, and draft, approve, and send answers one request at a time. It adds released-before copies, a requester's private page for requests sent from the town website, and optional local-AI help to find repeat requests (off until an administrator turns it on). Townlight Safety 0.1.1 is included as an unpublished `inspections-preview` candidate: it stores approved public information, training records, and aggregate statistics, excludes criminal-justice information, and is not police records. The city website gets fixes for Parks, 311, email preferences, meeting captions, and public records requests. Security fixes stop the Resident/Public walk-up screen from showing other people's records requests and clear staff data when switching to Resident/Public. It includes Townlight Core 1.3.0.dev4, Townlight Records 1.8.3, Townlight Meetings 1.0.9 and Townlight Code 1.0.11. No module version changed from 1.13.0.2. The signed MSI is 1,862,914,048 bytes with SHA-256 `fbc7740359a54c56eeccae3f1025efaff6589826e388c07e66c1a98fa47f626a`.

Townlight for Windows 1.13.0.3 was tested on the exact signed installer: a fresh installation (second attempt) and an upgrade from 1.13.0.2 passed in strict mode, and uninstall kept every city data file unchanged. These tests use synthetic data and a test portal, not real city data. Station needs a fast PC: it records 1080p at 30 frames per second on the processor only (no graphics-card encoder). Make a test recording of a few minutes before relying on it. Read the [acceptance record](https://github.com/townlight/townlight/releases/download/townlight-windows-v1.13.0.3/ACCEPTANCE-Windows-1.13.0.3.md) before relying on these paths.

## Install

Fresh install: download and run the signed MSI, then complete first-run setup. Check the MSI's SHA-256 against the published checksums. Upgrade: back up and verify city data before an upgrade, close Townlight, run the MSI, and reopen with the same Windows account and Townlight profile. Preserve `%LOCALAPPDATA%\CivicSuite` for compatibility. Configure the city portal and SMTP separately. Station is bundled and set up during first run; a physical camera needs a signed-in Windows session.

## Suite

22 modules on a shared Core. Inspections is a preview; the rest are public beta. 311, Communications and Parks were added in 1.10.0.1, and Utilities, Library and Elections in 1.11.0.1. Townlight Safety 0.1.1 is included in Windows 1.13.0.3 only as an unpublished `inspections-preview` candidate; it has no standalone release and is not part of the public-beta suite. See [versions and release notes](https://townlight.org/versions.html).

| Module | Version | Manual | Source |
|---|---|---|---|
| Core (platform) | 1.3.0.dev4 | [Manual](https://townlight.org/manuals/core.html) | [Repository](https://github.com/townlight/core) |
| Records | 1.8.3 | [Manual](https://townlight.org/manuals/records.html) | [Repository](https://github.com/townlight/sunshine) |
| Meetings | 1.0.9 | [Manual](https://townlight.org/manuals/meetings.html) | [Repository](https://github.com/townlight/meetings) |
| Code | 1.0.11 | [Manual](https://townlight.org/manuals/code.html) | [Repository](https://github.com/townlight/ordinances) |
| Notice | 0.3.0 | [Manual](https://townlight.org/manuals/notice.html) | [Repository](https://github.com/townlight/notice) |
| Zoning | 0.2.3 | [Manual](https://townlight.org/manuals/zoning.html) | [Repository](https://github.com/townlight/zone) |
| Planning | 0.4.0.dev2 | [Manual](https://townlight.org/manuals/planning.html) | [Repository](https://github.com/townlight/plan) |
| Permitting | 0.3.0+dev.2 | [Manual](https://townlight.org/manuals/permitting.html) | [Repository](https://github.com/townlight/permit) |
| Inspections (preview) | 0.3.0+dev.2 | [Manual](https://townlight.org/manuals/inspections.html) | [Repository](https://github.com/townlight/inspect) |
| Access | 0.5.0 | [Manual](https://townlight.org/manuals/access.html) | [Repository](https://github.com/townlight/access) |
| Station | 0.4.4 | [Manual](https://townlight.org/manuals/station.html) | [Repository](https://github.com/townlight/station) |
| Boards & Commissions | 0.2.1 | [Manual](https://townlight.org/manuals/boards.html) | [Repository](https://github.com/townlight/boards) |
| Contracts | 0.2.1 | [Manual](https://townlight.org/manuals/contracts.html) | [Repository](https://github.com/townlight/contracts) |
| Procurement | 0.3.1 | [Manual](https://townlight.org/manuals/procurement.html) | [Repository](https://github.com/townlight/procure) |
| Data | 0.2.0 | [Manual](https://townlight.org/manuals/data.html) | [Repository](https://github.com/townlight/data) |
| Budget | 0.2.0 | [Manual](https://townlight.org/manuals/budget.html) | [Repository](https://github.com/townlight/budget) |
| Grants | 0.3.0 | [Manual](https://townlight.org/manuals/grants.html) | [Repository](https://github.com/townlight/grants) |
| Utilities | 0.2.0 | [Manual](https://townlight.org/manuals/utility.html) | [Repository](https://github.com/townlight/utility) |
| Library | 0.2.0 | [Manual](https://townlight.org/manuals/library.html) | [Repository](https://github.com/townlight/library) |
| Elections | 0.2.0 | [Manual](https://townlight.org/manuals/elections.html) | [Repository](https://github.com/townlight/elections) |
| 311 | 0.2.0 | [Manual](https://townlight.org/manuals/311.html) | [Repository](https://github.com/townlight/311) |
| Communications | 0.2.1 | [Manual](https://townlight.org/manuals/communications.html) | [Repository](https://github.com/townlight/comms) |
| Parks | 0.2.0 | [Manual](https://townlight.org/manuals/parks.html) | [Repository](https://github.com/townlight/parks) |

CivicCast is a separate product.

[QuorumRelay](https://github.com/townlight/quorumrelay) is a preview connector engine that helps developers retrieve public records from systems towns already use, with the source attached.

## Agent-Ready Standard

Townlight products follow the [ForkCommons Agent-Ready Standard v1.0](https://github.com/forkcommons/.github/blob/main/docs/AGENT-READY-STANDARD.md). Windows 1.13.0.3 ships Core 1.3.0.dev4 with Level 1 (install manifest and docs) only; the Level 3 runtime surface is on `main` and is not yet released. Each product publishes an `install-manifest.json`, `docs/AGENT-API.md`, and `docs/llms.txt`, and its service on `main` exposes `/robots.txt`, `/llms.txt`, a filtered public OpenAPI document, operator policy/token/audit controls, and human-only gates on staff decisions. See [docs/agent-ready.md](https://github.com/townlight/.github/blob/main/docs/agent-ready.md) for the organization-wide overview and per-product links.

## Parked

[Courts](https://github.com/townlight/court), [HR](https://github.com/townlight/hr) and [Legal](https://github.com/townlight/legal) are parked. They are outside the installed suite; their source remains available. [Safety](https://github.com/townlight/safety) 0.1.1 is included in Windows 1.13.0.3 only as an unpublished `inspections-preview` candidate and has no standalone release.

## Earlier releases

Historical attribution only; these links are not current operating guidance.

- Windows 1.13.0.2: [release](https://github.com/townlight/townlight/releases/tag/townlight-windows-v1.13.0.2) · [acceptance](https://github.com/townlight/townlight/releases/download/townlight-windows-v1.13.0.2/ACCEPTANCE-Windows-1.13.0.2.md).
- Windows 1.13.0.1: [release](https://github.com/townlight/townlight/releases/tag/townlight-windows-v1.13.0.1) · [acceptance](https://github.com/townlight/townlight/releases/download/townlight-windows-v1.13.0.1/ACCEPTANCE-Windows-1.13.0.1.md).
- Windows 1.12.0.1: [release](https://github.com/townlight/townlight/releases/tag/townlight-windows-v1.12.0.1) · [acceptance](https://github.com/townlight/townlight/releases/download/townlight-windows-v1.12.0.1/ACCEPTANCE-Windows-1.12.0.1.md).
- Windows 1.11.0.1: [release](https://github.com/townlight/townlight/releases/tag/townlight-windows-v1.11.0.1) · [acceptance](https://github.com/townlight/townlight/releases/download/townlight-windows-v1.11.0.1/ACCEPTANCE-Windows-1.11.0.1.md).
- Windows 1.10.0.1: [release](https://github.com/townlight/townlight/releases/tag/townlight-windows-v1.10.0.1) · [acceptance](https://github.com/townlight/townlight/releases/download/townlight-windows-v1.10.0.1/ACCEPTANCE-Windows-1.10.0.1.md).
- Windows 1.9.3.2: [release](https://github.com/townlight/townlight/releases/tag/townlight-windows-v1.9.3.2) · [acceptance](https://github.com/townlight/townlight/releases/download/townlight-windows-v1.9.3.2/ACCEPTANCE-Windows-1.9.3.2.md).
- All earlier releases: [releases page](https://github.com/townlight/townlight/releases).

[Open Hall brand package and usage guide](https://townlight.org/brand/) · [Townlight website](https://townlight.org/) · [Security policy](https://github.com/townlight/.github/blob/main/SECURITY.md)

License: Code: Apache-2.0 · Documents: CC BY 4.0.

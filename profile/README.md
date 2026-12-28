<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://townlight.github.io/brand/svg/townlight-hall-lockup-tagline-reversed.svg">
    <img alt="Townlight: Municipal software cities can actually own." src="https://townlight.github.io/brand/svg/townlight-hall-lockup-tagline.svg" width="600">
  </picture>
</p>

**Signed Windows beta 1.13.0.2** · [Download signed MSI](https://github.com/townlight/townlight/releases/download/townlight-windows-v1.13.0.2/Townlight-Windows-x64-1.13.0.2.msi) · [Checksums](https://github.com/townlight/townlight/releases/download/townlight-windows-v1.13.0.2/SHA256SUMS-Windows-1.13.0.2.txt) · [Acceptance and limits](https://github.com/townlight/townlight/releases/download/townlight-windows-v1.13.0.2/ACCEPTANCE-Windows-1.13.0.2.md) · [Release](https://github.com/townlight/townlight/releases/tag/townlight-windows-v1.13.0.2) · [Suite manual](https://townlight.github.io/manuals/suite.html) · [Support](https://townlight.github.io/support.html) · [Website](https://townlight.github.io/)

Townlight is a municipal operations suite that a town installs on its own Windows computer and runs with its own staff. It is part of [Fork Commons](https://forkcommons.org/townlight.html).

Townlight for Windows 1.13.0.2 is the current signed public beta, published December 22, 2026. It is a repair release. If the PostgreSQL database cannot be opened for Utilities, Library or Elections, that department now says that it is unavailable and does not open its older local file, so new records are not split between two places. A slow page load in Library or Elections no longer replaces the draft or item that you selected. It includes Townlight Core 1.3.0.dev4, Townlight Records 1.8.3, Townlight Meetings 1.0.9 and Townlight Code 1.0.11. No module version changed from 1.13.0.1. The signed MSI is 1,862,303,744 bytes with SHA-256 `0ede5eb2d63bc23dee84f61b71283da2649e4f08add09361cf5dbebc5518e060`.

Townlight for Windows 1.13.0.2 was tested on the exact signed installer: a fresh installation and upgrades from 1.10.0.1, 1.11.0.1, 1.12.0.1 and 1.13.0.1 passed, and uninstall kept every city data file unchanged. These tests use synthetic data and a test portal, not real city data. Station needs a fast PC: it records 1080p at 30 frames per second on the processor only (no graphics-card encoder). Make a test recording of a few minutes before relying on it. Read the [acceptance record](https://github.com/townlight/townlight/releases/download/townlight-windows-v1.13.0.2/ACCEPTANCE-Windows-1.13.0.2.md) before relying on these paths.

## Install

Fresh install: download and run the signed MSI, then complete first-run setup. Check the MSI's SHA-256 against the published checksums. Upgrade: back up and verify city data before an upgrade, close Townlight, run the MSI, and reopen with the same Windows account and Townlight profile. Preserve `%LOCALAPPDATA%\CivicSuite` for compatibility. Configure the city portal and SMTP separately. Station is bundled and set up during first run; a physical camera needs a signed-in Windows session.

## Suite

22 modules on a shared Core. Inspections is a preview; the rest are public beta. 311, Communications and Parks were added in 1.10.0.1, and Utilities, Library and Elections in 1.11.0.1. See [versions and release notes](https://townlight.github.io/versions.html).

| Module | Version | Manual | Source |
|---|---|---|---|
| Core (platform) | 1.3.0.dev4 | [Manual](https://townlight.github.io/manuals/core.html) | [Repository](https://github.com/townlight/core) |
| Records | 1.8.3 | [Manual](https://townlight.github.io/manuals/records.html) | [Repository](https://github.com/townlight/sunshine) |
| Meetings | 1.0.9 | [Manual](https://townlight.github.io/manuals/meetings.html) | [Repository](https://github.com/townlight/meetings) |
| Code | 1.0.11 | [Manual](https://townlight.github.io/manuals/code.html) | [Repository](https://github.com/townlight/ordinances) |
| Notice | 0.3.0 | [Manual](https://townlight.github.io/manuals/notice.html) | [Repository](https://github.com/townlight/notice) |
| Zoning | 0.2.3 | [Manual](https://townlight.github.io/manuals/zoning.html) | [Repository](https://github.com/townlight/zone) |
| Planning | 0.4.0.dev2 | [Manual](https://townlight.github.io/manuals/planning.html) | [Repository](https://github.com/townlight/plan) |
| Permitting | 0.3.0+dev.2 | [Manual](https://townlight.github.io/manuals/permitting.html) | [Repository](https://github.com/townlight/permit) |
| Inspections (preview) | 0.3.0+dev.2 | [Manual](https://townlight.github.io/manuals/inspections.html) | [Repository](https://github.com/townlight/inspect) |
| Access | 0.5.0 | [Manual](https://townlight.github.io/manuals/access.html) | [Repository](https://github.com/townlight/access) |
| Station | 0.4.4 | [Manual](https://townlight.github.io/manuals/station.html) | [Repository](https://github.com/townlight/station) |
| Boards & Commissions | 0.2.1 | [Manual](https://townlight.github.io/manuals/boards.html) | [Repository](https://github.com/townlight/boards) |
| Contracts | 0.2.1 | [Manual](https://townlight.github.io/manuals/contracts.html) | [Repository](https://github.com/townlight/contracts) |
| Procurement | 0.3.1 | [Manual](https://townlight.github.io/manuals/procurement.html) | [Repository](https://github.com/townlight/procure) |
| Data | 0.2.0 | [Manual](https://townlight.github.io/manuals/data.html) | [Repository](https://github.com/townlight/data) |
| Budget | 0.2.0 | [Manual](https://townlight.github.io/manuals/budget.html) | [Repository](https://github.com/townlight/budget) |
| Grants | 0.3.0 | [Manual](https://townlight.github.io/manuals/grants.html) | [Repository](https://github.com/townlight/grants) |
| Utilities | 0.2.0 | [Manual](https://townlight.github.io/manuals/utility.html) | [Repository](https://github.com/townlight/utility) |
| Library | 0.2.0 | [Manual](https://townlight.github.io/manuals/library.html) | [Repository](https://github.com/townlight/library) |
| Elections | 0.2.0 | [Manual](https://townlight.github.io/manuals/elections.html) | [Repository](https://github.com/townlight/elections) |
| 311 | 0.2.0 | [Manual](https://townlight.github.io/manuals/311.html) | [Repository](https://github.com/townlight/311) |
| Communications | 0.2.1 | [Manual](https://townlight.github.io/manuals/communications.html) | [Repository](https://github.com/townlight/comms) |
| Parks | 0.2.0 | [Manual](https://townlight.github.io/manuals/parks.html) | [Repository](https://github.com/townlight/parks) |

CivicCast is a separate product.

[QuorumRelay](https://github.com/townlight/quorumrelay) is a preview connector engine that helps developers retrieve public records from systems towns already use, with the source attached.

## Parked

[Courts](https://github.com/townlight/court), [HR](https://github.com/townlight/hr), [Legal](https://github.com/townlight/legal) and [Safety](https://github.com/townlight/safety) are parked. They are not in the installed suite; their source remains available.

## Earlier releases

Historical attribution only; these links are not current operating guidance.

- Windows 1.13.0.1: [release](https://github.com/townlight/townlight/releases/tag/townlight-windows-v1.13.0.1) · [acceptance](https://github.com/townlight/townlight/releases/download/townlight-windows-v1.13.0.1/ACCEPTANCE-Windows-1.13.0.1.md).
- Windows 1.12.0.1: [release](https://github.com/townlight/townlight/releases/tag/townlight-windows-v1.12.0.1) · [acceptance](https://github.com/townlight/townlight/releases/download/townlight-windows-v1.12.0.1/ACCEPTANCE-Windows-1.12.0.1.md).
- Windows 1.11.0.1: [release](https://github.com/townlight/townlight/releases/tag/townlight-windows-v1.11.0.1) · [acceptance](https://github.com/townlight/townlight/releases/download/townlight-windows-v1.11.0.1/ACCEPTANCE-Windows-1.11.0.1.md).
- Windows 1.10.0.1: [release](https://github.com/townlight/townlight/releases/tag/townlight-windows-v1.10.0.1) · [acceptance](https://github.com/townlight/townlight/releases/download/townlight-windows-v1.10.0.1/ACCEPTANCE-Windows-1.10.0.1.md).
- Windows 1.9.3.2: [release](https://github.com/townlight/townlight/releases/tag/townlight-windows-v1.9.3.2) · [acceptance](https://github.com/townlight/townlight/releases/download/townlight-windows-v1.9.3.2/ACCEPTANCE-Windows-1.9.3.2.md).
- All earlier releases: [releases page](https://github.com/townlight/townlight/releases).

[Open Hall brand package and usage guide](https://townlight.github.io/brand/) · [Townlight website](https://townlight.github.io/) · [Security policy](https://github.com/townlight/.github/blob/main/SECURITY.md)

License: Code: Apache-2.0 · Documents: CC BY 4.0.

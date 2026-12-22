<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://townlight.github.io/brand/svg/townlight-hall-lockup-tagline-reversed.svg">
    <img alt="Townlight — Municipal software cities can actually own." src="https://townlight.github.io/brand/svg/townlight-hall-lockup-tagline.svg" width="600">
  </picture>
</p>

**Signed Windows beta 1.13.0.2** · [Download signed MSI](https://github.com/townlight/townlight/releases/download/townlight-windows-v1.13.0.2/Townlight-Windows-x64-1.13.0.2.msi) · [Checksums](https://github.com/townlight/townlight/releases/download/townlight-windows-v1.13.0.2/SHA256SUMS-Windows-1.13.0.2.txt) · [Acceptance](https://github.com/townlight/townlight/releases/download/townlight-windows-v1.13.0.2/ACCEPTANCE-Windows-1.13.0.2.md) · [Handoff](https://github.com/townlight/townlight/releases/download/townlight-windows-v1.13.0.2/HANDOFF-Windows-1.13.0.2.md) · [Release tag](https://github.com/townlight/townlight/releases/tag/townlight-windows-v1.13.0.2) · [Suite manual](https://townlight.github.io/manuals/suite.html) · [Support](https://townlight.github.io/support.html) · [Announcement](https://townlight.github.io/announcement.html) · [Technical reference](https://townlight.github.io/reference/index.html) · [Windows staff guide](https://townlight.github.io/manuals/windows-staff-workflows.html)

Townlight for Windows 1.13.0.2 is the current signed public beta, published 2026-12-22. The public release tag is `townlight-windows-v1.13.0.2` in `townlight/townlight`. It is available to download and evaluate. The signed MSI is 1,862,303,744 bytes with SHA-256 `0ede5eb2d63bc23dee84f61b71283da2649e4f08add09361cf5dbebc5518e060`. Townlight for Windows 1.13.0.2 is a repair release. If the PostgreSQL database cannot be opened for Utilities, Library or Elections, that department now says that it is unavailable and does not open its older local file, so new records are not split between two places. A slow page load in Library or Elections no longer replaces the draft or item that you selected. It includes Townlight Core 1.3.0.dev4, Townlight Records 1.8.3, Townlight Meetings 1.0.9 and Townlight Code 1.0.11. No module version changed from 1.13.0.1. [Acceptance and limits](https://github.com/townlight/townlight/releases/download/townlight-windows-v1.13.0.2/ACCEPTANCE-Windows-1.13.0.2.md).

## Install and upgrade

Fresh install: download and run the signed MSI, then complete first-run setup. Back up and verify city data before an upgrade. Townlight for Windows 1.13.0.2 was tested on the exact signed installer: a fresh installation and upgrades from 1.10.0.1, 1.11.0.1, 1.12.0.1 and 1.13.0.1 passed, and uninstall kept every city data file unchanged. These tests use synthetic data and a test portal, not real city data. Close Townlight, run the MSI, and reopen with the same Windows account and Townlight profile. Preserve `%LOCALAPPDATA%\CivicSuite` for compatibility. Configure the city portal and SMTP separately. Station is bundled and provisioned during first-run; a physical camera requires a signed-in Windows session. Station needs a fast PC: it records 1080p at 30 frames per second on the processor only (no graphics-card encoder). Make a test recording of a few minutes before relying on it.

## Suite

22 modules on a shared Core. Inspections is a preview; the rest are public beta.

| Product | Version | Manual | Source |
|---|---|---|---|
| Core (platform) | 1.3.0.dev4 | [Manual](https://townlight.github.io/manuals/core.html) | [Repository](https://github.com/townlight/core) |
| Records | 1.8.3 | [Manual](https://townlight.github.io/manuals/records.html) | [Repository](https://github.com/townlight/sunshine) |
| Meetings | 1.0.9 | [Manual](https://townlight.github.io/manuals/meetings.html) | [Repository](https://github.com/townlight/meetings) |
| Code | 1.0.11 | [Manual](https://townlight.github.io/manuals/code.html) | [Repository](https://github.com/townlight/ordinances) |
| Access | 0.5.0 | [Manual](https://townlight.github.io/manuals/access.html) | [Repository](https://github.com/townlight/access) |
| Notice | 0.3.0 | [Manual](https://townlight.github.io/manuals/notice.html) | [Repository](https://github.com/townlight/notice) |
| Zoning | 0.2.3 | [Manual](https://townlight.github.io/manuals/zoning.html) | [Repository](https://github.com/townlight/zone) |
| Planning | 0.4.0.dev2 | [Manual](https://townlight.github.io/manuals/planning.html) | [Repository](https://github.com/townlight/plan) |
| Permitting | 0.3.0+dev.2 | [Manual](https://townlight.github.io/manuals/permitting.html) | [Repository](https://github.com/townlight/permit) |
| Inspections (preview) | 0.3.0+dev.2 | [Manual](https://townlight.github.io/manuals/inspections.html) | [Repository](https://github.com/townlight/inspect) |
| Station | 0.4.4 | [Manual](https://townlight.github.io/manuals/station.html) | [Repository](https://github.com/townlight/station) |
| Boards & Commissions | 0.2.1 | [Manual](https://townlight.github.io/manuals/boards.html) | [Repository](https://github.com/townlight/boards) |
| Contracts | 0.2.1 | [Manual](https://townlight.github.io/manuals/contracts.html) | [Repository](https://github.com/townlight/contracts) |
| Procurement | 0.3.1 | [Manual](https://townlight.github.io/manuals/procurement.html) | [Repository](https://github.com/townlight/procure) |
| Data | 0.2.0 | [Manual](https://townlight.github.io/manuals/data.html) | [Repository](https://github.com/townlight/data) |
| Budget | 0.2.0 | [Manual](https://townlight.github.io/manuals/budget.html) | [Repository](https://github.com/townlight/budget) |
| Grants | 0.3.0 | [Manual](https://townlight.github.io/manuals/grants.html) | [Repository](https://github.com/townlight/grants) |
| 311 | 0.2.0 | [Manual](https://townlight.github.io/manuals/311.html) | [Repository](https://github.com/townlight/311) |
| Communications | 0.2.1 | [Manual](https://townlight.github.io/manuals/communications.html) | [Repository](https://github.com/townlight/comms) |
| Parks | 0.2.0 | [Manual](https://townlight.github.io/manuals/parks.html) | [Repository](https://github.com/townlight/parks) |
| Utilities | 0.2.0 | [Manual](https://townlight.github.io/manuals/utility.html) | [Repository](https://github.com/townlight/utility) |
| Library | 0.2.0 | [Manual](https://townlight.github.io/manuals/library.html) | [Repository](https://github.com/townlight/library) |
| Elections | 0.2.0 | [Manual](https://townlight.github.io/manuals/elections.html) | [Repository](https://github.com/townlight/elections) |

CivicCast remains a separate product.

## Historical release evidence

Historical attribution only; these links are not current operating guidance.

- Windows 1.13.0.1: [release](https://github.com/townlight/townlight/releases/tag/townlight-windows-v1.13.0.1) · [acceptance](https://github.com/townlight/townlight/releases/download/townlight-windows-v1.13.0.1/ACCEPTANCE-Windows-1.13.0.1.md).
- Windows 1.12.0.1: [release](https://github.com/townlight/townlight/releases/tag/townlight-windows-v1.12.0.1) · [acceptance](https://github.com/townlight/townlight/releases/download/townlight-windows-v1.12.0.1/ACCEPTANCE-Windows-1.12.0.1.md).
- Windows 1.11.0.1: [release](https://github.com/townlight/townlight/releases/tag/townlight-windows-v1.11.0.1) · [acceptance](https://github.com/townlight/townlight/releases/download/townlight-windows-v1.11.0.1/ACCEPTANCE-Windows-1.11.0.1.md).
- Windows 1.10.0.1: [release](https://github.com/townlight/townlight/releases/tag/townlight-windows-v1.10.0.1) · [acceptance](https://github.com/townlight/townlight/releases/download/townlight-windows-v1.10.0.1/ACCEPTANCE-Windows-1.10.0.1.md).
- Windows 1.9.3.2: [release](https://github.com/townlight/townlight/releases/tag/townlight-windows-v1.9.3.2) · [acceptance](https://github.com/townlight/townlight/releases/download/townlight-windows-v1.9.3.2/ACCEPTANCE-Windows-1.9.3.2.md).
- All earlier releases: [releases page](https://github.com/townlight/townlight/releases).

## Parked prototypes

The parked repositories are [court](https://github.com/townlight/court), [hr](https://github.com/townlight/hr), [legal](https://github.com/townlight/legal), and [safety](https://github.com/townlight/safety). These are outside the installed suite; their source remains available.

[Open Hall brand package and usage guide](https://townlight.github.io/brand/) · [Townlight website](https://townlight.github.io/)

License: Code: Apache-2.0 · Documents: CC BY 4.0.

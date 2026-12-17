<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://townlight.github.io/brand/svg/townlight-hall-lockup-tagline-reversed.svg">
    <img alt="Townlight: Municipal software cities can actually own." src="https://townlight.github.io/brand/svg/townlight-hall-lockup-tagline.svg" width="600">
  </picture>
</p>

**Windows 1.12.0.1 public beta** · [Download signed MSI](https://github.com/townlight/townlight/releases/download/townlight-windows-v1.12.0.1/Townlight-Windows-x64-1.12.0.1.msi) · [Checksums](https://github.com/townlight/townlight/releases/download/townlight-windows-v1.12.0.1/SHA256SUMS-Windows-1.12.0.1.txt) · [Acceptance and limits](https://github.com/townlight/townlight/releases/download/townlight-windows-v1.12.0.1/ACCEPTANCE-Windows-1.12.0.1.md) · [Release](https://github.com/townlight/townlight/releases/tag/townlight-windows-v1.12.0.1) · [Suite manual](https://townlight.github.io/manuals/suite.html) · [Support](https://townlight.github.io/support.html) · [Website](https://townlight.github.io/)

Townlight is a municipal operations suite that a town installs on its own Windows computer and runs with its own staff. It is part of [Fork Commons](https://forkcommons.org/townlight.html).

Windows 1.12.0.1 is the current signed public beta, published December 10, 2026 (Mountain time). It keeps Utilities, Library and Elections records, and staff sign-in sessions, in the city's PostgreSQL database. The signed MSI is 1,861,701,632 bytes with SHA-256 `8ef75e7bc2293ac0f15fad8c75e057a03bd746a8e6b025aac7bc3d7a9f412e8f`.

A fresh installation of this signed installer passed hosted Windows acceptance. An upgrade from 1.11.0.1 and two-PC use were not checked. Station needs a fast PC: it records 1080p video on the processor only. Read the [acceptance record](https://github.com/townlight/townlight/releases/download/townlight-windows-v1.12.0.1/ACCEPTANCE-Windows-1.12.0.1.md) before relying on these paths.

## Install

Fresh install: download and run the signed MSI, then complete first-run setup. Check the MSI's SHA-256 against the published checksums. Upgrade: back up city data and settings, close Townlight, run the MSI, and reopen with the same Windows account and Townlight profile. Preserve `%LOCALAPPDATA%\CivicSuite` for compatibility. Station is bundled and set up during first run; a physical camera needs a signed-in Windows session.

## Suite

22 modules on a shared Core. Inspections is a preview; the rest are public beta. 311, Communications and Parks were added in 1.10.0.1, and Utilities, Library and Elections in 1.11.0.1. See [versions and release notes](https://townlight.github.io/versions.html#candidate-1.12.0.1).

| Module | Manual | Source |
|---|---|---|
| Core (platform) | [Manual](https://townlight.github.io/manuals/core.html) | [Repository](https://github.com/townlight/core) |
| Records | [Manual](https://townlight.github.io/manuals/records.html) | [Repository](https://github.com/townlight/sunshine) |
| Meetings | [Manual](https://townlight.github.io/manuals/meetings.html) | [Repository](https://github.com/townlight/meetings) |
| Code | [Manual](https://townlight.github.io/manuals/code.html) | [Repository](https://github.com/townlight/ordinances) |
| Notice | [Manual](https://townlight.github.io/manuals/notice.html) | [Repository](https://github.com/townlight/notice) |
| Zoning | [Manual](https://townlight.github.io/manuals/zoning.html) | [Repository](https://github.com/townlight/zone) |
| Planning | [Manual](https://townlight.github.io/manuals/planning.html) | [Repository](https://github.com/townlight/plan) |
| Permitting | [Manual](https://townlight.github.io/manuals/permitting.html) | [Repository](https://github.com/townlight/permit) |
| Inspections (preview) | [Manual](https://townlight.github.io/manuals/inspections.html) | [Repository](https://github.com/townlight/inspect) |
| Access | [Manual](https://townlight.github.io/manuals/access.html) | [Repository](https://github.com/townlight/access) |
| Station | [Manual](https://townlight.github.io/manuals/station.html) | [Repository](https://github.com/townlight/station) |
| Boards & Commissions | [Manual](https://townlight.github.io/manuals/boards.html) | [Repository](https://github.com/townlight/boards) |
| Contracts | [Manual](https://townlight.github.io/manuals/contracts.html) | [Repository](https://github.com/townlight/contracts) |
| Procurement | [Manual](https://townlight.github.io/manuals/procurement.html) | [Repository](https://github.com/townlight/procure) |
| Data | [Manual](https://townlight.github.io/manuals/data.html) | [Repository](https://github.com/townlight/data) |
| Budget | [Manual](https://townlight.github.io/manuals/budget.html) | [Repository](https://github.com/townlight/budget) |
| Grants | [Manual](https://townlight.github.io/manuals/grants.html) | [Repository](https://github.com/townlight/grants) |
| Utilities | [Manual](https://townlight.github.io/manuals/utility.html) | [Repository](https://github.com/townlight/utility) |
| Library | [Manual](https://townlight.github.io/manuals/library.html) | [Repository](https://github.com/townlight/library) |
| Elections | [Manual](https://townlight.github.io/manuals/elections.html) | [Repository](https://github.com/townlight/elections) |
| 311 | [Manual](https://townlight.github.io/manuals/311.html) | [Repository](https://github.com/townlight/311) |
| Communications | [Manual](https://townlight.github.io/manuals/communications.html) | [Repository](https://github.com/townlight/comms) |
| Parks | [Manual](https://townlight.github.io/manuals/parks.html) | [Repository](https://github.com/townlight/parks) |

CivicCast is a separate product.

## Parked

[Courts](https://github.com/townlight/court), [HR](https://github.com/townlight/hr), [Legal](https://github.com/townlight/legal) and [Safety](https://github.com/townlight/safety) are parked. They are not in the installed suite; their source remains available.

## Earlier releases

Historical attribution only; these links are not current operating guidance.

- Windows 1.11.0.1: [release](https://github.com/townlight/townlight/releases/tag/townlight-windows-v1.11.0.1) · [acceptance](https://github.com/townlight/townlight/releases/download/townlight-windows-v1.11.0.1/ACCEPTANCE-Windows-1.11.0.1.md).
- Windows 1.10.0.1: [release](https://github.com/townlight/townlight/releases/tag/townlight-windows-v1.10.0.1) · [acceptance](https://github.com/townlight/townlight/releases/download/townlight-windows-v1.10.0.1/ACCEPTANCE-Windows-1.10.0.1.md).
- Windows 1.9.3.2: [release](https://github.com/townlight/townlight/releases/tag/townlight-windows-v1.9.3.2) · [acceptance](https://github.com/townlight/townlight/releases/download/townlight-windows-v1.9.3.2/ACCEPTANCE-Windows-1.9.3.2.md).
- All earlier releases: [releases page](https://github.com/townlight/townlight/releases).

[Open Hall brand package and usage guide](https://townlight.github.io/brand/) · [Townlight website](https://townlight.github.io/) · [Security policy](https://github.com/townlight/.github/blob/main/SECURITY.md)

License: Code: Apache-2.0 · Documents: CC BY 4.0.

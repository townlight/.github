# Documentation deployment

The organization site at https://townlight.org/ is served from `townlight/townlight.github.io`, main branch, root. It contains the component landing pages, the coordinated manual set (Suite plus component manuals), and the [Agent-Ready overview](https://townlight.org/agent-ready.html). The suite documentation entry at https://townlight.org/townlight/ is served from `townlight/townlight`, main, `/docs`, and links the same coordinated edition.

This `.github` repository supplies the GitHub organization profile, the shared update keeper, and organization routing docs; it does not deploy a Pages site. Preview changed static files headlessly, verify links and keyboard/mobile behavior, then use the repository's PR/check/merge process. Only merge download-link updates once the exact linked release is available. Run `node --test update-keeper/keeper.test.mjs` after changing update-keeper workflows or code.

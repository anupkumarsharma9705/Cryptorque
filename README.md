# Anup Kumar Sharma — Portfolio

A backend engineering portfolio built as a race-engineer telemetry console crossed with a keyboard-driven IDE. Dark by default, with a light theme, command palette, section jumps, and an evidence viewer for the FinGateway architecture, STRIDE model, capacity runs, and decision records.

## Stack

- React 19 + Vite (JSX, no UI framework)
- Plain CSS design-token system in `src/race/tokens.css` and `src/race/components.css`
- Syne / Inter / JetBrains Mono via Google Fonts
- Static assets in `public/race/`

## Run

```bash
npm install
npm run dev
npm run check   # eslint + production build
npm run preview
```

## Structure

```text
src/
  race/
    App.jsx              app shell, navigation, keyboard layer, status bar
    data.js              all content, metrics, projects, artifacts
    Hero.jsx             telemetry hero
    Projects.jsx         expandable case studies
    Artifacts.jsx        architecture / STRIDE / k6 / ADR viewer
    ...
    tokens.css           themes and design tokens
    components.css       layout and component styles
index.html               metadata, fonts, theme bootstrap, JSON-LD
design/                  design source of truth
```

The earlier scaffold under `src/App.jsx`, `src/components/`, and `src/constants/` is not imported by the active entry point and is retained only as history.

## Keyboard

| Keys | Action |
| --- | --- |
| `Ctrl` / `Cmd` + `K` | Open or close the command palette |
| `G` then `S` `P` `T` `G` `A` `L` `C` `U` | Jump to system, profile, stack, work, artifacts, log, certs, or uplink |
| `/` | Open the command palette |
| `T` | Toggle dark / light theme |
| `?` | Show the shortcut sheet |
| `Esc` | Close the active overlay or cancel a pending jump |

Theme choice persists in `localStorage` under `aks-theme`. The palette and overlays trap focus, restore it on close, and respect `prefers-reduced-motion`.

## Evidence

The artifacts section renders the engineering record: the five servlet filters, the eight admission steps inside `RequestLoggingFilter`, an 8-threat STRIDE table, two k6 runs, and four decision entries (one committed ADR, three derived).

Test counts are always run / pass / skipped. In CI the three repos report 864 / 855 / 9. FinGateway is 351 / 342 / 9: its nine Redis contract tests are opt-in and the CI workflow does not set `GATEWAY_REDIS_IT`, so they are skipped rather than counted as passes. With Redis enabled they run 351 / 351 / 0. SFTG's 9 integration tests run in CI against a MySQL service (Testcontainers locally). A skipped test is never counted as a pass.

The capacity headline is a 60-second hold at 500 rps: steady-state p95 9.1 ms / p99 22.0 ms, run 2026-11-18 on a 12 vCPU / 16 GB host with a 2 CPU / 1 GiB gateway container (commit `52087a3`). Whole-run p99 is 20.3 ms. The 1-hour soak at 400 rps held p95 6.2 ms but produced a 2.2 s p99 tail; it is reported, not hidden. This is a reproducible single-host benchmark, not a production SLA or a multi-region claim. The attack-mix run is a separate 60-second, 50-VU local Docker check (104.9 rps, p99 47.6 ms) and is labelled as such.

The 20,000 req/s figure is T4 in FinGateway's `SCALING-PLAN.md` — a hypothesis to be measured, not a result. FinGateway's Kubernetes manifests render in the repo but have not been applied to a live cluster; its release workflow ran for `v0.1.0` (SBOM, cosign keyless signing, SBOM attestation, BuildKit provenance), though tag releases still skip the nine real-Redis contract tests.

Leash's 97.5% is line coverage for `com/leash/policy/**` only (115/118), against a scoped 90% gate — not whole-backend coverage.

The threat table is deliberately not "8/8 mitigated": 5 threats are mitigated, 3 are partial, and residual risk is explicitly not zero. Residual risk is named: the audit log is application-append-only rather than tamper-evident, regex detection is bypassable, and idempotency guards duplicate effects but is not full replay protection. Any detection figure covers only the curated payload classes in the script — it is not a WAF benchmark.

The decision log contains one real numbered ADR (`ADR-001`, audit sampling) and three decisions (`DEC-002`–`DEC-004`) derived from the README, configuration, and commit history. Repository links point at the public FinGateway, Leash, and Secure File Transfer Gateway projects; Triage Bot is shown as an in-progress lab entry, and EmotionEcho is an archive footnote.

## Deploy

The build is a static Vite bundle in `dist/`. Security headers are defined for two common hosts:

- Netlify / Cloudflare Pages: `public/_headers`
- Vercel: `vercel.json`

Both enforce a same-origin CSP, HSTS, frame denial, and immutable caching for hashed assets. The theme bootstrap is `public/theme-init.js` (not inline) so the CSP does not need an inline-script exception.

## Content rules

- No proficiency bars; levels are defined by what shipped.
- No invented production claims, uptime figures, or unsupported infrastructure.
- "CAPACITY_EVIDENCE" replaces any live-telemetry claim; the numbers are from dated, committed runs.
- Count skips explicitly; a skipped test is never a pass.
- Scope every coverage number to the package it measures.
- Label hypotheses as hypotheses, not targets or results.
- Known limitations are shown next to each project.
- The contact form composes a `mailto:` draft and never submits silently.

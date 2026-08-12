# CI/CD Implementation Guide

## Status: do not activate yet

This runbook applies when QRMint implementation begins. Do not create the
workflow files yet: there is no Next.js source scaffold, `package.json`,
lockfile, test configuration, or automated test suite.

The static QR MVP is browser-local. CI/CD must prove that payloads and optional
logos stay in browser memory; it must not introduce Supabase, R2, tracking, or
a server-side QR-generation path.

## 1. Purpose and activation trigger

The future pipeline will validate a Node 22, Next.js App Router, TypeScript
application; create Netlify deploy previews; and promote an approved release to
`https://qr.alexjungean.com`.

Activate it only after the implementation pull request contains:

- the Next.js/TypeScript source scaffold;
- `package.json` and committed `package-lock.json`;
- all scripts required by
  [`TESTING-AND-QUALITY.md`](TESTING-AND-QUALITY.md), plus `test:a11y`;
- typed serializers for URL, text, email, phone, SMS, Wi-Fi, and vCard;
- deterministic PNG/SVG export and decode-verification fixtures;
- Vitest and Playwright configuration;
- real unit, E2E, accessibility, and browser-network privacy tests; and
- a reviewed Node 22 Netlify/Next.js production build.

## 2. Prerequisites

### Stable commands

`package.json` must expose:

```bash
npm run lint
npm run typecheck
npm test
npm run test:e2e
npm run test:a11y
npm run build
```

All jobs install exactly from the lockfile:

```bash
npm ci --ignore-scripts
```

Declare Node 22 in project metadata, Actions, and Netlify. Document a reviewed
exception before enabling any dependency install script.

Fixtures must cover every payload serializer; Wi-Fi escaping; vCard line
formatting; Unicode; empty/oversized/invalid fields; error-correction levels;
quiet-zone and contrast warnings; dot/corner styles; transparent and opaque
logos; PNG/SVG parity; and decoding exported codes back to the expected
payload. Warning tests demonstrate heuristics, not a false scan guarantee.

### Platform prerequisites

- GitHub Actions with read-only default `GITHUB_TOKEN` permissions.
- Protected `main` and a manually approved `production` environment.
- Only version tags whose commits are on protected `main` may deploy.
- Netlify Git integration with deploy previews enabled and production
  auto-publish from `main` disabled.
- GitHub secret scanning and push protection enabled where available.
- DNS/TLS for `qr.alexjungean.com` configured only after the first approved
  production deploy is ready.

### GitHub Actions runtime baseline (August 2026)

Before activating any workflow, verify the current official action release and
confirm its `action.yml` uses `runs.using: node24`. The minimum approved baseline
at the date of this guide is:

- `actions/checkout@v7`;
- `actions/setup-node@v7` for Node workflows;
- `astral-sh/setup-uv@v10` for Python/uv workflows, when applicable;
- `gitleaks/gitleaks-action@v3` for Gitleaks, when applicable.

The `node-version` input selects the application runtime and is independent from
the action's internal Node 24 runtime. Do not copy older Node 20 action majors or
use `ACTIONS_ALLOW_USE_UNSECURE_NODE_VERSION`. Configure Dependabot for
`github-actions` updates after the workflow is activated.

---

## 3. Intended workflow files, jobs, and triggers

Job display names below are stable branch-protection interfaces.

### `.github/workflows/ci.yml`

**Triggers:** `pull_request`, pushes to `main`, and `workflow_dispatch`.

Use Node 22, npm caching keyed by `package-lock.json`, and a fresh locked
install per independent job.

- `CI / lint`

  ```bash
  npm run lint
  ```

- `CI / typecheck`

  ```bash
  npm run typecheck
  ```

- `CI / unit`

  ```bash
  npm test
  ```

- `CI / build`

  ```bash
  npm run build
  ```

- `CI / e2e`

  ```bash
  npm run build
  npm run test:e2e
  ```

- `CI / accessibility`

  ```bash
  npm run build
  npm run test:a11y
  ```

Run Chromium on pull requests and Firefox/WebKit on protected `main` and
release tags, expanding to all pull requests when practical.

QR-specific release blockers:

- each serializer emits the documented standards-compatible payload;
- Wi-Fi escaping and vCard line endings/encoding pass golden tests;
- preview, PNG, and SVG encode the same payload and selected styling;
- a separate decoder reads representative generated exports;
- quiet zone, contrast, and logo-coverage warnings are visible and do not claim
  guaranteed success/failure;
- payloads and logos remain local and disappear on reset/navigation as
  designed; and
- keyboard/mobile users can create, inspect, and export a code.

### `.github/workflows/security.yml`

**Triggers:** `pull_request`, pushes to `main`, weekly `schedule`, and
`workflow_dispatch`.

- `Security / dependency-review` — review lockfile changes and run
  `npm audit --audit-level=high` on `main`, schedule, and release.
- `Security / codeql` — JavaScript/TypeScript CodeQL.
- `Security / secret-scan` — redacted Gitleaks pull-request scan and scheduled
  full-tree scan.
- `Security / privacy-boundary` — Playwright network assertion rejecting QR
  payloads, logos, payload-derived fingerprints, or unapproved third-party
  requests.
- `Security / export-safety` — exercise hostile text/URL/vCard/Wi-Fi values and
  verify generated SVG is safely serialized, downloaded with the intended
  content type, and never injected as executable markup.

Configure Dependabot weekly for npm and GitHub Actions. Pin actions to reviewed
commit SHAs. Manually review QR/SVG/canvas/image, Next.js, and Netlify adapter
updates.

### Netlify deploy previews

Netlify creates a preview for every non-draft pull request using:

```bash
npm ci --ignore-scripts && npm run build
```

Record the exact provider status context before branch protection. The intended
label is `Netlify / Deploy Preview`; use the observed context if different.
Preview builds receive no production-only secret.

### `.github/workflows/release.yml`

**Triggers:** version tags matching `v*` and `workflow_dispatch` for dry runs.

1. `Release / verify` repeats lint, typecheck, unit, build, all-browser E2E,
   accessibility, dependency audit, privacy, export-safety, and decode checks.
   It validates tag/version/changelog consistency and protected-main ancestry.
2. `Release / deploy-production` enters `production` after approval and uses
   the Netlify CLI pinned in `devDependencies`:

   ```bash
   npx netlify deploy --build --prod --message "${GITHUB_REF_NAME}"
   ```

3. `Release / smoke-production` checks canonical HTTPS, redirects, security
   headers, footer, one payload per serializer, PNG/SVG export/decode, warnings,
   console/network errors, and no payload/logo upload.

Production auto-publish from `main` stays disabled.

## 4. Exact staged implementation checklist

### Stage A — create the testable application

- [ ] Scaffold Next.js App Router + TypeScript with Node 22.
- [ ] Add and commit `package.json` and `package-lock.json`.
- [ ] Add the six stable scripts above.
- [ ] Implement typed serializers independently from presentation controls.
- [ ] Configure Vitest and Playwright with deterministic payload/logo fixtures.
- [ ] Add golden serializer tests, including Wi-Fi escaping and vCard format.
- [ ] Add PNG/SVG parity and independent decode tests.
- [ ] Add hostile SVG/export safety tests.
- [ ] Add browser network interception proving payloads/logos remain local.
- [ ] Add complete E2E and automated accessibility coverage.
- [ ] Run every command and Netlify build locally in WSL.

### Stage B — add non-deploying workflows

- [ ] Add `ci.yml` and `security.yml` with minimal permissions.
- [ ] Pin actions by commit SHA and cancel superseded pull-request runs.
- [ ] Run and review a redacted full-history secret scan.
- [ ] Open a test pull request and record exact context names.
- [ ] Inject lint, type, unit, decode, E2E, a11y, export, and network failures;
      confirm each blocks.
- [ ] Require checks only after each context has completed once.

### Stage C — enable previews

- [ ] Link a dedicated Netlify site.
- [ ] Confirm Node 22 and current Next.js adapter behavior.
- [ ] Enable previews and disable production auto-publish.
- [ ] Verify all payload types, PNG/SVG downloads, indexing, headers, footer,
      browsers, mobile, and keyboard-only flow.
- [ ] Confirm previews receive no production credentials.

### Stage D — enable production

- [ ] Create `production` with a required reviewer.
- [ ] Add only site-scoped Netlify credentials.
- [ ] Pin Netlify CLI and add `release.yml`.
- [ ] Dry-run release verification without deployment.
- [ ] Approve and verify the first production deploy.
- [ ] Rehearse restoring and smoking the previous immutable Netlify deploy.
- [ ] Configure DNS/TLS and canonical redirects after readiness.

## 5. Required branch protection checks

Protect `main` with pull requests, at least one approval, stale-approval
dismissal, resolved conversations, linear history, and no force pushes or
deletions.

Required checks:

- `CI / lint`
- `CI / typecheck`
- `CI / unit`
- `CI / build`
- `CI / e2e`
- `CI / accessibility`
- `Security / dependency-review`
- `Security / codeql`
- `Security / secret-scan`
- `Security / privacy-boundary`
- `Security / export-safety`
- the confirmed Netlify deploy-preview context

Release jobs are tag/environment gates.

## 6. Dependency, security, and secret scanning

- Require and review `package-lock.json`; fail manifest/lock drift.
- Run dependency review for each lockfile change and `npm audit` weekly and on
  release.
- Treat QR encoding/decoding, SVG/canvas/image, file download, Next.js, and
  Netlify adapter updates as high-review.
- Run JavaScript/TypeScript CodeQL and redacted Gitleaks; enable push
  protection.
- Test untrusted values at every serializer/export boundary and prohibit raw
  SVG/HTML insertion from user data.
- Ensure analytics/error reporting never receives payloads, logos, generated
  images, or payload-derived fingerprints.
- Verify CSP and no unapproved third-party calls on the generator route.

## 7. Deployment environments and approvals

| Environment | Purpose | Approval |
|-------------|---------|----------|
| Local WSL | Development and local QR/export tests | Developer |
| Netlify Deploy Preview | Pull-request review | Automatic; no production secrets |
| `production` | `qr.alexjungean.com` | Manual maintainer approval from protected tag |

Static-code MVP does not use Supabase or R2.

## 8. Secrets and credentials inventory

Record names only, never values.

| Name | Stored in | Scope |
|------|-----------|-------|
| `GITHUB_TOKEN` | GitHub-provided | Read-only CI; narrowly expanded only for approved release metadata |
| `NETLIFY_AUTH_TOKEN` | GitHub `production` secret | Deploy this Netlify site only |
| `NETLIFY_SITE_ID` | GitHub `production` variable/secret | QRMint site identifier |

Do not provision unused Supabase, R2, dynamic-destination, logo-storage, or QR
service credentials. Public URL and limits are configuration, not secrets.

## 9. Release and rollback procedure

### Release

1. Merge a reviewed pull request with required checks and preview green.
2. Update version/changelog and run the all-browser payload/export matrix.
3. Create an annotated unique `vX.Y.Z` tag on protected `main`.
4. Let release verification complete.
5. Approve production deployment.
6. Require production smoke before publishing notes.
7. Record tag, commit, Netlify deploy ID, Node/npm/lockfile versions, serializer
   set, test summary, and known limitations.

Never move or reuse a failed tag.

### Rollback

Publish the last known-good immutable deploy from Netlify Deploys, rerun payload
and export/decode smoke tests, then revert the faulty change through a pull
request and issue a patch release. Do not mutate an existing tagged deploy.

## 10. First-run validation checklist

- [ ] Node 22 and locked install are used in every job.
- [ ] Exact required check names appear on a test pull request.
- [ ] Fork pull requests receive no production secret.
- [ ] Lint, type, unit, build, E2E, a11y, privacy, and export failures block.
- [ ] Each serializer's expected payload decodes from PNG and SVG.
- [ ] Hostile SVG/text fixtures do not execute or break export.
- [ ] Payload/logo network egress is detected and fails.
- [ ] Netlify preview receives no production credential.
- [ ] Push to `main` cannot publish production.
- [ ] Release deployment pauses for approval and production smoke passes.
- [ ] Previous Netlify deployment can be republished and verified.

## 11. Maintenance ownership

The repository maintainer owns branch rules, workflow/action pins, Node/npm,
Netlify access, releases, and quarterly credential review. The QR domain owner
owns serializer standards, decode fixtures, and warning heuristics. The design
owner reviews accessibility, mobile, and keyboard acceptance.

Triage security updates weekly, review actions/adapter behavior monthly, rerun
payload/export compatibility every release, and rehearse rollback after
deployment changes. Never turn heuristic warnings into scan guarantees.

## Final activation guard

**Do not activate yet.** First create the Next.js/TypeScript source scaffold,
package manifest and lockfile, serializers, test configurations, and real
lint, typecheck, unit, E2E, accessibility, build, decode/export-safety, and
privacy-boundary tests. No workflow or production deployment should precede
those prerequisites.

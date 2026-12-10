# Architecture Health Checker for Sitecore

An independent, open-source, read-only architecture assessment toolkit for Sitecore Content SDK 2.x / Next.js applications. Not an official Sitecore product or certification.

## Why

An architecture review starts with evidence, not a score. This CLI helps identify configuration and security signals and prompts reviewers to investigate areas that require human judgment. No tenant, credentials, external API, AI service or runtime dependencies are required.

## Quick start

Requires Node.js 22+ and optionally Git (for tracked environment checks). From the extracted or cloned repository:

```sh
npm ci --ignore-scripts --no-audit --no-fund
npm test
npm run scan -- examples/review-project
npm run scan -- examples/review-project --format html --output health-report.html
```

Scan your application root (not the monorepo root):

```sh
node src/cli.js scan "../my-sitecore-app" --format json
node src/cli.js scan "../my-sitecore-app" --fail-on critical
```

Optional local installation: `npm link`, then `sitecore-architecture-health-checker scan .`. The npm package is not published as part of this release.

## Rules and reports

15 rules across security, architecture, performance, SEO, quality and DevOps. Console, JSON and standalone HTML output. Findings contain relative paths, not source excerpts or credential values. Reports can still expose filenames and architecture information: review before sharing. Output files must be new; the scanner does not execute target code or change target files unless you explicitly choose an output path there.

Statuses: passed (specific evidence check only), failed (potential finding), manual-review, not-applicable. See [rule catalog](docs/rules.md), [architecture](docs/architecture.md), and [scoring](docs/scoring-methodology.md).

Exit codes: 0 completed, 1 failed rule meets `--fail-on` threshold, 2 invalid input or incomplete scan. Default threshold is none. Manual review does not trigger the gate. Example fixtures are synthetic and are not runnable Sitecore apps.

## Scope and limitations

Only app roots declaring `@sitecore-content-sdk/nextjs` 2.x (exact/caret/tilde) and Next.js are supported. No actual installed-version resolution, semantic code analysis, runtime checks, secret validation, vulnerability database, or XP/XM support. Heuristics can miss issues or produce false positives. The score excludes manual review and is not a measure of overall architecture quality. Git is optional; without a usable index, SEC-002 requires manual review. Scan limits: 10,000 eligible files, 512 KB per file, 30 MB total. Symlinks and common generated folders are skipped. Use only on projects you are authorized to assess.

## Contribute

See [CONTRIBUTING.md](CONTRIBUTING.md). MIT license. Maintained by Shatrughna Kumar; [technical blog](https://www.shatrughnakumar.com/).

## Disclaimer

This project is an independent, community-driven, open-source contribution developed and maintained by Shatrughna Kumar.

It is not affiliated with, endorsed, sponsored, or officially supported by Sitecore.

Sitecore® and its associated product names are trademarks of their respective owners and are used solely to identify platform compatibility.

The assessment rules are intended to assist technical reviews and do not constitute an official Sitecore architecture assessment, security audit, certification, or guarantee of compliance.

Users are responsible for validating all findings within their own project context.

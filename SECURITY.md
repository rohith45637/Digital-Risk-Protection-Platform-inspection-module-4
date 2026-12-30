# Security Policy

## Reporting a Vulnerability

If you discover a security vulnerability in **Digital Risk Protection Platform — Module 4 Frontend** (`Digital-Risk-Protection-Platform-inspection-module-4`), please report it privately via email rather than opening a public issue.

- **Contact:** [rohiithsaravanakumar@gmail.com](mailto:rohiithsaravanakumar@gmail.com)
- **Repository:** `https://github.com/rohith45637/Digital-Risk-Protection-Platform-inspection-module-4`

Please include:
1. Affected component, route, or adapter (`src/pages/`, `src/services/`, `src/adapters/`).
2. Steps to reproduce and impact assessment.

## Frontend Security Notes

- **No Secrets in Client Bundles:** Never store API keys or backend credentials in Vite client environment variables (`VITE_*`) or committed `.env` files.
- **Dependency Hygiene:** Keep `node_modules/` and `dist/` untracked and rely on `package-lock.json` with automated Dependabot updates.

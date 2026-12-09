# Security & Public Data Hygiene Policy

## Strict Ban on Confidential Operational Data in Issues / PRs
When opening a GitHub Issue, Discussion, or Pull Request in this repository:
1. **NEVER paste real unpublished airline slot telexes, private aircraft tail schedules, internal airport capacity tables, or employer-confidential documents.**
2. Replace all flight numbers, tail registrations, and reference IDs with **synthetic placeholders** (e.g., `XX101`, `N900ZZ`, `/REF-DEMO-01`, station `AAA`) before posting.
3. **NEVER commit `.env` files, API keys, Excel operational sheets (`.xlsx`), or internal PDFs.**

## Reporting a Vulnerability
If you discover a security issue (such as a ReDoS regular-expression edge case on malformed input), please report it privately via GitHub Security Advisories rather than posting an exploit payload in a public issue.

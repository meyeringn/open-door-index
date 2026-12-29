# Changelog

Notable changes to this project. The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and each version matches a tag on [GitHub Releases](https://github.com/meyeringn/open-door-index/releases).

## [Unreleased]

- Pin every GitHub Action to an exact commit, add an OpenSSF Scorecard check, a standard row of README badges, and this changelog.
- Spanish: the whole index at `/es/`, including every finding, "Sus derechos", the access paragraph, the checklist, and the tip form. It works without JavaScript, like the English page. Tests fail if any English text has no Spanish, or if a number, date, or address differs between the two.

## [v1.2.0] - 2026-12-11

Open Door Index is a non-partisan, evidence-based scorecard of whether Disabled Philadelphians can actually take part in public meetings

Live: https://meyeringn.github.io/open-door-index/

Changes merged through pull requests:

- Claude vibe-coding best practices, accessibility fixes, and Philly stoops (#1, 2026-11-19)
- Redesign: a Philadelphia block and a public broadside (data unchanged) + accessibility fixes (#2, 2026-11-25)
- Launch readiness: re-checked data, findings in the page, link checks, axe in CI (#3, 2026-11-25)
- Disclaimer and checklist wording; confirm Zoning Board agenda format (#4, 2026-11-25)
- README: lead with the share card (#6, 2026-12-08)
- Check sources daily and watch them for changes (#7, 2026-12-09)
- Add CITATION.cff (Cite this repository button, Zenodo-ready) (#8, 2026-12-10)
- Update GitHub Actions versions (Dependabot) (#5, 2026-12-10)

Earlier work was committed straight to main; the commit history has every change. Corrections to findings or data are logged in CORRECTIONS.md. Known accessibility issues are tracked in ACCESSIBILITY.md.

Cite it

Use Cite this repository on the repo page (from CITATION.cff).

[Unreleased]: https://github.com/meyeringn/open-door-index/compare/v1.2.0...HEAD
[v1.2.0]: https://github.com/meyeringn/open-door-index/releases/tag/v1.2.0

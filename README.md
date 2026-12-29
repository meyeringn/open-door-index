# Open Door Index

[![Tests and accessibility](https://github.com/meyeringn/open-door-index/actions/workflows/validate.yml/badge.svg)](https://github.com/meyeringn/open-door-index/actions/workflows/validate.yml) [![OpenSSF Scorecard](https://api.scorecard.dev/projects/github.com/meyeringn/open-door-index/badge)](https://scorecard.dev/viewer/?uri=github.com/meyeringn/open-door-index) [![License](https://img.shields.io/github/license/meyeringn/open-door-index)](LICENSE) [![Latest release](https://img.shields.io/github/v/release/meyeringn/open-door-index?label=release)](https://github.com/meyeringn/open-door-index/releases/latest)

[![Open Door Index: Can every Philadelphian get in the room? Eleven rowhouse doors, one per public body, each open as wide as its count of nine access practices met.](og-image.png)](https://meyeringn.github.io/open-door-index/)

**Can every Philadelphian get in the room?** A nonpartisan, evidence-based scorecard of whether Disabled Philadelphians can take part in public meetings of City Council and ten city boards and commissions.

🌐 **Live index:** https://meyeringn.github.io/open-door-index/ · **En español:** https://meyeringn.github.io/open-door-index/es/

**Data last verified:** November 2026

---

## Why it exists

Public meetings are where Philadelphia decides things. If a Deaf resident can't get an interpreter, a wheelchair user can't find out whether the room is step-free, or someone who can't leave home can't speak remotely, they're shut out of those decisions. Most of these barriers are cheap to fix, and the first step is simply writing down how to take part.

## What it checks

Each body is checked against nine access practices, using only what it publishes about its own meetings:

1. Agenda posted at least 24 hours ahead
2. Remote live participation, by video or phone
3. Written comment accepted
4. Live captions
5. ASL interpretation on request
6. An accommodation contact published for meetings
7. Venue accessibility described
8. Recordings archived for the public
9. Agenda in readable text

Each finding is marked **Met**, **Partial**, **Not found**, or **Not yet audited**, with the source and the date it was checked. Scores are counts ("5 of 9"), not grades.

## What we found (November 2026)

- No body documents live captioning.
- One body, City Council, documents how to get an ASL interpreter.
- No body describes whether its meeting room is accessible.
- Five bodies let residents speak live from home.

## Bodies covered

City Council, Board of Education, City Planning Commission, Zoning Board of Adjustment, Board of Ethics, City Commissioners, Historical Commission, Art Commission, Civil Service Commission, Board of License & Inspection Review, and the Mayor's Commission on People with Disabilities. The SEPTA Board is regional and not included.

## Also inside

- **Your rights at a public meeting:** the Sunshine Act's 24-hour agenda rule (including October 2026's SB 1150) and how to request an accommodation
- **The Open Door standard:** a fill-in-the-blank access paragraph any board can paste onto its agendas
- **A field checklist** for local documenters, journalists, and residents who attend meetings
- **Printable report cards** for each body, and the full dataset as CSV

## Disclosure

Built by Nico Meyering, who chairs the Mayor's Commission on People with Disabilities. That Commission was scored first, with the same rules as everyone else. This is an independent project, not affiliated with or endorsed by the City of Philadelphia or any body listed.

## Corrections

Every correction is checked and dated before it changes a score, and every change is listed in the [corrections log](CORRECTIONS.md). Use the tip form on the site, [open an issue](https://github.com/meyeringn/open-door-index/issues/new/choose), or email meyeringn@gmail.com.

## Use the data

The full dataset is free to reuse under [CC BY 4.0](LICENSE-DATA.md) (credit Open Door Index), one row per body and practice, with the status, finding, sources, and the date it was checked. The JSON also gives each source's nearest Internet Archive copy:

- [data/open-door-index.csv](data/open-door-index.csv)
- [data/open-door-index.json](data/open-door-index.json)

## Tech and accessibility

Plain HTML, CSS, and JavaScript; `index.html` works straight from disk. Every finding is written into `index.html` itself, so the scorecard reads without JavaScript and search engines, link previews, and the Internet Archive see it too. No account, no tracking of anything you type; page visits are counted anonymously with GoatCounter. Built to WCAG 2.2 AA; see the [accessibility statement](ACCESSIBILITY.md).

| Path | What it holds |
| --- | --- |
| `data/bodies.js` | Every finding, source, and check date (the single source of truth) |
| `js/render.js` | The page's markup, shared by the browser and the build |
| `js/app.js` | Sorting, filtering, printing, the tip form, and the door animation |
| `data/open-door-index.csv`, `.json` | Downloads, generated by `npm run build:data` (which also writes the findings into `index.html`) |
| `tests/validate.mjs` | Checks sources, dates, README stats, language, and contrast (`npm test`) |
| `tests/smoke.py` | Offline browser test and axe-core WCAG scan at 1280px, 390px, and 320px, plus a no-JavaScript check (`npm run test:browser`) |
| `scripts/check-links.mjs` | Checks every source still opens and asks the Internet Archive to save each one (`npm run check:links`, daily in Actions, archiving on Mondays) |
| `scripts/watch-sources.mjs` | Saves the readable text of every source and opens a `source-changed` issue when one changes (`npm run watch:sources`, daily in Actions; snapshots live on the `source-watch` branch) |
| `CORRECTIONS.md` | Every change to a finding, score, or method |
| `docs/DESIGN.md` | Design decisions |
| `CLAUDE.md`, `.claude/` | Project rules, a correction skill, and an accessibility reviewer for building with Claude |

Every pull request runs both tests in GitHub Actions. Every source is checked daily and archived every Monday. A daily source watch opens an issue when a city page changes, so a person can re-read it. The robot never changes a finding or the "checked" date; those move only when a person re-verifies.

## License

Code: [MIT](LICENSE). Data: [CC BY 4.0](LICENSE-DATA.md).

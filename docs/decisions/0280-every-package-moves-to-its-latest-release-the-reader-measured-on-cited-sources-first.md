# 0280. Every package moves to its latest release, the reader measured on cited sources first

Every dependency of the backend, the frontend and the two ETL packages moves to its latest release,
majors included. The reader's libraries (trafilatura 2.4.0, pypdf 7.3.1, lxml 6.2.1) change the
text the QUOTES gate and the nightly re-verification match quotes in, so the new reader was first
run over the same fetched copies of 168 cited sources as the reader in production. It finds
1,521 of the 1,522 stored quotes the production reader finds there. A molecule scene now ends its
3Dmol.js viewer itself.

Date: 2026-12-12. Status: accepted (the owner asked for every package's dependencies to be upgraded,
2026-12-12). It supersedes the versions in item 13 of
[decision 0007](0007-web-search-and-fetcher.md) and the pypdf floor in item 1 of
[decision 0272](0272-a-pdf-whose-text-layer-reads-as-noise-is-refused-and-a-symbol-font-s-codes-are-read-as-its-letters.md).

| For | Read |
|---|---|
| The reader and the sandbox it runs in | [decision 0007](0007-web-search-and-fetcher.md) |
| One reader for the gate, the upkeep and curation | [decision 0273](0273-one-reader-for-the-gate-the-upkeep-and-curation-an-escaped-pipe-matches-and-one-reading-fails-no-source-whole.md) |
| The 3Dmol.js adapter | [decision 0049](0049-matter-and-expert-renderers.md) |
| Every decision, by group | [README.md](README.md) |

## Context

- **The owner asked for every package's dependencies to be upgraded.** The packages are `backend`
  (uv, locked), `frontend` (npm, locked), `etl/crafts` and `etl/geo` (floors only); `tools` has no
  dependencies of its own.
- **The reader decides what a quote is matched against.** trafilatura 2.4.0 replaces its jusText
  fallback with one of its own, revises the fallback cascade and fixes extraction in many places;
  pypdf 7.3.1 and lxml 6.2.1 change too. A stored quote was taken from the old reader's text, and a
  quote the new text does not hold fails at its next nightly re-read, which holds its fact once every
  quote fails.
- **3Dmol.js 3.0 destroys a viewer on its own** on the next timer task after its container leaves
  the document, and framer-motion 15 writes SVG values as styles and mounts `opacity: 0` as 0.001.

## Decision

1. **Every package at its latest release.** The backend lock is upgraded and every floor in
   `backend/pyproject.toml` raised to the version locked; the frontend's ranges and exact pins move
   to the latest releases and its lock is refreshed with every transitive package; the ETL floors
   rise to the newest releases their Python resolves. The monograph kit's vendored scripts
   (`frontend/public/monographs/kit/vendor`) are not packages and stay as they are, since the approved
   page and the parity reference draw with them.
2. **The reader measured before the release.** On the production box, 200 sources with a passing
   quote, drawn by `sha256("reader-measure:" + id)`, were fetched once with the fetcher's user agent
   and robots.txt; 168 answered with a page (126 HTML, 36 PDF, 6 plain or unlabelled). The production
   environment and one built from the new lock each ran `fetcher.extract.extract` and
   `upkeep_quotes.quote_verdicts` over the same bytes:
   - no page changed between read and refused;
   - 154 of 161 texts have the same length, 7 differ by 1 to 50 characters (5 of them PDFs);
   - 1,522 quotes found against 1,521, and 73 not found against 74: one quote changed, none of
     them in an HTML page.

   The one quote was taken from an OCR text layer in which pypdf 7.2.0 ran words together
   ("unseasonedwood", "chiefstumblingblock"); pypdf 7.3.1 reads the spaces, so the quote is no
   longer in the text word for word.
3. **A molecule scene ends its viewer.** The viewer is made with `autoDestroy: false`, and the
   scene's dispose calls `destroy()` after `clear()`, so 3Dmol.js never destroys a viewer under a
   dispose that still calls it.

## Consequences

- About one stored quote in 1,500, mostly in OCR text layers that pypdf 7.2.0 read with missing
  spaces, can fail at its source's next nightly re-read. Its fact is held only when every quote
  fails, and becomes a repair task; a quote re-taken from the new text passes.
- The SUPPORT gate, DUPLICATE and NOVELTY see the same quotes, so they are unaffected.
- The next Dependabot run starts from these versions.

## How this is kept true

Backend checks, Frontend checks, Geo ETL, Craft data, Hygiene and the README check run on the pull
request; the parity, post-deploy and MCP client checks after the release; the nightly upkeep reports
the quotes that fail.

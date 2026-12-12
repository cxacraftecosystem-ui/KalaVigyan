# 0272. A PDF whose text layer reads as noise is refused, and a symbol font's codes are read as its letters

The reader never hands back a PDF's text layer as text when it reads as noise. pypdf is raised to
7.2.0, whose fonts take their `/Differences` over the encoding built into the font program, which
reads every Handbook of Mineralogy sheet. A text layer whose words are a symbol font's private codes
(U+F020 to U+F0FF) is read as their Windows-1252 characters when that makes it text. Any other text
layer that still reads as noise is refused, `PARSE_FAILED`, with a detail saying so. No second
extraction engine is added.

Date: 2026-12-04. Status: accepted (the lead's lane brief `fix/pdf-garbled-text`, 2026-12-04, on the
research lanes' finding that day; its pypdf floor superseded by
[decision 0280](0280-every-package-moves-to-its-latest-release-the-reader-measured-on-cited-sources-first.md)). It amends [decision 0007](0007-web-search-and-fetcher.md) (what the
fetcher returns for a PDF) and [decision 0260](0260-research-reads-more-and-readers-see-more-the-research-and-source-limits-are-lifted.md)
(a supplied PDF's text). The contracts are `docs/contracts/research.md` (the fetcher),
`docs/contracts/knowledge-writes.md` (a supplied source's file) and `docs/contracts/curation.md`
(curation's reader). No migration.

| For | Read |
|---|---|
| The fetcher, its caps and its refusals | [decision 0007](0007-web-search-and-fetcher.md) |
| A supplied PDF and its scanned pages | [decision 0260](0260-research-reads-more-and-readers-see-more-the-research-and-source-limits-are-lifted.md) |
| A lone surrogate in a PDF's text layer | [decision 0263](0263-a-lone-surrogate-reads-as-the-replacement-character-and-a-table-row-holding-a-list-is-read-line-by-line.md) |
| Every decision, by group | [README.md](README.md) |

## Context

- **Two sources read as a cipher.** `read_source` gave every Handbook of Mineralogy PDF (for example
  `https://www.handbookofmineralogy.org/pdfs/calcite.pdf`) as "Nalcite NaNO3 ... Nrystal Hata) 8ix.Ton.lI
  Point nroupL", and `robertfcook.org`'s copy of Broz, Cook and Whitney 2006
  (`https://robertfcook.org/wp-content/uploads/2023/06/broz_2006_ammin_mohs_het.pdf`) as private-use
  characters. No quote could match either, so no fact could be taken from them.
- **What each engine yields, measured on 2026-12-04.** The calcite sheet's fonts are TeX Type 1
  subsets with `/BaseEncoding /MacRomanEncoding` and `/Differences` and no `/ToUnicode`. pypdf 7.1.1
  (the locked version) reads codes by the encoding built into the font program over the
  `/Differences`, giving the cipher; pypdf 7.2.0, pdfminer.six 20260107 and PyMuPDF all read
  "Calcite CaCO3 ... Crystal Data: Hexagonal. Point Group: 3 2/m." The Broz PDF's TrueType fonts carry
  a `/ToUnicode` that maps every code to U+F000 plus the code, the convention of a symbol font's
  (3,0) table; pypdf 7.1.1 and 7.2.0, pdfminer.six and PyMuPDF all give those private-use characters.
  Read as Windows-1252 they are the paper's text, "The Mohs scale has been a part of geoscience
  research and teaching for nearly two centuries", save a second subset font's few glyphs (the fi and
  fl ligatures, the title) whose codes name nothing.

## Decision

1. **pypdf 7.2.0.** The floor in `backend/pyproject.toml` is raised and the lock moved to 7.2.0, the
   release that applies a font's `/Differences` over its program's built-in encoding when an
   `/Encoding` with a `/BaseEncoding` is given. It is the owner's latest-stable rule as well as the
   fix; dependabot's group bump (#272) carries the same version.
2. **Noise is measured, not guessed at.** `research/legible_text.noise_share(text)` splits the text
   at white space and a symbol font's spaces, drops the marks at each token's edges, and counts the
   share of tokens that are neither a word (letters and combining marks of any script, ZWJ and ZWNJ
   kept, joined by hyphens, apostrophes or slashes, a dot inside only before a capital or a single
   letter, as in initials), a number (with its sign, separators, ± and a unit of up to three letters)
   nor an element formula (`research/quotes.FORMULA`, with a leading coefficient, a hydrate's dot and
   a charge). Under 50 such tokens it does not judge. At 0.2 or more the text reads as noise. Measured
   on the garbled calcite sheet it is 0.32; on 18 clean PDFs the research lanes read (English
   articles and reports, a Japanese paper, a list of craftspeople's addresses, reference lists, the
   calcite sheet as pypdf 7.2.0 reads it) it is at most 0.084; on the same 18 put through a subset
   font's sequential codes it is 0.49 to 0.92.
   Hindi, a table of oxides and formulae measure 0. Rejected: the share of words in an English word
   list, which falls as low for Indian names, places, craft terms, romanised Hindi and every other
   language as for a cipher, so it would refuse sources that read well.
3. **A symbol font's codes are read.** When a text reads as noise and has codes U+F020 to U+F0FF, each
   is read as the Windows-1252 character of its low byte (a byte that code page leaves undefined stays
   as it was), and the result is kept if it no longer reads as noise. Clean text with a few such codes
   (a Symbol font's Greek letters, Wingdings bullets) is not changed.
4. **Noise is refused plainly.** `research/legible_text.legible_text(text)` returns the text, its read
   form, or `None`. The fetcher's `pdf_text` refuses `None` as `PARSE_FAILED` with the detail "the text
   layer reads as noise because its fonts map letters to other glyphs, so no quote can be matched in
   it; read another copy of the source or supply its text", which `read_source` shows as the reason
   the source is unread; curation's reader then tries the archive copy. A supplied PDF's text passes
   through the same function and is refused as `InvalidInput` asking for its passages as text; it is
   not sent to the scan reader, which reads pictures embedded in a page and finds none in a PDF of
   vector text.
5. **No second engine.** Rejected: pdfminer.six as a second extraction. On both PDFs it gives what
   pypdf 7.2.0 gives, so it would add a dependency and a second parser in the sandbox for no text
   gained. PyMuPDF is AGPL and is not a dependency. pypdf's layout mode decodes through the same fonts.

## Consequences

- The Handbook of Mineralogy sheets read as their text, and Broz, Cook and Whitney 2006 reads as its
  text but for the ligatures fi and fl and its title, so a quote that avoids those words matches.
- A cipher that maps letters to letters only (no marks, digits or private codes inside its words)
  measures as text and is not caught; none has been met. A text layer that is noise on a few pages of
  a long document passes as a whole, its noisy pages simply never matching a quote.
- OCR stays out of the fetcher, which has no model access; a source refused as noise is read from
  another copy or supplied as text.

## How this record is kept true

It is not edited after acceptance except to mark it superseded: a later choice is a new record that
names this one, and the table above links the two both ways. It records the choice as taken on
2026-12-04; what the code does today is in [ARCHITECTURE.md](../ARCHITECTURE.md) and the
[contracts](../contracts/README.md). Its rules are tested by
`backend/tests/research/test_legible_text.py`, `backend/tests/fetcher/test_pdf_legibility.py` and
`backend/tests/research/test_supplied_files.py`, with the garbled calcite sheet's text as pypdf 7.1.1
read it and the Broz paper's opening as its symbol font's codes in `backend/tests/fetcher/fixtures/`.

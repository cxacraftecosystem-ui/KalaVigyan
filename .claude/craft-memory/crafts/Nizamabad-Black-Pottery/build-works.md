# Nizamabad Black Pottery, works lane: build notes

Lane `nbp-works`, 2026-12-10, worktree `C:/dev/IIT/kvb-nbp-works`, branch `craft-lane/nbp-works`. Research in `research-works.md`.

## The count

Masthead before: "Drawn from 116 sources, and 31 from kin monographs counted apart" (Bamboo Root Carving's 116). After the stitch: **"Drawn from 122 sources, and 31 from kin monographs counted apart"**, reliability 21 A, 79 B, 22 C. Six new works of the page's own, each A or B on the page; their classes and titles are in the memory's `source-classes.json` and `source-titles.json`.

## Where each new fact lives (told once)

- **Ch. 13, Fig. documents** (`fig-documents`): five new cards, each its document's own sentence: 1905 (the Industrial Conference's report, `26f18db1`, after the 1905 certificate), 1922 (The Asiatic Review on the British Industries Fair, `c966cd7c`), 1934 (the Industries Reorganization Committee's difficulties, `e6bf8517`, with a link to Fig. roads-to-buyers for its value), 1942 (the Das paper as the American Ceramic Society abstracted it, `ae51e53f`), 1963 (Kamaladevi Chattopadhyaya, `dd8d804d`). The figure's `data-facts` lists them.
  - The timeline strip gains dots at 1922, 1934, 1942 and 1963; the hatched "none, 1912 to 1956" gap is gone (the record now has documents there), and the second gap becomes "none, 1964 to 1988" (x 612.7, width 109.8). The title and the strip's `<title>` say so: "a fair, a committee and a paper to 1942, two books".
- **Ch. 13, the lede's second paragraph**: `9dbdbbef` (fine NBPW sherds from the mound at Ghosi, Azamgarh district) after the Times of India's line that NBPW sites have been found in Nizamabad's region: a government record for a press line.
- **Ch. 14, Fig. roads-to-buyers, "Then: pedlars, merchants and Europe"**: `453e3126` (the committee's few thousand rupees for Khurja, Nizamabad and Chunar together), after the 1883 Rs. 820, the 1895 Rs. 600 and the 1908 pedlars. Its `data-facts` lists it. The notes flow in balanced columns (`.fig-notes`), so one more sentence keeps them even.

No figure redrawn, no picture added, no person named but the authors of books (Kamaladevi Chattopadhyaya) and none of a maker.

## The quick render

- **48513378692** on `3bd4aac8` (page `281b53df68646d7b`): every hard gate passes: 109 figures, 862 of 862 sentences cited, 153 sources (122 of its own), no console error, no overflow, accessibility clean at 360 light, 360 dark and 1440 light, first load 1.54 MB. Checks as they were on wheel2's last render (48502464520): blank columns 0, small labels 0, small targets 0, thin dark strokes 0, told twice 5 (the same five masthead retellings, `d21e6e77`, `c3e06062`, `98c4bb03`, `ab7b2a60`, `56c5ab09`).

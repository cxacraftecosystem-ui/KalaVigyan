# Fix round 1, lane fire: notes

Lane fire owns the masthead, chapters 1 (the answer), 8 (the sealed fire), 9 (why black), 10 (silver without silver) and 11 (metal on the shelf). Worktree `C:/dev/IIT/kvb-nbp-fire`, branch `craft-lane/nbp-fire`. Merged `deploy/craft/Nizamabad-Black-Pottery` at b07391e1 (the wheel lane's traced vase) before the first edit to a vase. Research log: `research-fix1-fire.md`.

## Defects

| Defect | What was done |
|---|---|
| D10 Fig. 1's red | The open-fired vase is now hatched in red ochre (`--dye-red-ochre` over the clay token), labelled "Fired open, reddish brown", the key saying no Nizamabad pot fired open is photographed so no colour is sampled. The figure rests open (`data-state="open"`, "Let the air in" pressed), so the reader's act seals it to black. The red is now cited: a new note "Black, or reddish brown" (the United Provinces' Commercial Directory, 1941: red-brown ware fired the ordinary way, the black oiled and fired in boxes, `42ca3bc6`; Mukharji 1883, a black or red ground, `a407aef1`). |
| D27 ch. 1 opening | Opens on the Centre's written process (`cca7886a`, moved here from Fig. 33's dek; Fig. 33 now opens on `a8976548`). The iron vessel (`cd2b686a`), the airtight aanva at 600 °C, no coating (`1b919d43`) and the slip as the secret (`b0de1b0e`) are a `details.differs` after the lede, each linked to its differ-board card (kiln, temperature, red). |
| D97 masthead | Save and Cite this answer (`fig-mast-act`, Bamboo's pattern, its own script). The picture is recropped from the 4000 px original (`Debajyoti/.../BLACK POTTERY.jpg`) to the vases: the bag and most of the striped cloth are gone; 960 × 913. |
| D7 Fig. 37 | Retitled "One second of a fired black plate flicked with a finger: a ring, not the potters' test". A boxed line above the drawing says plainly what the clip is and is not. The two drawn vases and the tick marks are gone (D81); the drawing is the clip's waveform computed from the sound (150 peak slices), labelled "computed from the sound", with a 0–1.0 s axis. The player loads metadata, so it shows 0:01 at rest. The dek is the potters' own test (`38c3f8ff`), introduced as another thing. The barro negro note (Wikipedia) is cut. |
| D42 Fig. 35 | Redrawn as a slice of the matka's clay wall, dung cakes outside, two traced pots inside, heat filling the wall to the slider. Only cited labels; the Wikipedia (kaolinite, quartz), Digitalfire water-smoking and Keeladi notes are cut; Khavda stays a one-line label. Dek is now Ceramics Technical's "low, because closed" (`af665471`). |
| D43 Fig. 34 at 360 | The aawan's bar is broken in two with a break mark, labelled "15 days = 360 h: off this hour scale". |
| D84 573 °C told twice | Fig. 36's dunting note keeps its glossary line and links Fig. 35 for 573 °C; the two Wikipedia sentences are cut. |
| D85 | Fig. 33: the blanket is now an arch above the lid, its own layer; callout 5 points at the lid, 6 at the blanket. Fig. 38: grass (green strokes), wet clay (`--dye-mud-wet`) and old cloths (`--dye-cloth`) are distinct, with a swatch key; the "now" blanket is an arch over a visible lid. Fig. 40: "50 cm" moved right of its bar, clear of the frame. |
| D4 Fig. 38 | "a master craftsperson now uses ceramic wool": no name. |
| D22 Fig. 41 | Sealed and "air at the face", the clay body is a no-reading cross-hatch, its heading "body: depth not measured". The legend shows only the marks in view (per state). Drawing widened to 700 px. |
| D23 Fig. 42 | Seven feeders drawn as themselves (dung pellets, logs with a cake and sawdust, rice husks, straw and husk in a firing box, bark with bamboo and adusath leaves, oil drops, paddy husk with a dried leaf), each flowing into the matka; labels are short lines under each. Not traced from photographs: drawn as forms (the stills of each input are not held at a usable size). New feeder: straw and husk in firing boxes (`730f79e9`). |
| D44 Fig. 44 | No bars: a section of the sherd in fixed colours (black slip, grey core, black inner slip, pale rim), each value written on its layer; the scrape opens a notch to the grey core. The Wikipedia-free NBPW notes trimmed to one line. |
| D45 Fig. 46 | Three black tumblers with pale rims: full, full with a hatched "a problem, in time", and empty with its water pooled below ("holds no liquid"). The pentagon and tildes are replaced by a broken unfired piece with curled shavings and a black fired shard. |
| D46 ch. 9 opening | Opens on the answer: the Commercial Directory's reducing or smoky final firing (`a9e5e2a7`); the carbon and the iron are pointed to Fig. 41. The Current Science study is the second paragraph. |
| D86 | Fig. 41's barro negro (Wikipedia) and three of NBPW's four sentences cut; Fig. 44's microscopy trimmed to the British Museum line; Fig. 42's Pueblo smudging (Wikipedia) cut; Fig. 43 retitled "six ways". |
| D8 dark mode | Every black fill of mine carries a fixed 2–2.4 px rim in `--dye-nbp-silver` (Figs. 1, 33–40, 41's vases, 44, 45, 46, 47, 52, 53); material colours are fixed tokens in both themes. To be checked by eye at 360 dark in the render. |
| D9 | The wheel lane's traced vase copied (`d` only) into every vase of chapters 8, 9 and 11 (32 + 7 + 2 groups; motif where the scale is 0.5 or more), Fig. 45's overlays, Fig. 35's two pots, Fig. 40's two new panels, Fig. 53. The traced band (both borders and the motif) replaces the auto-threshold band in Fig. 50. |
| D13 ch. 10 research | 21 → 32 cited sentences; 19 → 25 works. New: Perryman (the paste beaten, pounded and mixed on the palm; once silver; the inlay women's work), Bose 1942, KVIC's Pottery Profile, the Mysore 1911 report, the GI journal's washing, and three bidri mirror lines from the kin page. Still 2 short of 34: Kamaladevi 1963, the Industrial Conference 1905 and two Commercial Directory lines were refused by NOVELTY or DUPLICATE. |
| D47 Fig. 49 | Rebuilt on a craft source: Perryman's four steps (bought, beaten into tinfoil strips, pounded in equal portions, wetted with mercury on the palm), drawn as such. "Soft, for the groove" is gone; CAMEO stays one note. |
| D48 Fig. 51 at 360 | The "1 kg" labels left the weights for the headings; "now, Rs 14,000" moved right of the post. |
| D49 | The dek's bidri claim is now a cited sentence (Bidriware's `f9bd4998`). |
| D87 | Fig. 47: moment 2 is a smear over the whole surface with grains and a "rubbed across" arrow; moment 3 "Washed". Fig. 48: twenty accounts (Wikipedia's two cut; Perryman, Bose, KVIC added; three link rows), four columns from 1200 px so the grid ends full; element names 14 px. Fig. 50: the thumb traced from the S13 still (outline, nail, knuckle creases), on the hand-traced band. |
| D2 | Deepak Prajapati is named once in my chapters: the money-bank still, moved from chapter 11's opener into Fig. 49 (the inlay film). Chapter 11's opener has no picture. |
| D4 ch. 11 | "a Nizamabad potter told Ceramics Technical" in place of the name. |
| D24 Fig. 53 | Rebuilt on the craft's evidence: two ways in only (the thumb, the food), the traced vase and thumb; IS 9806 (dek), Perryman's water-in-the-paste belief (`bd3ef631`), links to Figs. 52 and 54. CAMEO ×3, ATSDR ×3, the FDA, the Bhutan WHO study and blue pottery's lead are cut, with the clothes path. |
| D50 Fig. 52 | Cup and saucer, plate, glass and cooking pot redrawn from proportions measured on the Centre's photographs of the same wares drying unfired (`workshop-unfired-pots-drying`); not yet the wheel lane's Fig. 3 tracings (not pushed when this was done). |
| D51 | Fig. 56's blanket label moved off the matka wall; Fig. 53 relabelled; Fig. 55 redrawn (below). |
| D52, D3 (Fig. 55) | No person: two hands closed round the clay on the wheel head, traced from the hands-only still, the wrist ringed; shoulder and lower back named beside it. The stool and chair toggle and its script are gone (no seat is in any hands-only still). |
| D88 | Opener picture gone, so the text flows; silica (quartz-crushing, Gujarat silicosis) and Khavda notes cut from Fig. 56. |
| D1 in my files | Wikipedia cut: `a8f5e4ff`, `dcad45c3`, `6222c268`, `94330581`, `d63e2c29`, `205b54b1`, `7687cf86`, `984c0242`, `3f5a6fab`, `7d61c66c`. Digitalfire water smoking (`431721a6`) cut; `7a6778e6` stays a label. |
| D28 | Fig. 40 now 10 panels in 5 columns; Fig. 48 4 columns; Fig. 41 widened. To be checked in the render. |

## Research added (counts from `chapter-counts.mjs` on the stitched page)

| Chapter | Sentences before → after | Works before → after | Target |
|---|---|---|---|
| Masthead | 6 → 6 | 13 → 13 | 6 / 8 |
| 1 The answer | 6 → 8 | 9 → 10 | 6 / 8 |
| 8 The sealed fire | 44 → 39 | 31 → 25 | 45 / 17 |
| 9 Why black | 39 → 33 | 20 → 20 | 36 / 19 |
| 10 Silver without silver | 21 → 32 | 19 → 25 | 34 / 18 |
| 11 Metal on the shelf | 38 → 21 | 28 → 15 | 34 / 18 |

Chapters 8, 9 and 11 lost sentences to the cuts the review asked for (general science, kin side research, Wikipedia, general toxicology). Chapter 11's works are now the craft's own or India's standard; it is short of its 34 and 18, and no further Nizamabad-specific health source was found (searched: mercury or lead and Nizamabad or Azamgarh artisans, Indian potters' musculoskeletal studies naming Uttar Pradesh, archive.org full text for Nizamabad with health or mercury).

New works of the page's own, published and cited: Jane Perryman, *Traditional Pottery of India* (2000); the United Provinces' *Commercial Directory* (1941); the Mysore *Report on the Allahabad Exhibition* (1911); H. N. Bose, *Modern Pottery Manufacture* (1942); T. S. Bharde, *Pottery Profile* (KVIC); T. N. Mukharji, *A Hand-book of Indian Products* (1883); UP Tourism, *Crafts of Varanasi* (2018). Published for other lanes, not yet cited: CSIR, *The Wealth of India: Industrial Products* pt 2 (`d0f32d6e`), Bose's shine (`6053e60d`), the Talukdars' exhibition papers of 1881 (`01c306d3`).

## Sources for the lead

`source-classes.json`:
```json
{
 "https://archive.org/stream/traditionalpotte00jane/traditionalpotte00jane_djvu.txt": {"kind": "scholarly book", "grade": "B", "group": "Scholarship", "reason": "Scholarly book by a named author and publisher, with first-hand documentation of Nizamabad", "apart": false, "byline": "Jane Perryman, A & C Black"},
 "https://archive.org/stream/in.ernet.dli.2015.351631/2015.351631.Commercial-Directory_djvu.txt": {"kind": "government report", "grade": "B", "group": "Government records", "reason": "Government report", "apart": false, "byline": "Department of Industries and Commerce, United Provinces"},
 "https://archive.org/stream/karnataka-state-archives-RGVlcGFrMTA5NTIy-RGVlcGFrMQ/1911_RKQ112EDBOXNO59Fl4351911Sl15MUL_djvu.txt": {"kind": "government record", "grade": "B", "group": "Government records", "reason": "Government record", "apart": false, "byline": "Education Department, Mysore; Karnataka State Archives"},
 "https://archive.org/stream/dli.ernet.27857/27857-Modern%20Pottery%20Manufacture_djvu.txt": {"kind": "scholarly book", "grade": "B", "group": "Scholarship", "reason": "Scholarly book or historical primary", "apart": false, "byline": "H. N. Bose, Ceramic Publishing House, Bhagalpur"},
 "https://archive.org/stream/in.ernet.dli.2015.46095/2015.46095.Wealth-Of-India--Pt-2_djvu.txt": {"kind": "reference work", "grade": "B", "group": "Museums and references", "reason": "Reference work by a named publisher", "apart": false, "byline": "Council of Scientific and Industrial Research, ed. B. N. Sastri"},
 "https://archive.org/stream/sochara.potteryprofile0000tsbh_f8x5/sochara.potteryprofile0000tsbh_f8x5_djvu.txt": {"kind": "government report", "grade": "B", "group": "Government records", "reason": "Government report", "apart": false, "byline": "T. S. Bharde, Khadi and Village Industries Commission"},
 "https://archive.org/stream/dli.ministry.02472/9367.E15332_A_Hand_Book_of_Indian_Products_djvu.txt": {"kind": "scholarly book", "grade": "B", "group": "Scholarship", "reason": "Scholarly book or historical primary", "apart": false, "byline": "T. N. Mukharji"},
 "https://archive.org/stream/crafts-of-varanasi/Crafts%20of%20Varanasi_djvu.txt": {"kind": "government web page", "grade": "B", "group": "Government records", "reason": "Government publication (state tourism department)", "apart": false, "byline": "Uttar Pradesh Tourism"},
 "https://archive.org/stream/wbsl.3110/3110_djvu.txt": {"kind": "government report", "grade": "B", "group": "Government records", "reason": "Government report", "apart": false, "byline": "Talukdars' Agricultural Meeting and Exhibition, Lucknow"}
}
```

`source-titles.json`:
```json
{
 "https://archive.org/stream/traditionalpotte00jane/traditionalpotte00jane_djvu.txt": {"title": "Traditional Pottery of India", "byline": "Jane Perryman, A & C Black, London", "year": 2000},
 "https://archive.org/stream/in.ernet.dli.2015.351631/2015.351631.Commercial-Directory_djvu.txt": {"title": "Commercial Directory", "byline": "Department of Industries and Commerce, United Provinces", "year": 1941},
 "https://archive.org/stream/karnataka-state-archives-RGVlcGFrMTA5NTIy-RGVlcGFrMQ/1911_RKQ112EDBOXNO59Fl4351911Sl15MUL_djvu.txt": {"title": "Report on the Allahabad Exhibition of December 1910", "byline": "Education Department, Mysore (file 435), Karnataka State Archives", "year": 1911},
 "https://archive.org/stream/dli.ernet.27857/27857-Modern%20Pottery%20Manufacture_djvu.txt": {"title": "Modern Pottery Manufacture", "byline": "H. N. Bose, Ceramic Publishing House, Bhagalpur", "year": 1942},
 "https://archive.org/stream/in.ernet.dli.2015.46095/2015.46095.Wealth-Of-India--Pt-2_djvu.txt": {"title": "The Wealth of India: Industrial Products, Part 2", "byline": "Council of Scientific and Industrial Research, ed. B. N. Sastri", "year": null},
 "https://archive.org/stream/sochara.potteryprofile0000tsbh_f8x5/sochara.potteryprofile0000tsbh_f8x5_djvu.txt": {"title": "Pottery Profile", "byline": "T. S. Bharde, Directorate of Village Pottery Industry, Khadi and Village Industries Commission", "year": null},
 "https://archive.org/stream/dli.ministry.02472/9367.E15332_A_Hand_Book_of_Indian_Products_djvu.txt": {"title": "A Hand-book of Indian Products (Art-manufactures and Raw Materials)", "byline": "T. N. Mukharji, Calcutta", "year": 1883},
 "https://archive.org/stream/crafts-of-varanasi/Crafts%20of%20Varanasi_djvu.txt": {"title": "Crafts of Varanasi", "byline": "Uttar Pradesh Tourism", "year": 2018},
 "https://archive.org/stream/wbsl.3110/3110_djvu.txt": {"title": "Papers and Proceedings of the Talukdars' Agricultural Meeting and Exhibition", "byline": "Lucknow", "year": 1881}
}
```

## For other lanes

- **wheel, `06-shine.html` (D6):** two published facts that name Nizamabad's own sheen surviving the fire, from new B works: `6053e60d` (Bose 1942: no glaze; so smooth in the making that it shines after firing) and `d0f32d6e` (CSIR, The Wealth of India: lightness and a shining black base; the fired ware shines without any glazing). Not cited anywhere yet.
- **people, `13-history.html`:** `01c306d3`, the Talukdars' exhibition papers of 1881 (a new work): the pottery a monopoly of one family in one village, who would teach no one, so buyers took what they could get. Fits Fig. 65's ledger or the secret's card.
- **people, `19-differ.html`, the kiln card (`fig-differ-kiln`):** chapter 1 now links its iron-vessel reading (`cd2b686a`, IANS 2025) to this card, which does not yet hold it; add the reading. Chapter 1 also links `fig-differ-temperature` and `fig-differ-red` (both hold their readings).
- **people, `img/credits.json`:** `workshop-stall-inlaid-vases` is recropped tighter (no peacock vase in frame now); its `shows` line ("...flowers, leaves and a peacock") should drop "and a peacock". I did not edit the credits file.
- **wheel, Fig. 3:** Fig. 52 draws its cup and saucer, plate, glass and cooking pot from proportions measured on `workshop-unfired-pots-drying`; when Fig. 3's tracings land, Fig. 52 should take them (a later round, or the integration).
- **people, chapter 15:** the hands-shaping still (`workshop-film-hands-shaping-clay-on-wheel`) is the same person in the white shirt and lanyard (D3). Fig. 55 traces only his hands from it; the people lane's chapter 15 opener decision covers the still itself.

## For the lead

- `citations.json` was refreshed by `--fetch` in my worktree but not committed (the build brief keeps it the lead's); stitch with `--fetch` after merging.
- The figure `fig-mast-act` (Save, Cite this answer) is an unnumbered `figure.kv-actions`, as on Bamboo's page.
- `figures/fig-low-stool.js` is deleted (Fig. 55 has no control now).

## Quick renders

- **48476549998** on e65bcbd0: all six gates pass (first load 1.20 MB). Checks: blank columns 1 (Fig. 49's drawing column beside its two stacked stills); labels 0; targets 0; thin dark strokes 14, all mine (outlines and veins in the line token on a clay or skin fill, Fig. 54's marks on the newly pale thumb, Fig. 37's mid line); told twice 7, all the masthead's sanctioned retelling. Seen by eye at 1440 light and 360 dark: Fig. 1's red-ochre hatch reads as the reddish brown; black vases keep a pale rim in dark mode; Fig. 46's "recycled" sat on its arrow; Fig. 48's tiles crowded at four columns; Fig. 55's hands read as blobs in mud brown; an ash dot sat on Fig. 56's label.
- **48477832195** on a72190d4: all six gates pass (first load 1.28 MB). Blank columns 0, labels 0, targets 0, told twice 7 (the masthead's), thin dark strokes 5 (Fig. 1's red vase lip and mouth, Fig. 38's cloth folds). Fig. 49's stills now sit side by side under the drawing; Fig. 48 is back to three columns with the last card spanning two.
- **48478962829** on cd59e18f: all six gates pass (first load 1.28 MB); blank columns 0, labels 0, targets 0, thin dark strokes 0, told twice 7 (all the masthead's sanctioned retelling). The last render of this lane.

## What remains, and why

- **Sentence targets.** Ch. 8 39 of 45, ch. 9 33 of 36, ch. 10 32 of 34, ch. 11 21 of 34. Ch. 8, 9 and 11 lost sentences to the cuts the review asked for (Wikipedia, Digitalfire's general notes, kin side research, general toxicology, silica). Nine further proposals from the new works were refused by NOVELTY or DUPLICATE (the gate counts Perryman's and the directory's firing details as already held). Ch. 11 has no further Nizamabad-specific health source in reach (searched: the scholarly registries for mercury, lead and musculoskeletal studies naming Nizamabad, Azamgarh or Uttar Pradesh potters; archive.org full text for Nizamabad with mercury, health, smoke).
- **Works.** Seven new works published and cited in my chapters (Perryman, the UP Commercial Directory, the Mysore 1911 report, Bose, KVIC's Pottery Profile, Mukharji 1883, UP Tourism's Crafts of Varanasi); three more published for wheel and people (CSIR's Wealth of India, Bose's shine, the Talukdars' 1881 papers). Two expected works (Kamaladevi 1963, the Industrial Conference 1905) were refused as not new. So eight A/B works reach the page only if wheel cites `d0f32d6e` or people cites `01c306d3`.
- **D9 in Fig. 54.** Fig. 54's thumb is a pad-side view, not the side view traced from S13 for Figs. 50 and 53; left as drawn, its description no longer claims the tracing.
- **D50.** Fig. 52's table wares are measured from the Centre's photographs of the unfired wares, not the wheel lane's Fig. 3 tracings, which were not pushed in this round.
- **D52 and D3.** Fig. 55 shows hands only, traced from the hands still, so the low seat, the chair and the posture are words in the notes, not a drawing.
- **Fig. 42.** Its inputs are drawn as forms, not traced from photographs.
- **Ch. 1's notes.** The lede's differs block and Fig. 1's notes hold no picture; the chapter has 8 sentences against its 6.

## Tokens and minutes

About 5 hours of wall time in one session, most of it research by hand (archive.org full-text search found the nine new works) and three quick renders; tokens not metered in this session.

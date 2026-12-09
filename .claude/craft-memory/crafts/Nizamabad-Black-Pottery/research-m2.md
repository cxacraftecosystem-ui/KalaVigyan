# Nizamabad Black Pottery: research lane M2 (making), second wave

Lane M2, 2026-12-09, about 17:35 to 18:45 UTC. It owns chapters 2 (the work), 5 (wheel and kharad), 6 (ghont and oil) and 7 (nakkashi), with gaps G23, G24, G26 to G28, G32, G34 and G36 to G38 and Fig. 31's order (`research-gaps.md` section 10). Keys are `nbp-m2-NNN`; the method is `research-brief.md`.

## Result

**Outcomes, read once at 18:37 to 18:38 UTC** (the page as published, then `get_proposal` for every key not on it):
- **44 published**, all approved at once: 16 in chapter 2, 12 in chapter 5, 2 in chapter 6, 3 in chapter 7, and 11 in other lanes' chapters (3: 2; 10: 2; 12: 2; 13: 1; 14: 1; 15: 3).
- **25 refused:** 17 by NOVELTY, 5 by DUPLICATE (three of them collisions with lines S2 and P2 sent minutes earlier: 001, 003, 020), and 3 by QUOTES, all three fixed and re-sent once: 022b (refused, NOVELTY), 023b (published) and 063b (published, `5e05baea`; the first was a fetch timeout, not a quote fault).
- **69 proposals in all** (66 and 3 re-sends), under the 70 allowed.

- **Sent: 66 fact proposals** (`nbp-m2-001` to `066`) in 15 calls, 17:55 to 18:19 UTC, none refused at intake. Every quote passed `read_source`'s check before sending.
- **Sources added to held facts at once** (`propose_source`, all ADDED):
  - `b65e3c7c` (sharp twig) gained Kalita and Devi 2026 and Swadesh;
  - `d6c2bbc9` (lacquer while hot, G36) gained Incredible India;
  - `33ca3bf8` (mustard oil for shine and against scratches) gained Swadesh;
  - `8e3256e9` (mica-rich pond clay) and `98c4bb03` (GI in 2015) gained NABARD's GI page.
- **Supplied:** NABARD's GI page (`supply_source`, BLOCKED_SITE: the fetcher refuses its TLS chain), supplied id `392066c4-9dba-41a5-861d-35328c675c0e`, graded C. This answers the named gap "NABARD's GI page".
- **Spent:** about 43 `read_source` calls (about 110 quote checks; 10 passage reads), 3 `search_sources`, 1 `supply_source`, 5 `propose_source`, and 9 web searches of my own. Every other text was fetched with `curl` and searched locally (`scratchpad/nbp/m2/dl/`).

- **Files** in `.../scratchpad/nbp/m2/`: `facts.py` and `batch-*.json` (payloads), `ids*.tsv` and `ids-all.tsv` (proposal ids), `statements.json`, `reasons.json`, `table_final.md`, and `dl/` (every text read locally).

## New works

Ten works new to the page (the last row is a held work cited again). Nine reach the page through a published fact or an added source; Kamaladevi's *Indian Handicrafts* does not (m2-044 refused).

| Work | Cited at | Grade | Used by |
|---|---|---|---|
| Statement of Case for Nizamabad Black Clay Pottery of Uttar Pradesh, the applicants' reply to the GI Registry's first examination report (GI 459, filed 22 July 2014). Much of it is a visiting potter's first-person account of the colony ("we have reached the potters' colony"), pasted in without credit; Jane Perryman's *Traditional Pottery of India* (2000), which Ovla cites, is a likely original, not checked. Where it says "Uttar Pradesh" it often describes Nizamabad, but the facts keep its words | the Wayback copy `https://web.archive.org/web/20180921001935id_/http://ipindiaservices.gov.in:80/GI_DOC/459/...Statement%20of%20Case%20-%2022-07-2014.pdf` (the registry's own address is robots-blocked; the `id_` form serves the PDF, the plain Wayback address only its frame) | B | m2-050 to m2-066 |
| Juri Kalita and Nirmala Devi, "Traditional Knowledge of Pottery Technology", *History of Science and Technology* 16(2), 2026, pp. 588-612, CC BY 4.0 (DOI 10.32703/2415-7422-2026-16-2-588-612) | its PDF, with the DOI | A | m2-009; source on `b65e3c7c` |
| *A Compendium of Indian Handicrafts & Handlooms covered under Geographical Indications (GI)*, DC (Handicrafts) and DC (Handlooms), 2017, p. 113 | archive.org (PARI copy) | A | m2-043 |
| Incredible India (Ministry of Tourism), "Nizamabad Black Pottery" | its page | C | m2-013, m2-014; source on `d6c2bbc9` |
| NABARD, "Nizamabad Black Pottery: GI product details" (supplied) | its page | C | sources on `8e3256e9`, `98c4bb03` |
| Swadesh, "Black Pottery of Nizamabad" | its page | C | m2-025; sources on `b65e3c7c`, `33ca3bf8` |
| Jyoti Singh, "People Behind Black Pottery of Nizamabad", *Hint of Tradition*, 19 April 2021 | its page | C | m2-033 to m2-040 |
| Mahek Tanna, *Black Pottery of Nizamabad: Research Report*, INIFD Borivali, 2023 (a fashion-design craft documentation, with an interview of a Nizamabad potter) | archive.org | C | m2-027 to m2-032 |
| Rustam J. Mehta, *The Handicrafts and Industrial Arts of India* (Taraporevala, 1960) | archive.org (DLI copy) | C | m2-041, m2-042 |
| Kamaladevi Chattopadhyaya, *Indian Handicrafts* (Allied Publishers, 1963), scan CC0 | archive.org | C | m2-044 |
| Pottery Techniques in Peasant India's further lines (held work, cited again) | archive.org | A | m2-005 to m2-007 |

Hint of Tradition is the text Tiwari 2025 (held) copies in part: its women, 600 °C and price lines are already held from Tiwari.

**Read and not used:**
- YourStory 2026 ("Azamgarh's Black Pottery: Shaped by Smoke, Sustained by Markets"): its byline is "Nucleus_AI", an AI-written feature; its body is drawn by script, so the gate reads only its title. Its "matte-black finish" contradicts every other account. Not supplied, not used.
- Global InCH's craft page: no author, no date, no sources (the settle had already set it aside).
- Lokpriya and cultureandheritage.org: unsourced, with claims no other source makes (Persian craftsmen, eight centuries).
- The Indian Business Portal's listings give heights (6, 9 and 12 inches), but the gate's text leaves out the listings; a shop listing is filler anyway.
- The Pitt Rivers Museum's black bowl from "Azimgarh" (1894.51.3, 62 mm high, painted silver patterns): its online record needs sign-in (401), so no quote. A lead for P28 and G32.
- The Wire (K. K. Pandey, 7 March 2022): P2's; its red-ware and kiln lines went as p2-003 and p2-007.
- IANS and The Hans India (2026): ODOP and market lines, P2's chapters; not sent.
- The 1961 Census pottery monograph: its Nizamabad lines quote Chatterjee and Dobbs (held), in OCR too broken to quote.
- Saraswati's Azamgarh nand (a cattle manger) made in an oval clay mould: about the district's potters, not this craft. Not sent. (Its Azamgarh tool words went as m2-048, each glossary row quoted beside its heading's first row.)

## Collisions (read before the settle)

Three of these proposals repeat facts other lanes sent minutes earlier, from sources the gaps table did not give them alone:
- **m2-001 and m2-002** (Ovla's pattern list) repeat **s2-011**. S2 read Ovla's unassigned lines as its own (its log, "Lines this lane sent in other lanes' chapters"). The gaps table gave M2 only Ovla's lines 69 and 70 (m2-004, the women's oiling); taking the pattern list too was this lane's mistake.
- **m2-003** (Ovla's three product groups) repeats **s2-013**.
- **m2-020** (AIACA: 3 to 10 days, 2 to 4 artisans) repeats **p2-042**.

At the read: m2-001, m2-003 and m2-020 were refused as DUPLICATE; m2-002 published as distinct from s2-011 (`b1638922`), since it adds the circles, ovals and lines s2-011 leaves out. Cite both, each for its own motifs, or cite s2-011 for the list and drop m2-002; retract nothing.

## Every proposal

Ch. / home is the storyboard's chapter and home figure.

| Key | Proposal | Field | Ch. / home | Gap | Fact | Outcome |
|---|---|---|---|---|---|---|
| m2-001 | 80e59a38 | DESIGN | 7 / 30 | G28 | A conference paper on Nizamabad's black pottery names among its common patterns plants and foliage, birds s... | **refused**, DUPLICATE of S2's `b1638922` (s2-011) |
| m2-002 | d958c3cd | DESIGN | 7 / 30 | G28 | A conference paper on Nizamabad's black pottery also lists circles and ovals, straight, curvilinear and wav... | published, `4a6cfd48` |
| m2-003 | f0b0e689 | OVERVIEW | 2 / 2 | - | A conference paper sorts Nizamabad's pottery into decorative pots and vessels, customary products associate... | **refused**, DUPLICATE of `a06a580f` (s2-013) |
| m2-004 | e24cb115 | PROCESS | 6 / 26 | who oils | A conference paper on Nizamabad's black pottery says that once the slip is dry, the women apply mustard oil... | **refused**, DUPLICATE (`feba4eae`, `f9f19f01`, `cd2b686a`: oiling held; the women's part was not counted as new) |
| m2-005 | 4f48d8a9 | DESIGN | 7 / 29 | - | Pottery Techniques in Peasant India says simple engraving with furrowed designs is done in various parts of... | **refused**, NOVELTY (engraving at Nizamabad held; Patan not new) |
| m2-006 | d4234931 | PROCESS | 5 / 23 | - | Pottery Techniques in Peasant India says shaving a wheel-thrown pot on the wheel, called kharad, is very po... | published, `987f9c42` |
| m2-007 | 34a9ad6a | PROCESS | 5 / 21 | - | Pottery Techniques in Peasant India says the potter's wheel made of a clay disk fitted with a stone socket ... | published, `ee5c4a30` |
| m2-008 | 09cfb7ab | PROCESS | 7 / 31 | Fig. 31 order | The Times of India reports that intricate carvings are made with a fine needle before the pots are given a ... | **refused**, NOVELTY (needle and clay coat held) |
| m2-009 | 7282d687 | PROCESS | 8 / 40 | - | Some accounts say Nizamabad's pots are smoke fired with rice husks in small or enclosed kilns, which gives ... | **refused**, NOVELTY (rice husks held as `64c9b010`) |
| m2-010 | 593deb3e | OVERVIEW | 2 / 2 | red wares | Ceramics Technical says the area specialises in pots of both red and stone-burnished pottery as well as the... | published, `92e5b638` |
| m2-011 | 3cd1bf1f | PROCESS | 6 / 28 | Fig. 28 | In Ceramics Technical's account, the dried piece is rubbed again with a cotton cloth and then mustard seed ... | **refused**, NOVELTY (the wood-like look "only an impression") |
| m2-012 | 6320a44d | HISTORY | 2 / 2 | - | Ceramics Technical writes that when naqqashi work, given a British certificate in 1905, was hugely popular,... | published, `b454d96b` |
| m2-013 | 54bc37a9 | PROCESS | 6 / 26 | who oils, why | Two travel accounts say a piece sun-dried for several days off the wheel is given a layer of mustard oil to... | published, `6d8f2cc9` |
| m2-014 | 9d405de5 | PROCESS | 7 / 31 | Fig. 31 order | Two travel accounts say the women of the household carve the patterns on the dried clay with a fine needle,... | **refused**, NOVELTY (needle, oil and kiln held; the second oiling not counted as new) |
| m2-015 | 0adc2658 | ECONOMICS | 2 / 5 | red wares | Outlook Traveller reports that Nizamabad's black potters have also resorted to making the usual red terraco... | **refused**, NOVELTY (read as implied by `4a967c7c`) |
| m2-016 | 81c4d09c | DESIGN | 2 / 5 | G38 | The GI journal's method of production and the GI application form both say that the designs are etched or p... | **refused**, NOVELTY ("etched or painted" read as etched, held) |
| m2-017 | 75236b9c | DESIGN | 2 / 5 | G38 | The GI application form says that, to sport floral designs, the artisans sometimes use sky blue motifs agai... | published, `badab257` |
| m2-018 | 0e4e944a | DESIGN | 7 / 30 | - | The GI journal's statement of uniqueness says the artisans follow the basic form and texture of an article ... | **refused**, NOVELTY ("too general") |
| m2-019 | ddafb965 | DESIGN | 2 / 5 | G38 | The GI journal says that the fine blend of vibrant hues makes the Nizamabad Black pottery eye catching. | published, `1045e28a` |
| m2-020 | 75074419 | PROCESS | 5 / 20 | - | AIACA's craft note says that, depending on size and intricacy, a piece of Azamgarh pottery takes about 3 to... | **refused**, DUPLICATE of p2-042 (`908c57bb`) |
| m2-021 | f5491ff7 | MATERIALS | 10 / 48 | - | AIACA's craft note on Azamgarh pottery lists fine white clay for engraving highlights among its raw materials. | **refused**, NOVELTY |
| m2-022 | b7e7da64 | PROCESS | 5 / 23 | - | In a Nizamabad potter's account to 30 Stades, the pottery goes back on the wheel for kharat, peeling off un... | **refused**, QUOTES ("30" of 30 Stades in no quote); re-sent as 022b |
| m2-023 | af4d9228 | DESIGN | 2 / 5 | - | 30 Stades reported that a Nizamabad potter received a big order from China for black pottery tea lights and... | **refused**, QUOTES (same); re-sent as 023b |
| m2-024 | e0347bff | OVERVIEW | 2 / 3 | - | Folkartopedia reports that the local people use a lot of black pottery products for their cooking, decorati... | **refused**, NOVELTY ("too general") |
| m2-025 | 8dca83ab | PROCESS | 6 / 25 | - | Swadesh's page on the craft says artisans use smoke firing, oiling and baking for the black hue, and that t... | **refused**, NOVELTY (polishing held from IICD and IANS) |
| m2-026 | 9c28f1fe | PROCESS | 5 / 23 | - | Folkartopedia writes that after the final shape is given on the wheel, the pot is left for a day to dry and... | published, `a030f8a2` |
| m2-027 | de5dd84a | PROCESS | 5 / 20 | - | In a craft documentation report, a Nizamabad potter said the pots are made in batches, approximately 15 to ... | published, `cf4ab571` |
| m2-028 | 171c2b59 | ECONOMICS | 2 / 2 | G32 | In a 2023 craft report, a Nizamabad potter said a 7-inch pot without carvings sold at Rs 100 to 150, and on... | published, `91208f46` |
| m2-029 | 901cd20a | SOCIETY | 2 / 5 | - | In a 2023 craft report, a Nizamabad potter said 200 families initially performed the craft, but 40 to 50% o... | published, `5b632077` |
| m2-030 | 9f2d3031 | MATERIALS | 10 / 48 | - | In a craft documentation report, a Nizamabad potter said that for a pot made for the prime minister they us... | published, `db1bae5a` |
| m2-031 | 5fe06008 | PROCESS | 5 / 23 | - | A craft documentation report on Nizamabad says the pots dry in the sun for at least 4 days before the potte... | published, `100e057e` |
| m2-032 | 30016386 | DESIGN | 2 / 5 | G38 | A craft documentation report on Nizamabad says INTACH's design intervention has led to black clay tiles tha... | published, `7762ff17` |
| m2-033 | 8d0018bb | PROCESS | 5 / 21 | - | Hint of Tradition: a potter built his own blunger, electrical furnace and wheel with a speed controller | published, `d8f0ba42` |
| m2-034 | 521f694b | PROCESS | 5 / 21 | - | Hint of Tradition: a jigger jolly machine for one-time-use utensils, to raise revenue | published, `844317f5` |
| m2-035 | 7c80c29a | DESIGN | 2 / 5 | G38 | Hint of Tradition: clay bottle caps with rings, 13 to 14 experiments over 1.5 years | published, `e82f657c` |
| m2-036 | d5a86255 | DESIGN | 7 / 30 | - | Hint of Tradition: design inspiration from the internet, movies and customers | published, `00673f83` |
| m2-037 | 9694b1d1 | OVERVIEW | 2 / 2 | - | Hint of Tradition: long vases with intricate work to one-time-use utensils | published, `8b216c51` |
| m2-038 | 5f78a3ad | SOCIETY | 15 / 75 | - | Hint of Tradition: a potter trained at CGCRI Khurja and BHU, and went to Trivandrum for a black-pottery kiln | published, `67f4b0c5` |
| m2-039 | 38318595 | PROCESS | 5 / 21 | - | Hint of Tradition: technology doubled production and cut manual effort | **refused**, NOVELTY (read as held in m2-033 and m2-034) |
| m2-040 | cab21b21 | MATERIALS | 3 / 12 | - | Hint of Tradition: the local clay works well under 1000 °C and is rich in mica | published, `3fee6762` |
| m2-041 | 589495b0 | DESIGN | 7 / 30 | - | Mehta, Handicrafts and Industrial Arts of India: charm in Azamgarh's black, not in its inferior designs and feeble forms | published, `1780a6d1` |
| m2-042 | 975eb9ba | MATERIALS | 10 / 48 | - | Mehta: a silvery-black colour obtained by adding tin and zinc | published, `f18a7240` |
| m2-043 | 78bd63b1 | OVERVIEW | 2 / 2 | - | Ministry of Textiles GI compendium: black clay pottery, traditional products, religious figures, decorative items, utensils | published, `9a9dbb4d` |
| m2-044 | 5ea560ba | DESIGN | 7 / 30 | - | Kamaladevi, Indian Handicrafts: a unique type, easily breakable but striking, an artistic effect not mere aesthetic shapes | **refused**, NOVELTY (brittleness and Birdwood's and Mehta's judgements held) |
| m2-045 | 1cb968dd | PROCESS | 6 / 26 | G10 | Saraswati: polishing with cooking oil is best but laborious and costly, so limited to decorative pots (before Nizamabad's polished ware) | published, `97446e86` |
| m2-046 | b96a812e | PROCESS | 5 / 22 | G26, G27 | Saraswati's glossary: kharad is the word in Uttar Pradesh, Rajasthan and the Punjab for both shaving and the shaving tool | **refused**, NOVELTY (kharad held) |
| m2-047 | d214871d | PROCESS | 5 / 21 | G26 | Saraswati's glossary: patheri, the Uttar Pradesh word for the wheel's socket | **refused**, NOVELTY (the stone socket held in m2-007) |
| m2-048 | 2ca685b1 | PROCESS | 5 / 22 | G26 | Saraswati's glossary: Azamgarh's pir (anvil), thapi (beater) and china (earthen beating base) | published, `e5e38a66` |
| m2-049 | e0de8669 | DESIGN | 2 / 5 | G38 | Tanna report: bhatis too small, so newer, smaller products that one bhati can fire many of | published, `7644d8b2` |
| m2-050 | 218a34f7 | OVERVIEW | 2 / 3 | - | GI statement of case (2014 reply): two levels, domestic pots, lamps, chillums, incense holders, massage-oil containers locally; black-fired decorative ware to cities | published, `45301782` |
| m2-051 | 899bc033 | DESIGN | 2 / 2 | - | Statement of case: statues of Ganesh, Laxmi, Shiva, Durga and Saraswati | **refused**, DUPLICATE of `36903ab5` (the same deities held) |
| m2-052 | 36830f58 | SOCIETY | 5 / 21 | - | Statement of case: the belief that Vishnu's disc became the wheel, Shiva's lance turned it, Brahma's thread cut the pot | published, `423c5957` |
| m2-053 | f7985270 | PROCESS | 5 / 20 | - | Statement of case: lidded containers, beakers, jugs, vases, incense holders, plates all turned to a regular symmetry | **refused**, NOVELTY ("too general") |
| m2-054 | cde99e0b | SOCIETY | 2 / 2 | - | Statement of case: ritual pots for the death ceremony, kept in stock | published, `d25d30ef` |
| m2-055 | 449209c1 | SOCIETY | 15 / 73 | - | Statement of case: about 45 families left in the colony; 60 left in the last 25 years | published, `a79aef3a` |
| m2-056 | 1728e125 | MATERIALS | 3 / 9 | - | Statement of case: clay from two lakes, lumpy coarse and fine sandy, mixed in equal parts | published, `757a9792` |
| m2-057 | 920ab1d9 | PROCESS | 5 / 21 | - | Statement of case: a solid block wheel of fired clay, socket underneath, on a pivot fixed on a stone | published, `9c653824` |
| m2-058 | bd757d81 | SOCIETY | 5 / 21 | - | Statement of case: apart from certain rituals, women may not work on or touch the wheel | published, `c5a4ba72` |
| m2-059 | 20b64ee5 | PROCESS | 5 / 20 | - | Statement of case: a potter's home workshop, roof terrace for storage, wheel in the courtyard, clay outside the door | published, `c4f9cdf4` |
| m2-060 | 7ce3adcc | DESIGN | 2 / 5 | G38 | Statement of case: a modern dark brown slip, or items left chalky white | published, `714459ce` |
| m2-061 | 61174433 | OVERVIEW | 2 / 2 | - | Statement of case: major products, adding bowls, matkas, handis and mugs | published, `0eb2922b` |
| m2-062 | d88cc934 | GEOGRAPHY | 12 / 58 | - | Statement of case: clay from two lakes, collected free in summer with a hired cart and mule | published, `68a57aea` |
| m2-063 | e2f0140c | POLICY | 12 / 58 | G56 | Statement of case: announced restrictions on lake clay for ecological reasons; potters cannot use other clay | **refused**, QUOTES (the gate's fetch of the 8 MB PDF timed out); re-sent as 063b |
| m2-064 | 16f38a45 | SOCIETY | 15 / 77 | - | Statement of case: migrants in Bombay truck the clay there at huge expense | published, `2c44ff33` |
| m2-065 | 58dfb95f | ECONOMICS | 14 / 70 | - | Statement of case: virtually no production costs, yet abject poverty, dependent on Delhi and Mumbai traders | published, `56a167a7` |
| m2-066 | 7e1007d7 | HISTORY | 13 / 63 | - | Statement of case: the story of two colonies and the Muslim lord who dug another lake for his potters' clay | published, `4aef2ce2` |
| m2-022b | 163c5eeb | PROCESS | 5 / 23 | - | 022 re-sent naming Rashmi Pratap (the "30" of 30 Stades was in no quote) | **refused**, NOVELTY (kharat held; "adds glaze" not counted) |
| m2-023b | d1eb80c3 | DESIGN | 2 / 5 | - | 023 re-sent naming Rashmi Pratap | published, `38e30e83` |
| m2-063b | c58aa3a2 | POLICY | 12 / 58 | G56 | 063 re-sent (the gate's fetch of the 8 MB PDF timed out) | published, `5e05baea` |

## By chapter: what this lane brings, and the named gaps

Sent by chapter: 2, 21; 5, 18; 6, 5; 7, 9; and, from this lane's sources, 3 (2), 8 (1), 10 (3), 12 (2), 13 (1), 14 (1) and 15 (3). Published counts are in "Result". Other lanes sent lines into these chapters too: S2's s2-011 and s2-013 (Ovla's patterns and product groups), s2-041 to s2-043 (IICD's turning and stone burnish, oil and muslin, freehand etching); P2's p2-052 (Live Hindustan: carving after the firing) and p2-065 (Live Hindustan's products).

**Chapter 2, The work** (needed 9 to 14). **At target: 16 published.** The red and stone-burnished wares (010); the decorative pieces of the naqqashi's heyday (012); the GI form's sky blue motifs and the journal's "vibrant hues" (017, 019); a 7-inch pot's price in 2023 (028); families turning to karva chauth matkas (029); INTACH's black clay tiles (032); ring caps (035) and tea lights (023b); one-time utensils to long vases (037); the GI compendium's goods (043); smaller products for the bhatti (049); the statement of case's two levels of production, ritual pots, the modern brown slip and major products (050, 054, 060, 061).
- **Named gaps.**
  - G32, the pieces' measured sizes: only a 7-inch pot (m2-028) and the TOI's 10-inch vase (P2's). The fourteen field pieces' heights need the Centre; the Pitt Rivers bowl (62 mm) is unreadable online.
  - P13, a Nizamabad surahi: no open photograph found. G20, whether a surahi holds water: no source.
  - G38, when paint entered the work: the record shows paint by 2013 to 2014 ("etched or painted", sky blue motifs, a dark brown slip "following the pace of modern trend", m2-016, m2-017, m2-060), but no source dates its start. The Centre (G38).

**Chapter 5, Wheel and kharad** (needed 17 to 18). **12 published, about 5 short** (S2's s2-041 adds one). Kharad's regions and the Uttar Pradesh socketed wheel (006, 007); the fired-clay block wheel on its pivot stone, the taboo on women at the wheel and the workshop's layout (057 to 059); the wheel's legend (052); Azamgarh's pir, thapi and china (048); drying a day or at least 4 days before the second turn (026, 031); batches of 15 to 20 in 7 to 8 days (027); a potter's own blunger, furnace and speed-controlled wheel, and a jigger jolly (033, 034).
- **Named gaps.**
  - G26 and G27, each tool's name and use: no published source names sutuwa, chholni or the kalaam, and none describes the grid photographs' tools. Saraswati gives the region's words (kharad, patheri; Azamgarh's pir, thapi, china) and the statement of case the block wheel. The tools' uses need the Centre.
  - G23, the film's steps 1, 2, 8 and 13: not in the local copy. The Centre.
  - The trimming and drying now have five waits in the record: 25 minutes (the written process), a day (the makers; Folkartopedia, m2-026), several days (the travel accounts, m2-013), at least 4 days (Tanna, m2-031), partly dried (Ceramics Technical). A sources-differ group for Fig. 23.

**Chapter 6, Ghont and oil** (needed 10 to 14). **2 published, about 8 short** (S2's s2-042 and s2-052 add two). Oil before the second turn, "to impart both strength and luster" (013); cooking oil the best polish but costly, so kept for decorative pots (045). Five oil and burnish facts were refused as held (004, 011, 014, 025, 022b): the gate now holds the oil and the stone in many words, and takes only a new cause, number, place or name.
- **Named gaps.**
  - G11, gloss against temperature for a named ware: no source.
  - G36, lacquer now: Incredible India now stands beside Outlook and the TOI on `d6c2bbc9`, but no maker mentions lacquer and no source says whether it is still used. The Centre.
  - Who oils: Ovla's "the women apply mustard oil" was refused as held (m2-004); the women's part in the oiling stays unstated on the page.
  - Fig. 28's five surfaces: stills only (the pictures lane).

**Chapter 7, Nakkashi** (needed 12). **3 published, about 6 short** (S2's s2-011 and s2-043 and P2's p2-052 add three). Ovla's geometric, ornamental and sacred patterns (002); a potter's design sources, the internet, films and customers (036); Mehta's 1960 verdict of "feeble and unimaginative forms" (041). Refused: Saraswati's furrowed-engraving fame (005), the TOI's carving before the coat (008), the travel accounts' second oiling (014), the GI's "creative excellence" (018), Kamaladevi's "artistic effect" (044).
- **Named gaps.**
  - G28, named motifs identified on pieces: the record has names (jhoomar, bel, paurani, laung, papal) and lists (Ovla's patterns), but no source ties a name to a motif on a photographed piece. Searched: the GI journal's text (its plates were not read as text), Ceramics Technical, Ovla, AIACA, the web for each name. The Centre, or a tracing session with a maker.
  - How long a band takes: no source; Tanna's batch time (15 to 20 pots in 7 to 8 days, m2-027) is the nearest.
  - Fig. 31's order: no new order published (008 and 014 refused as held); the figure keeps the written process, `dc5ba9bc`, the GI's after-firing account and p2-052.

## Searches made

- `search_sources`: "Kalita Devi 2026 black pottery ... Nizamabad twigs rice husk" (found the review); "Nizamabad black pottery craft documentation process tools wheel nakkashi motifs" (web, nothing: paid routes spent); "Azamgarh black pottery artisans Nizamabad study" (scholarly: Tiwari, Kalita, the CRC 2026 chapter with no text, an ODOP performance study under CC BY-ND).
- Web: Nizamabad black pottery with dsource, Gaatha, Sahapedia, Craft Revival Trust, IGNCA, the Crafts Council of India, NID, NIFT and IICD (none hold a Nizamabad page); "naqqashi", "nakkashi", "jhumar", "bel" (nothing beyond the held five names); museum collections with a height (Pitt Rivers only, unreadable; the Smithsonian's open-access API, the Cleveland Museum's and the Met's new search find no Azamgarh or Nizamabad pottery; the Art Institute's API is behind a bot check); Indian outlets' features (The Better India, Scroll, Hindustan Times, Indian Express, The Hindu, Down To Earth: none).
- archive.org metadata: "Nizamabad" with pottery (the Tanna report), Kamaladevi Chattopadhyaya's books (Indian Handicrafts 1963 used; India's Craft Tradition 1980 has no Azamgarh entry), "Handicrafts of India" (the 1959 Board volume lists Azamgarh only for wood carving), Rustam Mehta 1960, D. N. Saraf 1982 (lists only), the 1956 Publications Division *Indian Handicrafts* (one kin line: "Azamgarh, Ratnagiri and Madura are best known for their black pottery"), and the GI compendium of 2017.
- The Centre's record, again: the 13 transcripts and the written process hold no unsent making line (MM sent them); the Drive holds no document but the written process; meenakshi's six recordings are still untranscribed (G25); the site lists no new Nizamabad recording.

## For other lanes and the lead

- **S2's chapters:** m2-009 (rice husks; refused, already held as `64c9b010`); m2-021, m2-030 and m2-042 (white clay; chandi for a prime minister's pot; tin and zinc) are chapter 10's (Fig. 48); m2-040 (clay "works well under 1000 °C") and m2-056 (two lakes' clays in equal parts) are chapter 3's (Figs. 12 and 9).
- **P2's chapters:** m2-038, m2-055 and m2-064 (training at CGCRI and BHU; 45 families left and 60 gone; migrants trucking clay to Bombay) count in chapter 15; m2-062 and m2-063 (clay free in summer; the announced restrictions, G56) in chapter 12; m2-066 (the two colonies' story) in chapter 13; m2-065 (no production costs, yet poverty) in chapter 14. m2-029 (200 families, 40 to 50 per cent now making karva chauth matkas) is homed in chapter 2 but also speaks to chapter 15. The Pitt Rivers bowl (1894.51.3) is a P28 lead.
- **The builder:** Fig. 21 gains the block wheel of fired clay on a pivot stone (m2-057), the Uttar Pradesh socketed wheel (m2-007), the wheel's legend (m2-052) and the taboo on women at it (m2-058), against the makers' stone wheel and electric wheel. Fig. 23's waits now run from 25 minutes to at least 4 days (a sources-differ set). Fig. 5's new forms: tea lights and aroma lamps (m2-023b), ring caps (m2-035), INTACH's black clay tiles (m2-032), smaller products for the bhatti (m2-049), the modern dark brown slip (m2-060), sky blue motifs (m2-017). Fig. 30 can quote Mehta's verdict (m2-041) beside Birdwood's held one. Fig. 26: the travel accounts' oil "to impart both strength and luster" before the second turn (m2-013).
- **P2, the statement of case:** this lane read and sent it whole for every chapter (m2-050 to m2-066: the families, the lakes, the clay rules, Bombay, the traders, the two colonies). Not sent: its personal lines about a named potter's household (dowry, illness, sanitation: left out by rule), its award list (G53, left by rule), "Exports Rs.295 million (Indirect)" with no year, its list of "major problems", and the kachcha beliefs it quotes from Stephen Huyler (all India). The earlier statement of case (31 October 2013, `GI_DOC/459/459 - Statement of Case - 31-10-2013.pdf`) has no Wayback snapshot (availability API, 18:19 UTC) and the registry's own address is robots-blocked: a `supply_source` from a copy someone downloads by hand, if wanted.
- **The pictures lane:** Mehta's plate XCIII shows "Two examples of blackish Azamgarh pottery" (archive.org item `in.ernet.dli.2015.128691`, a DLI scan; check its rights before use).
- **Lesson for the lead** (`lessons.md`): when the gaps table splits one source by line, a lane that reads the whole source must still send only its own lines; S2 and M2 both sent Ovla's pattern and product lines. And check a web feature's byline before citing it: YourStory's is an AI. And a publication whose name holds a number ("30 Stades", like PHML's "News18") fails QUOTES unless a quote holds the number: name its author instead (m2-022 and m2-023, re-sent as 022b and 023b).

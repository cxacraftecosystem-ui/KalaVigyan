# Nizamabad Black Pottery: research lane KHR (kin, health and reading)

Lane KHR, 2026-12-09, from about 16:05 UTC. It owns gaps G59 to G72 (`research-gaps.md` section 5) and fills chapters 11 (Mercury, lead and the hand), 17 (Kin) and 18 (Reading). Keys are `nbp-khr-NNN`; the method is `research-brief.md`. Payloads as sent are in `.../scratchpad/nbp/khr/batch*.json`.

## Result

- **Sent: 80 proposals** (khr-001 to khr-080), 16:45 to 17:05 UTC, in batches of 20, 20, 20, 10, 3, 6 and 1. None refused at intake.
- **Then 6 re-sends** (028b, 035b, 036b, 070b, 074b, 078b) of the six QUOTES refusals, fixed and checked with `read_source` quotes first (all passed), 17:07 UTC. Total 86 proposals.
- **Outcomes, read once (17:06 to 17:08 UTC; the page brief, then `get_proposal` on the keys not in it):**
  - **65 published**, all PROVISIONAL and approved at once: 64 of the first 80, and 028b.
  - **10 refused for good:** 9 by NOVELTY (008, 009, 015, 016, 040, 043; 033, 060 and 076 as "too general to teach a reader anything about this craft") and 1 by DUPLICATE (072).
  - **6 refused by QUOTES and re-sent** (above). 028b published; **5 not settled** at the read (035b, 036b, 070b, 074b, 078b): the settle pass reads them by key.
  - **None held** for a reviewer.
- **By chapter:** ch. 17 Kin gains 52 published facts (Longpi 11, Meghalaya's Larnai 10, Gorakhpur 8, Khavda 11, San Ildefonso 5, barro negro 4, NBPW 3); ch. 11 gains 9 (017, 018, 019, 044, 059, 061, 062, 063, 080; 035b, 036b and 074b pending); ch. 18's glossary gains 6 (037 Kalam, 038 Talaab, 039 Kunda, 047 chak, 071 कुम्हार, 073 भट्ठी).
- **What the gate taught:** kin facts that name another craft's own place, material or method pass (Longpi, Larnai, Khavda, Gorakhpur, San Ildefonso, barro negro); lists of sites or of far-off wares (033, 060) and a word's etymology alone (076) are "too general". A dictionary gloss passes only when it rides on a new word in the makers' mouth (071, 073 passed; 072 was a duplicate because the okhli is held). CAMEO's hazard records for mercury, lead and zinc passed (061-063). Two PDFs glue a heading's last word to the next sentence ("fuelPreviously", "machineryThe"): start a quote after such a word. A DOI address fetches the landing page, not the PDF: cite the PDF with its DOI. Wikipedia's footnote marks ([3]) split a quote.
- **Spent:** about 60 `read_source` calls (about 75 source reads counting 13 quote checks), one `lookup`, 22 searches (8 of them pictures), 5 WebFetch calls on museum APIs (no source reads). About 65 minutes, 16:05 to 17:10 UTC.

## The works this lane brought

All new to the page unless marked held. Grades are what `read_source` reported.

| Work | Cited at | Grade | Keys |
|---|---|---|---|
| LR Worchuirin Kazingmei, "The Traditional Ingenuity of Pottery Moulding in Longpi Kajui Village", *IJSDR* 9(6), 2024 (DOI 10.5281/zenodo.12083137; the Zenodo copy is refused as octet-stream) | `https://www.ijsdr.org/papers/IJSDR2406092.pdf` | C | 001-009, 055-057 |
| Vinod Wankar, K. Venkata Rao, Manoj Sharma, "Socio-economic Study on Black Pottery Artisans in West Jaintia Hills, Meghalaya", *IJFMR* 7(6), 2025, CC BY-SA | DOI 10.36948/ijfmr.2025.v07i06.64118 | A | 010-014, 058, 064-066, 077 |
| Bhaktilipi, "Black Pottery in India: Colour, Craft and Regional Traditions" (2026) | `https://bhaktilipi.in/black-pottery-in-india-explained/` | C | 015, 016, 059 |
| IICD (Garima Chaudhary, Fired Material Department), "Insights on Black Pottery By Master Craftsperson" (2020) | `https://www.iicd.ac.in/insights-on-black-pottery/` | B | 016, 017 |
| Arman Ovla, Satyaki Roy, Shatarupa Thakurta Roy (IIT Kanpur), "Black Pottery of Nizamabad, India", Design Principles & Practices conference, Lisbon, March 2023 | `https://scholar-event.s3.amazonaws.com/uploads/digital_content/asset/13483/Black_Pottery_of_Nizamabad__India_3.pdf` | C | 016, 018-020, 037-039, 060 |
| Farozan and Deepika Kumari, "A Study on Issues and Challenges ... Terracotta Industry in Gorakhpur", *IJFMR* 6(2), 2024, CC BY-SA | DOI 10.36948/ijfmr.2024.v06i02.18045 | A | 021-028, 078 |
| Wikipedia, "Black-on-black ware" | `https://en.wikipedia.org/wiki/Black-on-black_ware` | C | 029-031, 069, 079 |
| Wikipedia, "Northern Black Polished Ware" | `https://en.wikipedia.org/wiki/Northern_Black_Polished_Ware` | C | 032-034 |
| Sunanda Basu and others, "Prevalence of work related musculoskeletal disorder: a potential threat to clay doll making sculptors", *Indian J Physiol Allied Sci* 75(1), 2023 | DOI 10.55184/ijpas.v75i01.120 | A | 035, 036 |
| Gaatha, "Khavda Pottery Kutch - Craft Documentation" (2023) | `https://gaatha.org/Craft-of-India/khavda-pottery-kutch-gujarat/` | C | 041-050, 067, 068 |
| Wikipedia, "Barro negro pottery" | `https://en.wikipedia.org/wiki/Barro_negro_pottery` | C | 051-054, 070 |
| CAMEO (Museum of Fine Arts, Boston): Mercury, Lead, Zinc (Wayback copies; the live site answers 403) | `web.archive.org/web/20260419110559/...Mercury`, `.../20260307145118/...Lead`, `.../20260610084450/...Zinc` | B | 061-063 |
| Wiktionary: कुम्हार, ओखली, भट्ठी, نقاشی (CC BY-SA 4.0) | `https://en.wiktionary.org/wiki/<word>` | C | 071-073, 076 |
| S. Saxena and others, "Assessment of Indian cooking practices and cookwares on nutritional security: A review", *J. Appl. Nat. Sci.* 13(1), 2021 | DOI 10.31018/jans.v13i1.2535 | A | 074 |
| The Hindu, "IGRMS showcases Manipur's unique pottery tradition in Mysuru" (22 November 2026) | its address | C | 075 |
| Tiwari 2025 (held) | DOI 10.33545/26648652.2025.v7.i1c.182 | A | 080 |
| The Centre's transcripts 71afd3fd, e9114cd7, a36581fb, ab9e340e (held) | `/voices/<id>` | A | 040, 071-073, 076 |

**New works with a published fact: 16** (Longpi IJSDR, Larnai IJFMR, Bhaktilipi, IICD, Ovla, Gorakhpur IJFMR, three Wikipedia articles, Gaatha, three CAMEO pages, Wiktionary कुम्हार and भट्ठी, The Hindu); 12 if CAMEO and Wiktionary count once each. Two more (the clay doll study, the cookware review) wait on 035b, 036b and 074b.

## Gaps: what was searched and what is still open

- **G59 mercury.** No Indian study of mercury exposure in this craft or in Indian craft workers handling amalgam was found (searched: "Nizamabad mercury health", "mercury exposure artisans India amalgam", "mercury gilding India craftsmen", Hindi "निजामाबाद पारा जस्ता"; the held Times of India 2024 and Tiwari 2025 say nothing on it). Sent instead: IICD's advice (017), CAMEO's hazard records (061-063). Lookup gives PubChem's GHS lines for mercury (H330 fatal if inhaled, H372 organ damage on repeated exposure) if a builder needs them; not proposed, since PubChem's page is script-drawn and the gate may not find the quote. India's Minamata ratification not sent (lesson 46: too general).
- **G60 lead.** BIS IS 9806 (2001) is at `law.resource.org/pub/in/bis/S02/is.9806.2001.pdf`; not read or sent (a general standard; lesson 46). Kin facts on lead already on Blue Pottery's page (`2854d270` CGCRI removed lead; `be5ebab9`) can be cited with `--with Blue-Pottery-Of-Jaipur`.
- **G61 posture.** No study of Indian potters' (wheel) musculoskeletal disorders was found; the nearest is Krishnanagar's clay doll makers (035, 036). Blue Pottery's held body-part study (`cfbadfcd`, `f700b2d7`) is a kin comparison by `--with`.
- **G62 refractory ceramic fibre.** Nothing found naming its use or guidance in India; only Ovla's solid-fuel and LPG-kiln lines (018, 019) and Gaatha's Khavda smoke and dust (044). Fig. 56 falls back as the storyboard says.
- **G63 Bidri.** The Bidriware page holds 152 facts (CHEMISTRY 15); cite them with `--with Bidriware`. 016 adds the comparison in three sources. No open bidri picture came up for "bidri ware silver inlay huqqa base".
- **G64 NBPW.** 020, 032-034. No NBPW picture on Commons or Openverse by search ("Northern Black Polished Ware sherd").
- **G65 San Ildefonso.** 029-031, 069, 079. The Commons scan of Guthe's *Pueblo Pottery Making* (1925) quotes the book: black-on-black "first used by Maria and Julian Martinez of San Ildefonso, in June, 1921", against Wikipedia's 1910 and 1918 (031): a differ, if Guthe's text is read.
- **G66 Longpi.** 001-009, 015, 055-057, 075; and Meghalaya's Larnai black pottery as a further kin (010-014, 058, 064-066, 077). No GI for Longpi was found.
- **G67 Kutch.** Khavda (041-050, 067, 068). No living black ware of Kutch found; Khavda's black is a painted soil (043), its Harappan cousin black-on-red (042, 067).
- **G68 Gorakhpur.** 021-028, 078. Wikipedia has no Gorakhpur terracotta article. KalaVigyan's `Gorakhpur-Terracotta` page exists with 0 facts.
- **G69 concept atlas.** The site's. Kin pages found: Bidriware, Blue-Pottery-Of-Jaipur, Agra-Marble-Inlay, Khurja-Pottery (5 facts), Black-Pottery (0), Gorakhpur-Terracotta (0).
- **G70 glossary.** Platts on DSAL is refused by robots.txt; Platts on archive.org (`platts-a-dictionary-of-urdu-classical-hindi-and-english-1884`, Part 1 djvu.txt, 5.2 MB) is truncated at 20,539 lines and its OCR garbles the transliterations, so it cannot be quoted. Wiktionary reads (it cites McGregor and Hindi Shabdsagar): कुम्हार (potter; Urdu کمہار), ओखली (mortar; Urdu اوکھلی), भट्ठी (Urdu بھٹھی; no gloss), उपला (no gloss), نقاشی (Urdu; from Persian نَقَّاش, painter); नक्काशी and नक़्क़ाशी have no Wiktionary page. Sent: 037 (Kalam, Nakashi), 038 (Talaab), 039 (Kunda), 040 (सुतुवा, छोलनी), 047 (chak), 071-073, 076. The transcripts' machine renderings gloss further words (kora, pora, pual, farukha, kudal, hawaz, chipri, upla, kanda, araus, reh, tasla, phawda), all already held in English; the builders can show their Devanagari as translations of held facts (lesson 25).
- **G71** is the owner's: no reader of Hindi and Urdu yet.
- **G72 Nizamabad pictures.** None on Commons or Openverse ("Nizamabad black pottery Azamgarh", "black clay pottery Uttar Pradesh silver engraved vase"); the V&A API has no record for "Azamgarh" and none for Nizamabad pottery; the Met's API answered 410. Open.

## Open pictures for the kin figure (for the pictures lane; none given)

| Slot | Picture | Licence and credit |
|---|---|---|
| P34 Longpi | `https://commons.wikimedia.org/wiki/File:Longpi_Blackstone_Pottery.jpg` | CC BY-SA 4.0, VinPrasad |
| P35 Kutch (Khavda) | `https://commons.wikimedia.org/wiki/File:Khavda_pottery_from_Ludia_village_in_Gujarat.jpg`; Flickr `https://www.flickr.com/photos/43109416@N00/3417070962` | CC BY-SA 4.0, VinPrasad; CC BY 2.0, nevil zaveri |
| P33 San Ildefonso | `https://commons.wikimedia.org/wiki/File:Pueblo_Pottery_Making_(1925)_plate_8a_-_San_Ildefonso_polished_black_ware_with_matte_designs.jpg`; `https://commons.wikimedia.org/wiki/File:SanIldefonsoBowl1.jpg`; SAAM plate by Julian and Maria Martinez `https://americanart.si.edu/collections/search/artwork/?id=16387` | public domain; CC BY-SA 2.5; CC0 |
| barro negro (world) | `https://commons.wikimedia.org/wiki/File:Barro_negro_de_Oaxaca.JPG`; `https://commons.wikimedia.org/wiki/File:Barro_Negro_y_normal-San_Bartolo_Coyotepec-Oaxaca-Mexico.jpg` | CC BY 3.0, Slevinr; CC BY-SA 3.0, Gengiskanhg |

## For other lanes (found while reading; not proposed by this lane)

- **SMK:** IICD paragraph 22: at 700-800 °C the ceramic wool is removed, the lid opened, dried goat dung put in and the lid closed, "The oxygen supply diminishes and carbon created in the earthen pots sticks to the product's surface"; paragraph 20: ceramic wool replaced sand and sacks. Ovla line 88 states the reaction "3Fe2O3 + CO → 2Fe3O4+CO2" (lines 84-87 call Fe3O4 "Iron (III) Oxide"; a source error, keep as written); line 142: their LPG kiln reached 770 °C in 5 hours; lines 64-65: a slip of 30 kg yellow clay, 5 kg mango bark, 1 kg each of bamboo and Aarush leaves and 350 g of Khar soda. CAMEO Mercury paragraph 3: "Mercury forms alloys, called amalgams, with most metals except iron and platinum" (Fig. 49).
- **PHML:** Ovla line 33 says the GI was granted in 2013 (the registry says 2015: a differ); lines 94-96: only five potters had visiting cards, in Hindi, and they pack in newspaper and wood shavings; lines 22-28: the Nawab of Azamgarh and the King of Kutch story. Live Hindustan (Hindi) on Nizamabad's women in black pottery, `livehindustan.com/.../story-empowerment-through-art-women-in-black-pottery-shine-in-azamgarh-201788804712202.html`; News18 Hindi on the PM's gift list.
- **MM:** Ovla lines 69-70: women apply mustard oil before polishing with a dry cloth.

## Every proposal

Ch. / home is the storyboard's chapter and home figure.

| Key | Proposal | Field | Gap | Ch. / home | Fact | Outcome |
|---|---|---|---|---|---|---|
| khr-001 | 17ebb0d1 | OVERVIEW | G66 | 17 / 87 | Longpi, two villages of Ukhrul, Manipur: Ham-Pai made without the wheel | published, `f86c7d2f` |
| khr-002 | ee82ce84 | MATERIALS | G66 | 17 / 87 | Longpi paste: ground black serpentine stone and a special brown clay | published, `3c76ec63` |
| khr-003 | 15c546de | MATERIALS | G66 | 17 / 87 | serpentine gives strength, brown clay binds; 3:2 pit clay, 3:3 surface clay | published, `369768b2` |
| khr-004 | 4edf0972 | PROCESS | G66 | 17 / 87 | bonfire until red, covered with dried leaves to blacken, rubbed with Machi Ni (Lithocarpus edulis) | published, `7d65a700` |
| khr-005 | 85204413 | PROCESS | G66 | 17 / 87 | polished three times: Ham Lel, bones, stone, bee wax | published, `7e9402bd` |
| khr-006 | 9b084884 | HISTORY | G66 | 17 / 87 | main cooking ware of neighbouring Naga tribes before aluminium and steel | published, `112bbc55` |
| khr-007 | a31bcc36 | SOCIETY | G66 | 17 / 87 | once men only; now men and women in Loree Kaju, men only in Lori Seiri | published, `84b7861d` |
| khr-008 | 944533f9 | CLIMATE | G66 | 17 / 87 | clay stored before the rains, when pits fill with water (mirror of `c42df340`) | **refused**, NOVELTY (stockpiling before the rains held) |
| khr-009 | 7e5ebd9c | PROCESS | G66 | 17 / 87 | clay pounded in the Shimkhur, a bowl-shaped log (mirror of the okhli) | **refused**, NOVELTY (pounding to powder held; Shimkhur the only new detail) |
| khr-010 | d9eb4e5a | OVERVIEW | G66 (kin) | 17 / 87 | Larnai and Tyrshang, West Jaintia Hills: women's black pottery, khiew larnai or khiew ranei | published, `b907e7c6` |
| khr-011 | 697432be | MATERIALS | G66 (kin) | 17 / 87 | Sung Valley black clay 40-50 ft deep, serpentine 100 g to 1 kg | published, `1cb27454` |
| khr-012 | 140afed2 | PROCESS | G66 (kin) | 17 / 87 | not blackened in a kiln: fired pots dipped in Sohlia bark (Myrica nagi) solution | published, `4e61d596` |
| khr-013 | 6df721ca | SOCIETY | G66 (kin) | 17 / 87 | women make the pots, men gather the raw materials | published, `5b3601eb` |
| khr-014 | 8cd3ebf1 | PROCESS | G66 (kin) | 17 / 87 | hand-moulded, shade-dried, burnished, open-air wood firing | published, `f2506de1` |
| khr-015 | 39ec7fed | OVERVIEW | G66 | 17 / 87 | Bhaktilipi: Nizamabad and Longpi, two references, not the same craft | **refused**, NOVELTY (Nizamabad and Longpi already named as black wares) |
| khr-016 | 1e663f10 | DESIGN | G63 | 17 / 86 | likened to Bidri of Karnataka (IICD, Ovla), though material and process differ (Bhaktilipi) | **refused**, NOVELTY (Bidri comparison held: TOI, Ceramics Technical, Watt) |
| khr-017 | 8958e99b | HEALTH | G60 | 11 / 52 | IICD: black pottery as safe for cooking as red earthenware; nakashi's lead, zinc, mercury harmful | published, `419d5ce8` |
| khr-018 | 5c7e9d45 | HEALTH | G62 | 11 / 56 | Ovla: solid fuels cause pollution, dangerous for the potters' health | published, `3cb39393` |
| khr-019 | c9499faa | HEALTH | G62 | 11 / 56 | Ovla: a low-cost LPG kiln designed for a healthier process | published, `50ca8e18` |
| khr-020 | cf77b6de | HISTORY | G64 | 17 / 87 | Ovla: NBPW in the Mauryan period (400 BCE); PGW Vedic (1500-600 BCE) | published, `aa475e12` |
| khr-021 | 25774a3f | OVERVIEW | G68 | 17 / 87 | Gorakhpur terracotta: Aurangabad village, Bhathat block, ~200 households; elephants, horses (2024) | published, `ab278c48` |
| khr-022 | d7bc0b44 | PROCESS | G68 | 17 / 87 | Gorakhpur: firing gives orange, red, yellow or brown (the red to Nizamabad's black) | published, `9ca2cd70` |
| khr-023 | 694197e3 | MATERIALS | G68 | 17 / 87 | Gorakhpur: porous clay and kabis clay from the ponds of Aurangabad, Bharwalia, Budhadih | published, `bc8b7dc1` |
| khr-024 | 14d211a0 | CLIMATE | G68 | 17 / 87 | Gorakhpur: pond clay only in May and June (mirror of `3bc59afb`) | published, `387632cc` |
| khr-025 | 0127d64b | ECONOMICS | G68 | 17 / 87 | Gorakhpur: Rs. 2500 a trolley of clay (2024) | published, `cf0468df` |
| khr-026 | 1533a440 | POLICY | G68 | 17 / 87 | Gorakhpur: ODOP 2018; GI tag 20 April 2020 | published, `d4a74781` |
| khr-027 | 42c361c3 | PHYSICS | G68 | 17 / 87 | Gorakhpur: traditional kilns, no temperature control, 10-40% breakage (2024) | published, `29878510` |
| khr-028 | 6f857f6c | ECONOMICS | G68 | 17 / 87 | Gorakhpur: cow dung cakes once free, now bought (mirror of `cfe83cc5`) | **refused**, QUOTES ("fuelPreviously" is one word in the PDF text); re-sent as 028b |
| khr-029 | 0c7a250b | PROCESS | G65 | 17 / 87 | San Ildefonso: pit fire smothered with powdered dung, less oxygen, same heat, black clay | published, `a8f5e4ff` |
| khr-030 | a4f3a175 | CHEMISTRY | G65 | 17 / 87 | Pueblo smudging: metal sheets, damp manure, smoke carbon | published, `94330581` |
| khr-031 | 6de644d8 | HISTORY | G65 | 17 / 87 | María and Julián Martinez, 1910, cow-dung fire; perfected 1918 | published, `6518e8fa` |
| khr-032 | cb2f5acd | HISTORY | G64 | 17 / 87 | NBPW: luxury burnished ware of an Iron Age culture, c. 700-200 BCE (differs from khr-020) | published, `91c75d1d` |
| khr-033 | 331806f1 | GEOGRAPHY | G64 | 17 / 87 | NBPW sites in UP: Ayodhya, Sravasti, Kausambi, Varanasi and others | **refused**, NOVELTY ("too general": NBPW sites not about this craft) |
| khr-034 | 0a158788 | PHYSICS | G64 | 17 / 87 | proto-NBPW, 12th-8th c. BCE: black with red spots from firing problems | published, `18bd4218` |
| khr-035 | 7f8e59a2 | HEALTH | G61 | 11 / 55 | 50 clay doll sculptors of Krishnanagar: shoulder and lower back pain most | **refused**, QUOTES (cited at the DOI, whose landing page lacks the text); re-sent as 035b at the PDF |
| khr-036 | 4b1a2164 | HEALTH | G61 | 11 / 55 | postures medium risk; 15 min break after 2 h suggested (mirror of `4b118386`) | **refused**, QUOTES (same); re-sent as 036b |
| khr-037 | 6f9b0917 | DESIGN | G70 | 18 / 93 (glossary); 7 / 29 | Kalam, the needle; Nakashi, the potters' word for the sgraffito | published, `07f109a8` |
| khr-038 | a27ac06a | GEOLOGY | G70 | 18 / 93; 3 / 9 | Talaab (pond or wetland) clay for plasticity; sandy clay of the river Tamas for large pots | published, `28654091` |
| khr-039 | d4bee07a | PROCESS | G70 | 18 / 93; 8 / 33 | Kunda, the saggar chamber, 40 cm by 70 cm, in a 1 m pit | published, `9495bd52` |
| khr-040 | 43e9d56b | PROCESS | G70 | 18 / 93; 5 / 22 | सुतुवा, घोंट, छोलनी: sutuwa, ghont, chholni, the scraping tools (71afd3fd 0:49–2:51) | **refused**, NOVELTY (sutuwa, ghont, chholni already in `26cb093f`) |
| khr-041 | 78883a34 | HISTORY | G67 | 17 / 87 | Gaatha: Khavda pottery traces its origins to the Indus Valley; Harappan similarities | published, `a06fc5a0` |
| khr-042 | 52729912 | DESIGN | G67 | 17 / 87 | Harappan black painted ware: red base, black geometric designs (black as paint, not smoke) | published, `1a226428` |
| khr-043 | d3e345c1 | MATERIALS | G67 | 17 / 87 | Khavda: Geru coat; paints from white and black soils | **refused**, NOVELTY (geru slip held from AIACA) |
| khr-044 | cd0268c7 | HEALTH | G61/G62 (kin) | 11 / 56; 17 / 87 | Khavda potters: extreme heat; dust, gas and smoke from the bhatti | published, `55fa988b` |
| khr-045 | ec7f5e6b | CLIMATE | G67 | 17 / 87 | Khavda: clay more saline with the change in climate | published, `e89a6afe` |
| khr-046 | 7ada11c0 | GEOLOGY | G67 | 17 / 87 | Khavda: rann ki mitti from a nearby lake, dug in dry seasons | published, `91804b3b` |
| khr-047 | b0678062 | PROCESS | G67, G70 | 17 / 87; 18 / 93 | chak in Kutchi, Urdu and Hindi; spokes wheel and stone wheel (mirror of `e79b1e0a`) | published, `9eb77d05` |
| khr-048 | 9a0a04fe | SOCIETY | G67 | 17 / 87 | Khavda: men make, women paint | published, `c705d182` |
| khr-049 | 4bbf2874 | PHYSICS | G67 | 17 / 87 | Khavda pit firing: 100-200 pots, cow and goat dung, sealed with water and mud, 2-3 days, to 900°C | published, `6f1e6603` |
| khr-050 | ed0d081f | PROCESS | G67 | 17 / 87 | Khavda beating: phaglo paddle, kunehra anvil, wood ash; thermal shock | published, `74074a10` |
| khr-051 | ed2e70a6 | HISTORY | G65 (world) | 17 / 87 | Barro negro, Oaxaca: grey matte until Doña Rosa's 1950s polish before firing | published, `f1dca849` |
| khr-052 | 691b31b1 | PHYSICS | G65 (world) | 17 / 87 | quartz-stone polish before dry, lower firing: shiny black not grey, more breakable (mirror of the ghont) | published, `50673553` |
| khr-053 | cad87e9e | GEOLOGY | G65 (world) | 17 / 87 | barro negro's black is in the clay: deoxygenated sediment, red iron oxides turned black | published, `6222c268` |
| khr-054 | efb17da9 | PHYSICS | G65 (world) | 17 / 87 | unpolished cantaros resist liquid and ring like a bell (mirror of `38c3f8ff`) | published, `dcad45c3` |
| khr-055 | ca2f5056 | DESIGN | G66 | 17 / 87; 7 / 31 | Longpi engraving done before the paste is dry (buffalo head, spear, necklace) | published, `303eb2f4` |
| khr-056 | 74875beb | CLIMATE | G66 | 17 / 87 | Longpi: dry wind cracks pots; wet cloths slow drying | published, `6c4b5bcf` |
| khr-057 | 4479634e | ECONOMICS | G66 | 17 / 87 | Longpi barter: pigs, dogs, clothes, grain for pots | published, `8d12e642` |
| khr-058 | 4e3bed2c | MATERIALS | G66 (kin) | 17 / 87 | Meghalaya: 1.25 tons of clay a potter a year, backyard pits (2025) | published, `afe72389` |
| khr-059 | 387a0f04 | HEALTH | G60 | 11 / 52 | Bhaktilipi: decorated black pottery may carry materials not for food; ask the maker | published, `24fe8954` |
| khr-060 | 52694567 | HISTORY | G64 | 17 / 87 | Ovla: Egypt's black-topped (3rd millennium BCE), Greek black-figure (6th c. BCE) | **refused**, NOVELTY ("too general": Egyptian and Greek black wares) |
| khr-061 | d9b88e7e | HEALTH | G59 | 11 / 53 | CAMEO: mercury highly toxic by inhalation and skin absorption; mouth, spasms, saliva | published, `7d2d0322` |
| khr-062 | 55931e6b | HEALTH | G60 | 11 / 53 | CAMEO: lead's cumulative toxicity (dust, fumes, salts); anemia, weakness, vomiting, convulsions | published, `910ca49d` |
| khr-063 | 99217874 | HEALTH | G59/G60 | 11 / 53 | CAMEO: powdered zinc flammable, toxic fumes when burned | published, `b00f0762` |
| khr-064 | ad17d514 | HISTORY | G66 (kin) | 17 / 87 | Meghalaya: began in Larnai; Shylla clan to Tyrshang in the 19th century; mother to daughter (mirror of the Kutch migration) | published, `96ce1810` |
| khr-065 | 79754b1d | SOCIETY | G66 (kin) | 17 / 87 | Larnai and Tyrshang: literacy 98.33%, the young not interested (2025) | published, `a86eff1f` |
| khr-066 | 42a242d1 | ECONOMICS | G66 (kin) | 17 / 87 | Larnai and Tyrshang family incomes, Rs. 20,000 to above Rs. 100,000 (2025) | published, `aab262a5` |
| khr-067 | 513b8de2 | HISTORY | G67 | 17 / 87 | Nani Rayan, Khavda taluka: 1st-century red ware and black-on-red ware | published, `deb5e090` |
| khr-068 | 6bc487cf | ECONOMICS | G67 | 17 / 87 | Khavda potters lose to steel and brass (mirror of `f62b808f`'s lost everyday wares) | published, `c8320557` |
| khr-069 | 6cc644a1 | PHYSICS | G65 | 17 / 87 | Martinez polishing: silver-black, lustrous, light-reflecting; iron-bearing slip on the matte | published, `811519d4` |
| khr-070 | 253df95c | PROCESS | G65 (world) | 17 / 87 | barro negro: a month to clean the earth, about twenty days a piece | **refused**, QUOTES (a footnote mark [3] splits the quote); re-sent as 070b, split |
| khr-071 | e1babad1 | SOCIETY | G70 | 18 / 93, 94 | कुम्हार (kumhar): Wiktionary "potter", Urdu کمہار, Sanskrit कुम्भकार; the makers' word (e9114cd7 1:23–2:52) | published, `95c43285` |
| khr-072 | 1433cae1 | PROCESS | G70 | 18 / 93, 94 | ओखली (okhli): Wiktionary "mortar", Urdu اوکھلی; the kavish pounded in it (a36581fb 13:23–15:12) | **refused**, DUPLICATE of `8d0eac52` and `b6b3d53a` (okhli held; glosses only) |
| khr-073 | f8de6b1b | PROCESS | G70 | 18 / 93, 94 | भट्ठी (bhatti): Urdu بھٹھی, Sanskrit भ्रष्ट्र; the makers' kiln (ab9e340e 0:48–0:51) | published, `13963b87` |
| khr-074 | a7191b5e | HEALTH | G60 | 11 / 52 | 2021 review: earthen, copper, iron and soapstone cookwares leach no toxic trace elements | **refused**, QUOTES (the DOI landing page lacks the citation line); re-sent as 074b at the PDF |
| khr-075 | 7d2718cd | SOCIETY | G66 | 17 / 87 | IGRMS Mysuru exhibits Longpi (Nov 2026); Tangkhul Naga; particularly by men | published, `1748b974` |
| khr-076 | ee095cbb | DESIGN | G70 | 18 / 93, 94 | नक्काशी (nakashi) by hand (71afd3fd 5:16–6:01); Urdu نقاشی from Persian نَقَّاش, painter | **refused**, NOVELTY ("too general": a word's etymology) |
| khr-077 | cb42c359 | SOCIETY | G66 (kin) | 17 / 87 | Larnai and Tyrshang: 86 artisans, 49 families (2025) | published, `66afdcd4` |
| khr-078 | bad0b4e5 | POLICY | G68 | 17 / 87 | Gorakhpur: 80 workers, 2 government clay machines, few electric wheels (2024) | **refused**, QUOTES ("machineryThe" is one word in the PDF text); re-sent as 078b |
| khr-079 | e306a111 | PHYSICS | G65 | 17 / 87 | Popovi Da's gunmetal black: knowing when to cut the oxidation (mirror of the goat-dung timing) | published, `5613f325` |
| khr-080 | 23288b67 | POLICY | G59-G61 | 11 / 55 | Tiwari 2025: potters should get insurance for health and product damage | published, `818dc3c2` |
| khr-028b | 0af3f3cf | ECONOMICS | G68 | 17 / 87 | 028 re-sent, quote starting at "cow dung cakes" | published, `c67157c3` |
| khr-035b | bfb85928 | HEALTH | G61 | 11 / 55 | 035 re-sent at the PDF with its DOI | not settled at the one read (17:08 UTC); for the settle pass |
| khr-036b | 9bdea75b | HEALTH | G61 | 11 / 55 | 036 re-sent at the PDF with its DOI | not settled at the one read (17:08 UTC); for the settle pass |
| khr-070b | bd6c7d3c | PROCESS | G65 (world) | 17 / 87 | 070 re-sent, quote split at the footnote | not settled at the one read (17:08 UTC); for the settle pass |
| khr-074b | c9436d3a | HEALTH | G60 | 11 / 52 | 074 re-sent at the PDF with its DOI | not settled at the one read (17:08 UTC); for the settle pass |
| khr-078b | 285493d4 | POLICY | G68 | 17 / 87 | 078 re-sent, quote starting at "artisans" | not settled at the one read (17:08 UTC); for the settle pass |

# Nizamabad Black Pottery: research lane SMK (science, materials and kiln)

Lane SMK, 2026-12-09, from about 15:40 to 16:50 UTC. It owns gaps G01 to G22 (`research-gaps.md` section 2). Keys are `nbp-smk-NNN`; the method is `research-brief.md`.

## Result

- **Sent: 55 proposals**, 52 facts and 3 re-sends (015b, 031b, 032b), in nine batches between 16:02 and 16:34 UTC. Every quote was checked before sending: `read_source`'s quote check for fetched sources, and a local match for the supplied texts and the transcript (`.../scratchpad/nbp/smk/build.mjs`, 52 facts, 0 problems).
- **Outcomes,** read once each between 16:27 and 16:45 UTC, after the queue had taken them:
  - **35 published**, all PROVISIONAL and approved at once (two kept as sources differ: 047 against seven other accounts of the black, 048 against `1b919d43` and `eae71def`);
  - **20 refused** (17 distinct facts): 11 by NOVELTY, 7 by DUPLICATE (four of them against PHML's facts from the same colonial texts, sent minutes earlier), 2 by QUOTES because archive.org timed out (re-sent unchanged as 031b and 032b, which then met NOVELTY);
  - **none held** for a reviewer.
- **BOTANY**, missing at the start, now holds 003 and 019 (and PHML's `9b5b8d5e` from the 1903 catalogue).
- **New works for the page: 9.** Tripathi and Singh 2018 (*Current Science*, supplied); Saraswati 1966 (Anthropological Survey of India); Watt 1903 (*Indian Art at Delhi*); Dobbs 1895; Watt's *Dictionary of the Economic Products of India* (1889, supplied); the Times of India 2024; the IANS report on NIT Rourkela (2025); AIACA's craft note; Wikipedia. PHML cites Dobbs and the 1903 catalogue too, from other copies.
- **Spent:** about 45 `read_source` calls carrying about 75 quote checks (roughly 120 source reads), 12 `search_sources` calls, 2 `supply_source` calls. Downloads by curl from archive.org and currentscience.ac.in cost no reads.
- **For the lead (gate behaviour):** two NOVELTY refusals contradict their own reasons. 015b: "the proposed strengthening purpose is the only part that could be new and it is not stated by any held fact"; 044: "a physical purpose not stated by any held fact, but ... adds no new detail". Neither was re-sent a second time.

## The works this lane brought

The page's science rests on very few studies of Nizamabad ware itself. The lane found the one modern measurement of the kabiz and six colonial and mid-century technical surveys that describe the black, the slip, the oil and the inlay in the craft's own name.

| Work | Cited at | Grade | Facts |
|---|---|---|---|
| Vibha Tripathi and Parul Singh, "Analysing the black polished pottery of proto-historic-early historic India", *Current Science* 114(11), 2018, pp. 2373 to 2380, DOI 10.18520/cs/v114/i11/2373-2380 | `https://doi.org/10.18520/cs/v114/i11/2373-2380` (supplied, `9f0d6f0b`, BLOCKED_SITE: robots.txt of currentscience.ac.in and i-scholar.in refuse the fetcher; PDF in `.../scratchpad/nbp/smk/dl-cs2018/`) | A | 001 to 010, 042, 043 |
| Baidyanath Saraswati (and N. K. Behura), *Pottery Techniques in Peasant India*, Anthropological Survey of India Memoir 13, 1966 | `https://archive.org/download/tribal.potterytechnique0000baid/tribal.potterytechnique0000baid_djvu.txt` | A | 017 to 026, 044 |
| George Watt, *Indian Art at Delhi, 1903* (official catalogue of the Delhi exhibition) | `https://archive.org/download/indianartatdelhi00indi_0/indianartatdelhi00indi_0_djvu.txt` (the Getty copy, cleanest OCR of three) | A | 028 to 032 |
| H. R. C. Dobbs, *A Monograph on the Pottery and Glass Industries of the North-Western Provinces and Oudh*, 1895 | `https://archive.org/download/in.ernet.dli.2015.107101/...djvu.txt` (the DLI copy; the IGNCA copy's OCR is unusable) | C (the record names no publisher) | 036 to 040 |
| George Watt, *A Dictionary of the Economic Products of India*, vol. II (1889), "Clay" | `https://archive.org/details/DictionaryOfTheEconomicProductsOfIndia2` (supplied, `4e96fede`, ARCHIVE: the reader stops before p. 366 of the 2.4 MB text) | C | 045, 046 |
| *Azamgarh: a Gazetteer* (District Gazetteers of the United Provinces, vol. XXXIII), 1911 | `https://archive.org/download/dli.ministry.07345/GR050_djvu.txt` | A | 033 to 035, none published (PHML had sent the same lines from another copy) |
| George Birdwood, *The Industrial Arts of India*, new edition, Part II (1884) | `https://archive.org/download/industrialartsof00birduoft/...djvu.txt` (held) | A | 047 |
| The Times of India, "Forget the pot & kettle, black is the calling in Nizamabad" (Lucknow, 24 April 2024) | its address | C | 012, 013, 014 |
| Ceramics Technical 2014 (Balasubramaniam), the Wayback copy MM used | `https://web.archive.org/web/20260107074146id_/https://www.thefreelibrary.com/...` | C | 048 to 050 |
| Tiwari 2025 (held), Incredible India (held), Wikipedia, AIACA's craft note | their addresses | A, C, C, C | 011, 015, 027, 041 |
| The Centre's interview 8eabe17c | `/voices/8eabe17c-...` | A | 016 |

**Overlap with PHML.** PHML mined the same 1911 gazetteer (another copy), Dobbs 1895 and Chatterjee 1908 for history in the same hour, and also sent their process lines (the gazetteer's black pebbles `71285429`, the mercury-tin amalgam `73e23ae3`, Chatterjee's amalgam before the kiln `1ac893cb`). SMK's 033, 035 and 036 were refused as duplicates of PHML's facts (`71285429`, `73e23ae3`, `1c2b871a`), and 031b met PHML's `9b5b8d5e` from the 1903 catalogue. SMK then stopped mining the colonial texts and sent only the lines PHML had not: Dobbs's oily cells (037) and oil smear (038), Watt's Dictionary (045, 046) and Birdwood's oilseed cake (047), all published. A builder should treat the PHML and SMK facts from these texts as one set.

## Not found, or found and not readable

- **Prasad and Maiti 1998 (G01) in full.** The CGCRI repository's PDF is "Restricted to Registered users only" (a "Request a copy" button); Taylor & Francis answers 403. Its abstract is fully used (`519499c2`, `48f252de`, `e939a6b5`).
- **S. S. Das, "Nizamabad Pottery", *Transactions of the Indian Ceramic Society*, 1942, DOI 10.1080/0371750x.1942.11011944** (found by search; not read: T&F 403, no open copy). The only other technical paper on the craft. With the 1998 PDF it is what G01, G02, G12 and G20 need; the Centre or the owner could request both and supply them.
- **Bhardwaj, *Aspects of Ancient Indian Technology* (1979)**, which compares the ware with NBPW (the TOI 2024 report, smk-014): on archive.org only as a borrowable book (`aspectsofancient0000bhar`).
- **Kanungo et al., "Northern Black Polished Ware: A Technological Enigma", *Asian Perspectives* 2024**: MUSE gives one line; ScholarSpace and BHU's repository answer with a bot check or time out.
- **Geedh 2015, Deccan College thesis on clay composition and firing of present-day potters** (Shodhganga 10603/127499): bot-blocked; whether it covers Nizamabad is unknown.
- **Government pages that do not answer from here**: DC Handicrafts' Nizamabad page (timeout, also for curl), the Azamgarh District Export Action Plan (exporthubs.gov.in), CGWB's Azamgarh brochure (TLS), NABARD's GI page (TLS).
- **Not sources**: YourStory 2026 ("Nucleus AI" byline), RIPA's GI brochure (a sales brochure), Scribd copies.

## Gaps G01 to G22: where each stands

Keys in this table are published unless marked refused.

| Gap | Status | What was found, or searched |
|---|---|---|
| G01 the 1998 clays in full | **Open (supply).** | Abstract used up; PDF restricted (above). Dobbs's line that Nizamabad's ornamental ware used a whitish flaky clay from one small pond named after Bhairopur is held as PHML's `1c2b871a` (SMK's 036 refused as its duplicate). |
| G02 a later study | **Partly.** | Tripathi and Singh 2018, the only measurement of Nizamabad material found: an EDX analysis of a pre-fired kabiz (001, 002). Das 1942 found, unread. OpenAlex, Crossref, CORE, DOAJ, Zenodo and web searches for Nizamabad, Azamgarh, kabiz and black clay found nothing else. |
| G03 the mica | **Open.** | Only Dobbs's "whitish flaky clay" (`1c2b871a`). No mineralogy; CGWB unreachable. |
| G04 the kabiz soil | **Partly (accounts, no mineralogy).** | A yellow levigated ochre, sometimes in a tank bed (017); yellow earth, a form of fuller's earth (030); with the held red soil (`206a3f4f`) and peeli mitti (`a929bba6`). The gazetteer's rust-coloured earth was refused as held (034). Why it shines in the dark: nothing. |
| G05 soda in the slip | **Partly.** | Reh is "natural soda" (004); reh is sodium carbonate, sulphate and chloride with calcium and magnesium salts, found on alluvial soils (020); "crude carbonate of soda" in kabis (030). The slip's purpose against porosity was refused (044). Deflocculation: no source for an Indian slip. |
| G06 levigation | **Open.** | The 1966 recipe sours the kabis for about a fortnight, then dries, pulverises and sifts it (018), a different method from the Centre's settling; no source on particle settling. |
| G07 the three plants | **Covered for names; open for chemistry.** | "Ahhatoda zeglanica medic" (003); aam ka chal, bans ka patta, arsa (019); PHML's `9b5b8d5e` holds the 1903 vasaka (*Adhatoda Vasica*) line (SMK's 031 and 031b refused). Mango-bark tannin: no source naming the craft. |
| G08 carbon | **Partly.** | The black is now explained, source by source: oily cells taking up smoke carbon (037); organic matter in the clay itself (045); mustard oilseed cake (047); the same slip red in oxidation and black in reduction (021); oil pyrolysis to carbon monoxide and soot (051); the bridge to NBPW (014). Measured carbon only in kin black slipped ware of UP (006, 007). Refused: 016, 028, 033, 049. Nizamabad's own black: unmeasured. |
| G09 iron | **Partly (kin).** | NBPW holds more iron than BSW, cores less than surfaces (008); the Latif Shah core 8.42% Fe, its slip 0.38 to 1.42% (043); the kabiz 5.24% Fe (002). 009 refused. No Mössbauer or XRD of Nizamabad ware. |
| G10 the oil | **Covered.** | 022, 023, 037, 038, 047, 051, 052. Refused: 015 and 015b (strength), 032 and 032b, 039, 050. |
| G11 burnish and temperature | **Partly.** | Burnishing and organic slip give lustre (010); the pebble or glass-bead burnisher oiled instead of the pot (023). Gloss against temperature: not found. |
| G12 the firing temperature | **Partly (accounts only).** | Around 600 °C (011); "all night" (012); low because the pot is closed (048, kept as sources differ with 011 and 012); held 750 °C and 850 °C. No thermocouple record. |
| G13 the sealed pot | **Covered (accounts).** | A closed jar in the kiln keeps the flame off the ware (029); a sealed iron vessel with cow dung, straw and wood chips (052); fuels (041). Refused: 026 (north-western India's jar) and 040 (Dobbs's jar, a duplicate of 029). |
| G14 ceramic blanket | **Open.** | Nothing names its use by Indian potters. |
| G15 electric kiln | **Partly.** | NIT Rourkela's air-depleted chamber with oil pyrolysis, set beside Nizamabad (051). Its patent abstract (500 to 1000 °C, 7 hours, waste oil; nitrkl.ac.in IntellectualProperty id=2) names no craft, so it was not sent. PHML has the CFC's tunnel kiln. |
| G16 overfiring | **Open.** | Nothing beyond the makers' account. |
| G17 the ring | **Open.** | Nothing beyond the makers' account. |
| G18 amalgams | **Partly.** | A white powder of mercury and lead, applied only on fired pots (024); tin and mercury "in imitation of metal bidri-ware" (046); lead or tin amalgams (027); "Bindri" (013); PHML's mercury-tin amalgam lines (`73e23ae3`, `1ac893cb`). How mercury takes up the metals: no craft source. Refused: 025, 035. |
| G19 measured inlay | **Open.** | |
| G20 porosity, water | **Open.** | Both candidates refused (039, 044). No measurement. |
| G21 groove size | **Open (field kit).** | |
| G22 the section | **Partly (kin).** | BSW: a black slip over a grey or blackish grey core (042); carbon in the slip, none in the core (007). Nizamabad's own sherd: the field kit (G33). |

## For other lanes (each owner to act; SMK edited nothing of theirs)

- **PHML:** the Times of India 24 April 2024 report (500 registered artists, the local facilitation centre, a 10-inch vase at Rs 1,500, the G7 gift of 2022); Watt 1903 names Azamgarh with Sewan, Khulna, Aligarh, Ratnagiri, Madura and Tavoy as reputed black-pottery centres; Dobbs 1895, section II: "the case of this pottery is nearly as hopeless as that of Chunar" and the Grecian style taught to the potters; Dobbs's trade line ("From Nizamabad brown and black pottery ornamented with silver foil is hawked ..."). Unreachable: DAP Azamgarh, DCH page, CGWB brochure.
- **KHR:** *Current Science* 106(3) 2014, p. 428 (geochemistry of NBPW: ferrous silicate, carbon deposition, iron-rich biotite mica, cooling in a reducing atmosphere) is robots-blocked; its PDF is in `.../scratchpad/nbp/smk/dl-cs2014/` for a `supply_source`. Saraswati 1966: Kutch's "bana", a yellow ochre that burns shining red (G67), and the north-western jar firing (smk-026). Kalita and Devi 2026 (*History of Science and Technology*, CC BY) names Nizamabad (twigs, rice husks). NIT Rourkela's report also names Nixi (Tibet) black pottery.
- **MM:** Saraswati 1966: Nizamabad and Patan "famous for their skill" in engraving furrowed designs; the needle; patterns cut on leather-hard green ware; its glossary gives Azamgarh tool names (pir, thapi, china). The Times of India 2024 puts the carving before the clay coat and the oil (Fig. 31's order). Ceramics Technical: the area also makes red and stone-burnished pottery; Outlook: the usual red terracotta too.
- **The lead:** the two Trans. Ind. Ceram. Soc. papers (1942, 1998) are the page's missing laboratory data; ask the Centre to request them.

## Every proposal

"Ch. / home" is the storyboard's chapter and home figure. Payloads are `.../scratchpad/nbp/smk/batch-*.json` (051 and 052 were sent with one locator per quote rather than the file's grouped locator), proposal ids `ids-all.tsv`, outcomes `outcomes.tsv`, the facts `facts.mjs`.

| Key | Proposal | Field | Gap | Ch. / home | Fact | Outcome |
|---|---|---|---|---|---|---|
| smk-001 | 62cf0311 | MATERIALS | G02 | 9 / 41 | A 2018 study in Current Science analysed the kabiz slip of Nizamabad black ware by EDX and SEM, beside … | published, `1e9271d5` |
| smk-002 | 0ef5b22c | CHEMISTRY | G02, G05 | 4 / 14 | In that Current Science analysis, the pre-fired kabiz of modern Nizamabad black ware showed a high … | published, `3a8c9f46` |
| smk-003 | 1e48dce9 | BOTANY | G07 | 4 / 15 | The Current Science study describes the kabiz of Nizamabad black ware as made of very fine clay, mango … | published, `3510bb68` |
| smk-004 | b52ac0b4 | CHEMISTRY | G05, G42 | 4 / 16 | The Current Science study names the soda in the kabiz of Nizamabad black ware as a natural soda called reh. | published, `a71d4e0a` |
| smk-005 | a3cbaa90 | CHEMISTRY | G07, G08 | 4 / 15 | The Current Science study concludes that the organic material Nizamabad potters use provides minerals … | published, `c00b6645` |
| smk-006 | 4d4a42c1 | CHEMISTRY | G08 | 9 / 41 | Comparing ancient black wares of Uttar Pradesh with Nizamabad's slip, the study found carbon in fairly … | published, `24bd9793` |
| smk-007 | d4e30e26 | CHEMISTRY | G08, G22 | 9 / 44 | In Early Iron Age black slipped ware from Latif Shah in Chandauli district, the slip held 30.65% carbon … | published, `9b0359ca` |
| smk-008 | 79522997 | CHEMISTRY | G09 | 9 / 41 | The Current Science study found more iron in northern black polished ware samples than in black slipped … | published, `699ba35e` |
| smk-009 | e7bd3207 | CHEMISTRY | G09 | 9 / 41 | The Current Science study concludes that iron was present in the clay used for black wares (BSW, BRW or … | **refused**, NOVELTY (covered by 699ba35e, iron varies by ware and core) |
| smk-010 | 99467026 | PHYSICS | G11 | 6 / 27 | The Current Science study reads burnishing as giving ancient black slipped ware a smooth, shining surface, … | published, `a603ff5a` |
| smk-011 | 8e5e0712 | PHYSICS | G12 | 8 / 34 | A review of Nizamabad's black pottery business says the pots get their black colour not from any coating … | published, `1b919d43` |
| smk-012 | adf38d43 | PHYSICS | G12 | 8 / 34 | The Times of India reports that Nizamabad's pots are put into ovens all night, at very high temperatures … | published, `eae71def` |
| smk-013 | bc94c852 | DESIGN | G18 | 10 / 47 | The Times of India reports that the silver work on Nizamabad's pottery is called Bindri, though its method … | published, `c0cd7c6d` |
| smk-014 | a1950341 | HISTORY | G08 (bridge to NBPW; KHR G64) | 9 / 43 | The Times of India cites Hari C Bhardwaj's Aspects of Ancient Indian Technology (1979) as writing that the … | published, `f4eb81f7` |
| smk-015 | 93bda17d | MATERIALS | G10 | 6 / 26 | Incredible India says a layer of mustard oil applied to the dried pot imparts both strength and lustre. | **refused**, NOVELTY (oil for shine held in 33ca3bf8); re-sent sharpened to strength with Outlook as 015b |
| smk-015b | 3b1698d6 | MATERIALS | G10 | 6 / 26 | 015 sharpened to strength, with Outlook Traveller as a second publisher | **refused**, NOVELTY (the judge's own reason says strength "is not stated by any held fact"; not re-sent again) |
| smk-016 | edb8fa2b | CHEMISTRY | G08 | 9 / 42 | A Nizamabad black potter at the Centre's 2026 workshop said the potters would welcome something from which … | **refused**, NOVELTY (read as covered by b4bfc677, the hoped-for chemical, and the smoke facts) |
| smk-017 | f3121f37 | MATERIALS | G04 | 4 / 13 | Pottery Techniques in Peasant India calls kabis a yellow levigated ochre, sometimes available in a tank … | published, `1ba42c99` |
| smk-018 | 0070766f | PROCESS | G06 | 4 / 17 | Pottery Techniques in Peasant India says Nizamabad potters made a very good slip by souring kabis with … | published, `5f1756a2` |
| smk-019 | e7fbb4fa | BOTANY | G07 | 4 / 15 | The same survey glosses the Nizamabad slip's plant parts: aam ka chal is the bark of the mango tree, bans … | published, `3fc3c8da` |
| smk-020 | aa5d0f3f | CHEMISTRY | G05, G42 | 4 / 16 | The survey describes reh, whose decanted water went into the Nizamabad slip, as a saline efflorescence of … | published, `51d5c6bd` |
| smk-021 | 40955996 | CHEMISTRY | G08 | 1 / 1 | The survey calls the kabis slip the secret of Nizamabad's highly lustrous red and black pottery: a slipped … | published, `b0de1b0e` |
| smk-022 | 15330c7f | PHYSICS | G10 | 6 / 26 | Pottery Techniques in Peasant India says Nizamabad potters anoint the dried kabis-slipped pot with mustard … | published, `f9f19f01` |
| smk-023 | a3da85ff | PROCESS | G10, G11 | 6 / 25 | The survey adds that instead of anointing the pot, the Nizamabad and Patan potters sometimes besmear their … | published, `73a732a5` |
| smk-024 | 27ec4f3a | MATERIALS | G18, G19 | 10 / 48 | Pottery Techniques in Peasant India says Nizamabad potters, famous for their inlay work, prepare a white … | published, `a20cc988` |
| smk-025 | 8607f92a | PROCESS | G18 | 10 / 47 | Pottery Techniques in Peasant India says a pinch of the inlay powder is pasted well into the impressions … | **refused**, NOVELTY (filling by hand, washing and polishing held) |
| smk-026 | f90f1511 | PHYSICS | G13 | 8 / 40 | Pottery Techniques in Peasant India describes north-western Indian potters firing black polished … | **refused**, DUPLICATE of eae71def (read the kin jar firing as the same smoke firing) |
| smk-027 | 66ead7d0 | MATERIALS | G18 | 10 / 49 | Wikipedia's article on Nizamabad black clay pottery says the grooves are filled with a silvery powder of … | published, `d63e2c29` |
| smk-028 | 60aa06b2 | CHEMISTRY | G08 | 9 / 43 | Indian Art at Delhi names Azamgarh among places in India reputed for black pottery, whose black it says is … | **refused**, DUPLICATE of db3b6553 (confined smoke) |
| smk-029 | 1122a8f0 | PHYSICS | G13 | 8 / 33 | Indian Art at Delhi says that in the finer work of Sewan and Azamgarh the articles are fired in a closed … | published, `032106bc` |
| smk-030 | 1560ba44 | MATERIALS | G05, G04 | 4 / 14 | Indian Art at Delhi says this black pottery is first washed with kabis, comprised of yellow earth (a form … | published, `a5bef19b` |
| smk-031 | 6039fb84 | BOTANY | G07, G10 | 4 / 15 | Indian Art at Delhi says vegetable substances such as mango bark are claimed to give kabis its polishing … | **refused**, QUOTES: archive.org fetch timed out (30 s); re-sent unchanged as 031b |
| smk-031b | 85f91599 | BOTANY | G07, G10 | 4 / 15 | 031 unchanged (the first fetch timed out) | **refused**, NOVELTY (PHML's 9b5b8d5e, from the same 1903 catalogue, holds the bamboo and vasaka leaves) |
| smk-032 | 18c4d651 | PHYSICS | G10 | 6 / 26 | Indian Art at Delhi notes that oil, largely used on such pottery, seems to change its consistence or grain … | **refused**, QUOTES: archive.org fetch timed out (30 s); re-sent unchanged as 032b |
| smk-032b | 9d93f1c3 | PHYSICS | G10 | 6 / 26 | 032 unchanged (the first fetch timed out) | **refused**, NOVELTY (read as covered by the oily-cell and oil-cake facts) |
| smk-033 | dd244fc2 | CHEMISTRY | G08 | 9 / 43 | The Azamgarh district gazetteer says Nizamabad's black colour is produced by grinding black pebbles, … | **refused**, DUPLICATE of 71285429 (PHML's gazetteer fact, same pebble method) |
| smk-034 | 73eff8ed | MATERIALS | G04 | 4 / 13 | The Azamgarh district gazetteer says a dark terra-cotta colour is produced by smearing Nizamabad's unbaked … | **refused**, NOVELTY (kabiz with oil and terra-cotta read as held) |
| smk-035 | ee9c4b4b | MATERIALS | G18 | 10 / 49 | The Azamgarh district gazetteer says that after baking, silver foil or an amalgam of mercury and tin is … | **refused**, DUPLICATE of 73e23ae3 (PHML, same gazetteer line) |
| smk-036 | 54d01cc7 | MATERIALS | G01, G03 | 3 / 7 | Dobbs's monograph on the pottery and glass industries says Nizamabad's ornamental ware uses a whitish … | **refused**, DUPLICATE of 1c2b871a (PHML, same Dobbs line) |
| smk-037 | 5ce33bdc | CHEMISTRY | G08, G10 | 9 / 42 | Dobbs's monograph says Azamgarh's black is a burnt colour, produced by making an oily or resinous … | published, `075e81c4` |
| smk-038 | da899334 | MATERIALS | G10 | 6 / 26 | Dobbs's monograph says that, to make an oily substance permeate the clay for this black, the vessels to be … | published, `4107053e` |
| smk-039 | e9feeb10 | PHYSICS | G10, G20 | 9 / 46 | Dobbs's monograph says that owing to the oil with which they are soaked, black vessels are stronger than … | **refused**, NOVELTY (oil-soaked black ware stronger, read as covered by the oily-cell facts) |
| smk-040 | 5b7478f1 | PHYSICS | G13 | 8 / 33 | Dobbs's monograph says that for fine wares two or three articles go into a jar whose mouth is sealed with … | **refused**, DUPLICATE of 032106bc (SMK's own Watt 1903 sealed jar, 029) |
| smk-041 | 40fbae88 | MATERIALS | G10, G13 | 9 / 42 | AIACA's craft note on Azamgarh pottery of Nizamabad lists local alluvial clay, a red ochre or geru slip, … | published, `26593d09` |
| smk-042 | 86afb4bd | MATERIALS | G22 | 9 / 44 | The Current Science study describes black slipped ware as turned on a fast wheel and given a smooth black … | published, `b7f6e8a4` |
| smk-043 | b9c88297 | CHEMISTRY | G09 | 9 / 41 | In the Latif Shah black slipped ware the study analysed, iron was high in the core (8.42%), while the slip … | published, `bb9a5e96` |
| smk-044 | f86a4bb3 | PHYSICS | G20 | 4 / 19 | Pottery Techniques in Peasant India, describing slips such as the Nizamabad potters' kabis, says the … | **refused**, NOVELTY (the judge's reason contradicts itself: "not stated by any held fact" yet "no new detail"; not re-sent, for the settle pass to judge) |
| smk-045 | 833653a4 | CHEMISTRY | G08 | 9 / 43 | Watt's Dictionary of the Economic Products of India says the black pottery made at Azimgarh owes its … | published, `1e87b848` |
| smk-046 | 5d47d361 | MATERIALS | G18 | 10 / 49 | Watt's Dictionary of the Economic Products of India notes that black pottery is often etched and a … | published, `860ceac4` |
| smk-047 | 15da85ad | CHEMISTRY | G10, G13 | 9 / 42 | Birdwood's The Industrial Arts of India says the fine black colour of Azimghar pottery is obtained by … | published, `7a39a318 (sources differ with seven black accounts)` |
| smk-048 | 8abd46e1 | PHYSICS | G12, G13 | 8 / 35 | Ceramics Technical says that because the black pottery is baked in a closed pot, it is fired at a low … | published, `af665471 (sources differ with 1b919d43 and eae71def)` |
| smk-049 | 1256b354 | CHEMISTRY | G08 | 9 / 43 | Kamaladevi Chattopadyay's Handicrafts of India, as quoted in Ceramics Technical, says the vegetable matter … | **refused**, NOVELTY (the GI journal's black oxide b88239b9 covers it) |
| smk-050 | 7b6ab5fd | PHYSICS | G10, G11 | 6 / 28 | Ceramics Technical says the cotton-cloth rub and mustard seed oil give the pot an appealing natural colour … | **refused**, NOVELTY (oil and cloth sheen held in f9f19f01; the wood-like colour read as an impression) |
| smk-051 | 5b7ff555 | CHEMISTRY | G15, G10 | 8 / 39 | An IANS report on NIT Rourkela's eco-friendly black-terracotta method, which it sets beside Nizamabad's … | published, `501ca26a` |
| smk-052 | 1e9c63a4 | PROCESS | G13 | 8 / 40 | The IANS report describes Nizamabad's semi-finished wares as coated with a glaze of clay and native … | published, `cd2b686a` |

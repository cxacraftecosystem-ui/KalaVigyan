# Nizamabad Black Pottery: research lane S2 (science, silver and health), second wave

Lane S2, 2026-12-09, from about 17:20 to 18:15 UTC. It fills chapters 3, 4 and 8 to 11 (`research-gaps.md` section 10.2). Keys are `nbp-s2-NNN`; the method is `research-brief.md`. Working files (payloads, ids, the quote checker) are in `.../scratchpad/nbp/s2/work/`: `b1.py` holds every fact, `batch-*.json` the payloads as sent, `fullids.txt` the proposal ids.

## Result

- **Sent: 65 proposals**: s2-001 to s2-063 in six calls (17:43 to 18:06 UTC), and two QUOTES re-sends (004b, 022b, 18:08). None refused at intake. Every quote was checked before sending: `read_source`'s quote check or page for fetched sources (Ovla, CAMEO, IS 9806, WHO, Wikipedia, the two Research Square preprints), and a local match for the supplied texts (`work/b1.py`, `lib.py`).
- **Outcomes, read once at 18:06 to 18:08 UTC** (the page brief, then `get_proposal` on the keys of 001 to 037 not in it):
  - **29 published** of the 37 decided (001 to 037), all PROVISIONAL and approved at once; 001 kept as sources differ with the makers' recipe (`d76c9e2c`) and AIACA (`26593d09`).
  - **8 refused:** 6 by NOVELTY (002, 017, 020, 029, 036; 032 as "too general"), 2 by QUOTES (004, 022), both re-sent once as 004b and 022b after their fixed quotes passed `read_source`.
  - **28 still queued at the read:** 038 to 063, 004b and 022b. The settle pass reads them by key (`work/fullids.txt`).
- **Two NOVELTY reasons contradict themselves** (002: pouring "is not stated by any held fact, so it adds a new detail"; 036: "the candidate's call for intervention is a new detail"), as smk-015b and smk-044 did. Not re-sent; for the lead.
- **A quote rule learned:** the matcher treats a word glued to a footnote number ("matter17", "colour12") as one word, so a quote must end after the number, not before it. For `lessons.md`, with the em-dash rule in `state.md`.
- **New works for the page: 7** with a fact sent, 4 of them already published: *Current Science* 2014 (NBPW geochemistry), IS 9806 (2001), Sahu and others 2013, Rupani 2023 (published); WHO's Bhutan case study (2020) and two CC BY preprints, Keeladi's thermal analysis (2026) and a pottery-kiln simulation (2021) (queued). Also two new CAMEO pages (Amalgam, published; Tin, queued) of a held work.

## Sources this lane read

| Work | Cited at | Grade | Keys | New to the page? |
|---|---|---|---|---|
| Arman Ovla and others, "Black Pottery of Nizamabad, India" (IIT Kanpur, Lisbon conference, 2023) | its PDF at `scholar-event.s3.amazonaws.com/.../Black_Pottery_of_Nizamabad__India_3.pdf` | C | 001-013, 038, 039 | held |
| IICD, "Insights on Black Pottery By Master Craftsperson at IICD" (3 April 2020) | `https://www.iicd.ac.in/insights-on-black-pottery/` | B | 014-020, 040-045 | held |
| S. S. Rai, G. K. Rai, A. C. Pandey, U. C. Chattopadhyaya, "Geochemical studies of the ancient Indian glazed ware", *Current Science* 106(3), 2014, pp. 428-434 | `https://www.currentscience.ac.in/Volumes/106/03/0428.pdf`, supplied (`47d83725`, BLOCKED_SITE: robots.txt; 13 passages from the journal's PDF in SMK's `dl-cs2014`) | A | 021-031, 046 | **new** |
| CAMEO (Museum of Fine Arts, Boston): Mercury, Amalgam, Zinc, Tin, Lead (Wayback copies) | `web.archive.org/web/<stamp>/https://cameo.mfa.org/wiki/<name>` | B | 032, 033, 047-049 | CAMEO held (Mercury, Lead, Zinc); Amalgam and Tin are new pages of a held work |
| BIS, IS 9806 (2001), permissible limits of toxic materials released from ceramicware in contact with food | `https://law.resource.org/pub/in/bis/S02/is.9806.2001.pdf` | C | 034 | **new** |
| S. Sahu and others, "A comparative ergonomics postural assessment of potters and sculptors in the unorganized sector in West Bengal, India", *JOSE* 19(3), 2013 | DOI 10.1080/10803548.2013.11077001, supplied (`271a7476`, the abstract; PubMed unreadable by the fetcher, publisher 403) | A | 035, 036 | **new** |
| G. Vijay and others, "Thermogravimetric and Differential Scanning Calorimetric Analysis of Archaeological Pottery Samples from Keeladi, Tamil Nadu, India", Research Square preprint, 2026, CC BY | DOI 10.21203/rs.3.rs-8132400/v1 (its PDF; the text drops the "fi" ligature, so quotes avoid "fired" and "firing") | B | 060, 061 | **new** |
| K. Govind and others, "Design and Simulation of Pottery Kiln", Research Square preprint, 2021, CC BY | DOI 10.21203/rs.3.rs-593830/v1 | B | 062, 063 | **new** |
| WHO, "Occupational health risk in metal artisanal workplaces in Bhutan" (Chemicals Road Map case study, 2020), CC BY-NC-SA 3.0 IGO | `https://iris.who.int/server/api/core/bitstreams/8f9155c9-f546-4124-b76e-d759f9ccf7cf/content` | B | 054-058 | **new** |
| Wikipedia, "Nizamabad black clay pottery" | its address | C | 059 | held |
| M. P. Rupani, "Challenges and opportunities for silicosis prevention and control: need for a national health program on silicosis in India", *J Occup Med Toxicol* 2023, CC BY 4.0 | DOI 10.1186/s12995-023-00379-1, supplied (`4bd1e336`, one paragraph; BMC loops on redirects for the fetcher) | A | 037 | **new** |

**Not re-mined:** Tripathi and Singh 2018 (`9f0d6f0b`): its unused lines are the Gotihwa (Nepal) firing temperature of 900 to 950 °C, outside the supplied passages and outside India, and a fibre seen in one slip; neither sent.

## Chapters against target, and the named gaps

**Published at the read (18:08 UTC), by chapter:** ch. 3: 1 (027); ch. 4: 3 (001, 018, 019), at target; ch. 8: 8 (003, 006-010, 014, 015), 5 more queued; ch. 9: 10 (005, 016, 021, 023-026, 028, 030, 031), 6 more queued with the two re-sends; ch. 10: 1 (033), 5 queued; ch. 11: 3 (034, 035, 037), 6 queued. Other lanes' chapters: ch. 2: 013; ch. 7: 011; ch. 15: 012.

Sent by chapter (home figure in "Every proposal"): ch. 3: 3; ch. 4: 4; ch. 8: 15; ch. 9: 16; ch. 10: 7; ch. 11: 10. Sent for other lanes' chapters from this lane's own sources (one source, one lane): ch. 2: 1 (013); ch. 5: 1 (041); ch. 6: 2 (042, 052); ch. 7: 2 (011, 043); ch. 15: 2 (012, 020).

**Chapter 3, Pond clay (needs 10; 3 sent).** Named gap: 7 to 9 short (1 published, 2 queued).
- Still missing: the 1998 tables (G01, the owner's copy of Prasad and Maiti); which mica, how large (G03, P2's surveys); the makers' further words on judging a pond (the Centre's transcripts are M2's source).
- Sent: the kin mica of northern black polished ware (027, and 051 where the same study did not find it aligned), and IICD's clay preparation (040).
- Searched: `search_sources` scholarly for "characterization of clay used by traditional potters Uttar Pradesh Ganga plain XRD mineralogy terracotta" (nothing naming the district or its potters); OpenAlex and CORE turn up only the 1998 paper's record (`core.ac.uk/works/66836613`, no text). Tripathi and Singh 2018's unused lines hold no clay data for Nizamabad.

**Chapter 4, Kabiz (needs 3; 4 sent).** At target: 001, 018 and 019 published (002 refused). A second published recipe (001, Ovla: 30 kg yellow clay, 5 kg mango bark, 1 kg each of bamboo and Aarush leaves, 350 g Khar soda) now differs from sb-007 and sb-008; IICD's soaking "after some days" (018) differs from the makers' seven or eight hours. G04 (why the soil shines), G05 and G06 (soda as deflocculant, levigation) and G07's chemistry stay open: no source names them for this or an Indian slip.

**Chapter 8, The sealed fire (needs 10; 15 sent).** 8 published, 5 queued (017 refused). New: the ceramic blanket in Nizamabad kilns from two more sources (003, 014) and its insulation in the IIT Kanpur gas kiln (008); a measured stage temperature, 700 to 800 °C when the goat dung goes in (015), and the gas kiln's 770 °C in 5 hours (007); the next-day opening (017); traditional Indian bonfire kilns' fuel use and breakage (063). Still open: a thermocouple record of the matka firing (G12), overfiring and the ring beyond the makers (G16, G17; 029 gives only a kin "metallic sound").

**Chapter 9, Why black (needs 15; 16 sent).** 10 published, 6 queued with the re-sends (029 refused). New: the iron reaction as Ovla writes it (004, 005, with its source error, "Iron (III) Oxide" for Fe3O4, left in the quote); IICD's carbon on the surface (016); northern black polished ware's chemistry from *Current Science* 2014 (021-026, 028, 030, 031, 046, 050); Keeladi's Black-and-Red Ware, reduced in the core, and its porosity (060, 061; 061 also serves Fig. 46, G20). Still open: the carbon, iron and section of Nizamabad ware itself (G08, G09, G22): no measurement exists outside the owner's two papers.

**Chapter 10, Silver without silver (needs 15; 7 sent).** Named gap: 9 to 14 short (1 published, 5 queued).
- Sent: what an amalgam is (033, published; 032 on mercury itself was refused as "too general", so the queued 047-049 on the metals' look may meet the same), the four metals' look (047-049), IICD's three-metal mix and water rub (045), and Wikipedia's account that the equal-part inlay came from Gujarat under Aurangzeb (059).
- Missing: a measured composition of the inlay (G19); the Deepak film's proportions (G34); Fig. 50's stills; metal prices now (G52, left by rule).
- Searched: "Nizamabad black pottery silver lines zinc mercury artisans health" and "Nizamabad black pottery ... inlay" (web; the hits, Lokpriya, The Wire, YourStory, Swadesh, Folkartopedia, Incredible India, are P2's, M2's or held); museum conservation records: the V&A API (`O449318`, the held huqqa base, gives "Earthenware, glazed and painted" and no analysis; "Azamgarh" 0 hits; "Nizamabad" only Deccan manuscripts), the Met (first wave, 410); Wikipedia's Shisha and Bidriware articles (no mercury; Bidriware's facts come by `--with`).

**Chapter 11, Mercury, lead and the hand (needs 12; 10 sent).** Named gap: 3 to 9 short (3 published, 6 queued).
- Sent: India's lead-release standard for ceramic foodware (034); potters' posture in West Bengal (035, 036); silicosis among Gujarat's pottery workers (037); kiln smoke and Indian rural potters' health (062); and, as the nearest study of artisans handling a mercury amalgam, WHO's Bhutan case study (054-058).
- Missing: mercury exposure in Indian amalgam work (G59); refractory ceramic fibre guidance in India (G62).
- Searched: Europe PMC for Indian potters' musculoskeletal, respiratory, kiln-smoke and mercury or lead studies (four queries; only Sahu 2013 and the silicosis review name Indian potters); `search_sources` scholarly "musculoskeletal disorders potters India" (only the held clay-doll study); web for Khurja potters' silicosis (none) and Bidri workers' health (an oral-health study, findings not given); PubChem's GHS record (`pug_view` JSON: the reader refuses application/json); Morgan Thermal Ceramics' Indian SDS for ceramic fibre blanket (`morganthermalceramics.com/media/bfqjywpa/450-ghs-indian.pdf`, behind a Cloudflare check: 403 to curl, WebFetch and so to the gate). **The owner could supply that SDS** (`supply_source`); it would close G62 for Fig. 56.

**Named in the brief, not chased:** Prasad and Maiti 1998 and Das 1942 (the owner's library copies).

## For other lanes and the lead

- **Lines this lane sent in other lanes' chapters** (one source, one lane; Ovla's unassigned lines and every IICD line were this lane's): ch. 2, 013 (Ovla's three product groups); ch. 5, 041 (IICD's turning and stone burnish); ch. 6, 042 (IICD's oil and muslin) and 052 (kin leather finish); ch. 7, 011 (Ovla's motif list: peacocks, ducks, fish, chains, jewelry, Mihrab, seeds, nets, gods and goddesses) and 043 (IICD: etched freehand on the polished surface, Fig. 31's order); ch. 15, 012 (Kumhars, Prajapati, OBC) and 020 (years to master). M2 and P2 count these in their chapters and do not re-send them.
- **Told twice, partly:** s2-011 (`b1638922`, Ovla's motif list: plants, shapes, birds, fish, chains, Mihrab, seeds, nets, gods) and M2's `4a6cfd48` (the same Ovla line's circles, ovals and lines) both published from one slide. Fig. 30 cites both as one list; nothing to retract.
- **A reaction for the structure pass:** s2-005 (`bc66969e`) quotes Ovla's "3Fe2O3 + CO → 2Fe3O4+CO2"; `propose_structure` can add it as the page's reaction, naming that fact, with the source's own error ("Iron (III) Oxide" for Fe3O4) left in the quote and out of the formula.
- **Sources seen to be other lanes'** (not read here): The Wire, Lokpriya, YourStory, Swadesh, Folkartopedia and NABARD (P2 and M2 hold copies in `scratchpad/nbp/p2/dl` and `m2/dl`).
- **For the lead (the owner):** Morgan Thermal Ceramics' Indian safety data sheet for its ceramic fibre products (`morganthermalceramics.com/media/bfqjywpa/450-ghs-indian.pdf`) is behind a Cloudflare check; a copy given by `supply_source` would let Fig. 56 cite the blanket's hazard from an Indian supplier (G62).
- **For the lead (gate behaviour):** PubMed abstracts and BMC articles are not readable by the fetcher (PubMed: quote not in the page; BMC: TOO_MANY_REDIRECTS), and PubChem's `pug_view` JSON is refused as application/json. This lane supplied the two health papers' passages instead (`271a7476`, `4bd1e336`), read from Europe PMC.
- **Kin labels.** 021-031, 046 and 050-052 are northern black polished ware's chemistry, the ware Bhardwaj likens to Nizamabad's (`f4eb81f7`); 060 and 061 are Keeladi's Black-and-Red Ware; 054-058 are Bhutan's metal artisans. Each statement names the ware; the builder shows them as the kin ware's, beside Nizamabad's own (004, 005, 016).

## Spent

- **Reads:** about 50 source reads (`read_source`: 3 pages, about 45 quote checks). Ovla, IICD, CAMEO, BIS and WHO texts were fetched by curl for local checks, at no read cost.
- **Searches:** 7 `search_sources` (the paid web route was spent for the hour; Europe PMC's REST search and WebSearch were used instead), 4 `supply_source`.
- **Proposals:** 65 in 7 calls (20, 17, 12, 9, 1, 4, 2), 17:43 to 18:08 UTC. No intake refusal. Outcomes read once: the page brief (3 pages) and 9 `get_proposal` calls.

## Every proposal

"Ch. / home" is the storyboard's chapter and home figure. Payloads: `work/batch-*.json`; proposal ids: `work/fullids.txt`.

| Key | Proposal | Field | Source | Ch. / home | Fact | Outcome |
|---|---|---|---|---|---|---|
| s2-001 | 746e05d6 | MATERIALS | Ovla | 4 / 14 | A conference paper on Nizamabad's black pottery gives the slip's materials as 30 kilograms of yellow clay, 5 … | published, `5181f406` (sources differ with `d76c9e2c` and `26593d09`) |
| s2-002 | 28f8a1a9 | PROCESS | Ovla | 4 / 18 | The same paper says Nizamabad's potters pour the slip over big pots, while smaller ones are simply dipped into it … | **refused**, NOVELTY (its reason calls pouring over big pots "not stated by any held fact ... a new detail"; contradicts itself, not re-sent) |
| s2-003 | 4d8c340f | PROCESS | Ovla | 8 / 40 | In the paper's account of the saggar firing, cow-dung chunks go into the chamber with the pots, which is closed with … | published, `4bfbda0e` |
| s2-004 | bd2b3ef0 | CHEMISTRY | Ovla | 9 / 41 | The paper says iron in the slip and clay is ferric oxide, Fe2O3, with a red surface in oxidation, but changes to … | **refused**, QUOTES ("Fe3O4 in the statement appears in none of its quotes": the statement's "Fe3O4," against the quote's "(Fe3O4)."); re-sent as 004b with the formula as the quote writes it |
| s2-005 | d10356e1 | CHEMISTRY | Ovla | 9 / 41 | The paper says iron in this reduced form creates the black lustre on the pots, a process it calls the reduction of … | published, `bc66969e` |
| s2-006 | 31e2a142 | PHYSICS | Ovla | 8 / 39 | The paper says its LPG kiln for the potters helps in oxidation and enhances an effective reduction, with temperature … | published, `3f512820` |
| s2-007 | b1dfc7f5 | PHYSICS | Ovla | 8 / 39 | The paper's authors fired their gas kiln for 5 hours to reach 770 °C, and made both black and saggar ware in it. | published, `4f815768` |
| s2-008 | 6fc20194 | PHYSICS | Ovla | 8 / 38 | The paper's gas kiln was insulated with a one-inch-thick ceramic fibre blanket under chicken wire mesh, and a brick … | published, `baccdbbd` |
| s2-009 | cce318f2 | PHYSICS | Ovla | 8 / 39 | The paper's cross-draft gas kiln needed a chimney to pull air through it, moving the hot gases out while drawing in … | published, `d14877ce` |
| s2-010 | b30ac251 | PROCESS | Ovla | 8 / 39 | The gas kiln was built on a raised brick platform 30 cm high, 150 cm wide and 200 cm long, with clay as mortar and a … | published, `3d678349` |
| s2-011 | 02cd819c | DESIGN | Ovla | 7 / 30 | The paper lists Nizamabad's patterns as plants and foliage, geometric shapes, birds like peacocks and ducks, fish … | published, `b1638922` (M2's `4a6cfd48` quotes Ovla's same motif line for the shapes and lines) |
| s2-012 | 8dd7cbde | SOCIETY | Ovla | 15 / 73 | The paper says Nizamabad's potters, known as Kumhars, are Hindus who use Prajapati as their surname, the Prajapati … | published, `6b38f82d` |
| s2-013 | 4e0644b9 | OVERVIEW | Ovla | 2 / 2 | The paper sorts Nizamabad's pottery into decorative pots and vessels, customary products for rituals, and … | published, `a06a580f` |
| s2-014 | 5d80833d | PROCESS | IICD | 8 / 38 | IICD says that after the firing pit is lit, sand and sacks were earlier used to insulate it, but the master … | published, `914e9098` |
| s2-015 | 2e25a654 | PROCESS | IICD | 8 / 34 | In IICD's account, when the pit reaches 700-800 degrees Celsius the ceramic wool is removed, the earthen pot opened, … | published, `5db31663` |
| s2-016 | 64099069 | CHEMISTRY | IICD | 9 / 42 | IICD says that once the goat dung is sealed in, the oxygen supply diminishes and carbon created in the earthen pots … | published, `9a542636` |
| s2-017 | 9d68d6c3 | PROCESS | IICD | 8 / 34 | In IICD's account of the pit firing, the product is taken out the next day, when the temperature has become normal. | **refused**, NOVELTY (removal after cooling held: `9a1ab849`, `2e99f4ea`) |
| s2-018 | fa73680d | MATERIALS | IICD | 4 / 17 | IICD describes Kabbish as a slip of mango bark, bamboo leaves and fine local terracotta clay, soaked in water with … | published, `37bff7ad` |
| s2-019 | 7170adb0 | PROCESS | IICD | 4 / 18 | IICD says Kabbish is applied by dipping or pouring, and the piece is then kept in the Sun to dry, which ensures a … | published, `4680bd67` |
| s2-020 | 64e04788 | SOCIETY | IICD | 15 / 75 | IICD says Nizamabad's black pottery is not easily learned and mastered in a week, and takes years to master. | **refused**, NOVELTY (learning time held from the 2026 workshop) |
| s2-021 | ba602bc5 | CHEMISTRY | CS 2014 | 9 / 41 | A Current Science study of northern black polished ware reports Sanaullah's finding that its black coating has about … | published, `06382062` |
| s2-022 | 2f27c579 | CHEMISTRY | CS 2014 | 9 / 42 | The study reads Sanaullah as holding ferrous silicate chiefly responsible for northern black polished ware's colour, … | **refused**, QUOTES (quotes 2 and 3 ended at "matter" and "colour", glued in the text to footnote numbers "matter17", "colour12"); re-sent as 022b with the numbers kept |
| s2-023 | 3594666f | CHEMISTRY | CS 2014 | 9 / 43 | The study reports Lal's hypothesis that northern black polished ware's black gloss came from a post-firing … | published, `59b39a01` |
| s2-024 | 94e179e4 | CHEMISTRY | CS 2014 | 9 / 41 | The study reports Hegde's claim that northern black polished ware's black is due to magnetic oxide of iron (Fe3O4) … | published, `bb574deb` |
| s2-025 | ace8ab99 | PHYSICS | CS 2014 | 9 / 41 | The British Museum Laboratory, the study says, suggests northern black polished ware was dipped unfired in a … | published, `30f27105` |
| s2-026 | 97147d13 | CHEMISTRY | CS 2014 | 9 / 43 | Bhardwaj, the study reports, separated northern black polished ware's slip with hydrofluoric acid and showed it came … | published, `60f4e47d` |
| s2-027 | 6e89b735 | MATERIALS | CS 2014 | 3 / 8 | Analysing sherds from Kausambi and Rajgir, Gills and Urch concluded northern black polished ware's black is due to … | published, `72464ac4` |
| s2-028 | 6ff80adf | PHYSICS | CS 2014 | 9 / 41 | Harding, examining four northern black polished sherds, suggested a three-fold firing of oxidation, reduction and … | published, `245d5991` |
| s2-029 | 2497eeaf | PHYSICS | CS 2014 | 8 / 37 | The northern black polished sherds the study analysed were all black with a shining surface, made of well-levigated … | **refused**, NOVELTY (gloss and fine clay held; the metallic sound read as implied by `38c3f8ff`) |
| s2-030 | f302fde7 | MATERIALS | CS 2014 | 9 / 44 | The study's SEM images showed northern black polished ware's glossy surface entirely fused with the core, and it … | published, `db9dab17` |
| s2-031 | b7a90e85 | PHYSICS | CS 2014 | 9 / 41 | Bimson found that a razor cuts into northern black polished ware's black but runs smoothly across Greek black gloss, … | published, `c84a3503` |
| s2-032 | 5d546b60 | CHEMISTRY | CAMEO Hg | 10 / 49 | CAMEO describes mercury as a silvery liquid metal, found naturally as cinnabar (HgS), that forms alloys called … | **refused**, NOVELTY ("too general to teach a reader anything about this craft": mercury in general) |
| s2-033 | 4390e4b0 | CHEMISTRY | CAMEO amalgam | 10 / 49 | CAMEO defines an amalgam as an alloy of mercury with another metal, such as tin, silver or lead, and says mercury … | published, `8fc060f6` |
| s2-034 | 4dde9f50 | HEALTH | IS 9806 | 11 / 53 | India's standard IS 9806 sets permissible limits for lead and cadmium release from ceramic foodware, earthenware … | published, `8603daab` |
| s2-035 | 715dc12b | HEALTH | Sahu 2013 | 11 / 55 | An ergonomics study of potters and sculptors in West Bengal's unorganized sector found their awkward work postures … | published, `07f0f320` |
| s2-036 | 737d194f | HEALTH | Sahu 2013 | 11 / 55 | The same study found significant differences in the potters' and sculptors' discomfort across body parts, and judged … | **refused**, NOVELTY (its reason calls the intervention "a new detail"; contradicts itself, not re-sent) |
| s2-037 | 9f4f41d9 | HEALTH | Rupani 2023 | 11 / 56 | A review of silicosis in India reports that Gujarat, known for its agate and pottery industries, recorded a … | published, `66ac6918` |
| s2-038 | f79c709a | PHYSICS | Ovla | 8 / 39 | The paper lists gas as a clean fuel that needs no continual stoking, is less labour-intensive than other fossil fuel … | queued at the read (18:08 UTC); for the settle pass |
| s2-039 | b9964680 | PROCESS | Ovla | 8 / 39 | The paper's gas kiln has three parts, the door, the chamber and the chimney, with a 50x50 cm space left in the … | queued at the read (18:08 UTC); for the settle pass |
| s2-040 | d7352f12 | PROCESS | IICD | 3 / 11 | IICD says preparing the clay is time-consuming because it needs very fine clay, beaten to a very fine powder and … | queued at the read (18:08 UTC); for the settle pass |
| s2-041 | 3b3f7158 | PROCESS | IICD | 5 / 23 | In IICD's account, the forms are thrown on the potter's wheel, turned in the semi-dried stage to remove excess clay, … | queued at the read (18:08 UTC); for the settle pass |
| s2-042 | bf63b242 | PROCESS | IICD | 6 / 26 | IICD says that when the slip is fully dried, mustard oil is applied with a muslin cloth and polished on to give a … | queued at the read (18:08 UTC); for the settle pass |
| s2-043 | 960eee9e | DESIGN | IICD | 7 / 31 | IICD says the patterns, motifs and designs are etched freehand on the polished surface with a pointed, needle-like … | queued at the read (18:08 UTC); for the settle pass |
| s2-044 | 0b8c7265 | PROCESS | IICD | 8 / 40 | In IICD's account of the pit firing, cow dung cakes are arranged in a pit, earthen pots holding the ready products … | queued at the read (18:08 UTC); for the settle pass |
| s2-045 | 171fe0e3 | MATERIALS | IICD | 10 / 48 | IICD says lead, zinc and mercury are mixed and filled into the etched patterns, and water is rubbed on the surface … | queued at the read (18:08 UTC); for the settle pass |
| s2-046 | f95a9f36 | MATERIALS | CS 2014 | 9 / 44 | By binocular microscope and SEM, Sharmin and Okada found two distinct layers on northern black polished ware's … | queued at the read (18:08 UTC); for the settle pass |
| s2-047 | 66db6e45 | MATERIALS | CAMEO Zn | 10 / 48 | CAMEO describes zinc as a bluish-white, lustrous metallic element, first isolated from its ores in India in the 13th … | queued at the read (18:08 UTC); for the settle pass |
| s2-048 | a9cfffea | MATERIALS | CAMEO Sn | 10 / 48 | CAMEO describes tin as a soft, white, ductile metallic element that occurs naturally as cassiterite. | queued at the read (18:08 UTC); for the settle pass |
| s2-049 | e5b32a27 | MATERIALS | CAMEO Pb | 10 / 48 | CAMEO describes lead as a soft, dense, silvery gray malleable metal that is shiny when freshly cut but quickly … | queued at the read (18:08 UTC); for the settle pass |
| s2-050 | e1a8a1b8 | PHYSICS | CS 2014 | 9 / 41 | The study judges mineral transformation due to high temperature the most probable cause of northern black polished … | queued at the read (18:08 UTC); for the settle pass |
| s2-051 | 0fda83ea | MATERIALS | CS 2014 | 3 / 8 | The study's own SEM images found no traces of mica platelets aligned parallel to the slip surface, the reason for … | queued at the read (18:08 UTC); for the settle pass |
| s2-052 | d636c317 | PROCESS | CS 2014 | 6 / 25 | The study suggests its northern black polished sherds were most probably made on fast-rotating wheels, with some … | queued at the read (18:08 UTC); for the settle pass |
| s2-053 | e3cbae23 | PHYSICS | Ovla | 8 / 39 | The paper says that with gas kilns one need not worry about ash, cinders or anything accumulating on the glaze, and … | queued at the read (18:08 UTC); for the settle pass |
| s2-054 | 11973fa4 | HEALTH | WHO Bhutan | 11 / 53 | A WHO case study of three metal casting units in Thimpu, Bhutan, which widely use mercury and lead, found elevated … | queued at the read (18:08 UTC); for the settle pass |
| s2-055 | 7b473059 | HEALTH | WHO Bhutan | 11 / 53 | The WHO case study says the artisans' families were also exposed through dust on clothing, and workers were … | queued at the read (18:08 UTC); for the settle pass |
| s2-056 | 3486df80 | HEALTH | WHO Bhutan | 11 / 53 | The Bhutanese metal artisans' most commonly reported symptoms were burning or watery eyes (58%), headaches (58%), … | queued at the read (18:08 UTC); for the settle pass |
| s2-057 | e2af50ce | HEALTH | WHO Bhutan | 11 / 53 | After the study, the Bhutanese units replaced coal heating with electric heating for amalgamation, changed personal … | queued at the read (18:08 UTC); for the settle pass |
| s2-058 | d1196143 | HEALTH | WHO Bhutan | 11 / 53 | The WHO case study recommends electroplating to reduce workers' exposure to mercury and lead, noting that … | queued at the read (18:08 UTC); for the settle pass |
| s2-059 | dbe84c7d | HISTORY | Wikipedia | 10 / 48 | Wikipedia's article on the craft says filling the carved design with powdered lead, mercury and zinc in equal … | queued at the read (18:08 UTC); for the settle pass |
| s2-060 | 88889ddb | CHEMISTRY | KE | 9 / 41 | A thermal study of 6th-century BCE pottery from Keeladi, Tamil Nadu, reads the dual-redox nature of its … | queued at the read (18:08 UTC); for the settle pass |
| s2-061 | 404c01b7 | PHYSICS | KE | 9 / 46 | In the Keeladi study, a Red Ware and the Black-and-Red Ware sample showed the higher early weight loss, 3.3-3.9%, … | queued at the read (18:08 UTC); for the settle pass |
| s2-062 | 7017d33b | HEALTH | KI | 11 / 56 | A kiln design study says most rural potters in India fire in traditional kilns with firewood or coconut husk, and … | queued at the read (18:08 UTC); for the settle pass |
| s2-063 | f24b1e5a | PHYSICS | KI | 8 / 36 | The kiln design study says India's traditional potters' kilns are bonfire kilns, open firing in a shallow pit, which … | queued at the read (18:08 UTC); for the settle pass |
| s2-004b | 2e4ec7bf | CHEMISTRY | Ovla | 9 / 41 | 004 re-sent, the formula written as the quote writes it, "Ferroso ferric oxide (Fe3O4)" | queued at the read (18:08 UTC); for the settle pass |
| s2-022b | cee2009b | CHEMISTRY | CS 2014 | 9 / 42 | 022 re-sent, its quotes ending at "matter17" and "colour12." as the text glues them | queued at the read (18:08 UTC); for the settle pass |

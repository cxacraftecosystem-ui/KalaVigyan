# Nizamabad Black Pottery: research lane fix (sources for the uncited facts)

Lane fix, 2026-12-10, about 01:05 to 01:32 IST (19:35 to 20:02 UTC on 2026-12-09). It looked for published sources for the uncited facts the build lanes wanted. The site holds 63 facts for this craft whose `citations` list is empty in `citations.json` (refreshed with `stitch.mjs --fetch --with Bidriware --with Blue-Pottery-Of-Jaipur --with Khurja-Pottery` at the start). 44 of them were wanted: by smoke (`build-smoke.md`, Figs. 35, 36, 41 and 46, and Figs. 25 and 27 under "For other lanes") and by pond (`build-pond.md`, the 21 general facts homed in chapter 3, and two in chapter 12). The other 19 are homed in figures no lane named, so they were left alone.

Keys are `nbp-fix-NNN`. Working files are in the scratchpad: `.../scratchpad/nbp/fix/ids.tsv` (key and proposal id) and `needs.tsv` (each old fact, its figure, the new keys).

## Method

- **Sources tried first:** works the page already holds that treat Indian or black-fired pottery: Saraswati and Behura's *Pottery Techniques in Peasant India* (1966; record `6228f9dd`), Kalita and Devi's review "Traditional Knowledge of Pottery Technology" in *History of Science and Technology*, 2026 (`bad6eeb4`), the Keeladi thermal study (`75287ae6`), and Bhaktilipi's explainer on black pottery in India (`81c286eb`).
- **New sources:** Dr. Anil Kumar's lecture notes on Black-and-Red Ware (University of Lucknow), and Wikipedia's "Matki (earthen pot)".
- **General source:** Shepard's *Ceramics for the Archaeologist* (`68bea796`). The page already holds general facts from it (`6fa4cd5d`, `f90a3953`). It was used only where no Indian source stated the mechanism: carbon burning out, drying shrinkage, and luster.
- **Quotes:** every quote was passed by `read_source`'s quote check before sending (65 quotes). The Saraswati text the gate reads is the archive.org OCR, so three quotes keep its errors ("finai drying", "turned far even drying", "wihin 4 to 6 hours"). The Keeladi PDF loses the "fi" ligature, so no quote holds "firing", and one quote was cut short where a page footer breaks the sentence.
- **Each fact attributes its source.** "Pottery Techniques in Peasant India says ...", "A 2026 study of pottery technology focused on India says ...". Each is filed under the field of the old fact it stands in for.

## Outcomes at the one read (20:00 UTC)

The queue moved about one proposal every 15 seconds. At the read, 6 of the 28 were decided: **4 published** (001, 003, 005, 006) and **2 refused by NOVELTY** (002, 004). 007 was being checked, and 21 were still queued. The settle pass reads the rest by the ids below (`.../scratchpad/nbp/fix/ids.tsv`).

## What was sent

28 proposals in two calls: `nbp-fix-001` to `011` and `013` to `021` (20, 19:57 UTC), then `022` to `028` and `030` (8, 19:58 UTC). Keys 012 and 029 were drafted and dropped before sending, so they are unused. None was refused at intake.

| Key | Proposal id | Field | Source | Statement, short | Outcome |
|---|---|---|---|---|---|
| `nbp-fix-001` | `ba2aa874-c847-4887-8a80-7ad66227cb63` | CHEMISTRY | Saraswati 1966 | oxidation gives oxide colours, grey or red; smoky combustion's carbon reduces the oxides, pots black | **published** (`ee571570`), kept as sources differ with `3d543291`, `1e87b848`, `075e81c4`, `1b919d43` |
| `nbp-fix-002` | `13fd0510-49dd-4e7c-9c42-88509b439ae9` | PROCESS | Saraswati 1966 | on firing day the dried pots and fuel go back in the sun | refused, NOVELTY (held facts already have sun-drying before firing) |
| `nbp-fix-003` | `5b705cdf-737e-4eda-84cc-c0097122debf` | PROCESS | Saraswati 1966 | slow fire at the start, an hour or two, then several hours intense (Madhya Pradesh) | **published** (`73ae328a`) |
| `nbp-fix-004` | `5e0b579b-0caa-4c55-bc18-5928d06270f7` | PROCESS | Saraswati 1966 | fully dried lest they blow in firing; turned for even drying | refused, NOVELTY (held `642f3c2b`: a pot not dry cracks in the bhatti) |
| `nbp-fix-005` | `8df2567b-9783-45b6-99c1-fdc0ed2be254` | PROCESS | Saraswati 1966 | hardening in the sun must be uniform; shade is safe | **published** (`6cbaf4f0`) |
| `nbp-fix-006` | `0c942c69-5b7d-4ad3-b1f4-60f7c1d655c9` | PROCESS | Saraswati 1966 | beaten when leather-hard, neither very hard nor very wet; 4 to 6 hours in dry weather | **published** (`b796d455`) |
| `nbp-fix-007` | `5748bfdb-2a46-47a5-aeb1-10d868fa8037` | PROCESS | Saraswati 1966, glossary | warping from unequal heating and shrinkage; clays vary in contraction | checking at the read |
| `nbp-fix-008` | `6c507c8a-4be3-4a89-adf6-73cd7ef0d6dc` | MATERIALS | Saraswati 1966 | ash, sand and cattle-dung temper counteract shrinkage, warping, splitting | queued at the read |
| `nbp-fix-009` | `b7e3807a-2a24-4362-b664-0aa26f453501` | PROCESS | Saraswati 1966 | too much temper makes clay short, too little and pots crack | queued at the read |
| `nbp-fix-010` | `364eea87-0eae-4bed-8f7e-a0f6ba3c56ba` | PROCESS | Saraswati 1966, glossary | dunting: cracking in firing from the cold draught of air | queued at the read |
| `nbp-fix-011` | `d4b0f4a5-037d-4472-a272-e8657ce245f2` | MATERIALS | Saraswati 1966 | fat clay highly plastic, lean clay not; souring and kneading give plasticity | queued at the read |
| `nbp-fix-013` | `a6f8bd56-65f0-4ff9-9bd3-b6c84b50e051` | CHEMISTRY | Kalita and Devi 2026 | bound water expelled, kaolinite to metakaolinite, clay permanently non-recyclable | queued at the read |
| `nbp-fix-014` | `f7fc87e2-5221-49de-84f4-bde17d9699bb` | MATERIALS | Kalita and Devi 2026 | first major firing gives porous biscuit ware | queued at the read |
| `nbp-fix-015` | `951ff51b-afd5-4627-967d-d7319c6cd613` | MATERIALS | Kalita and Devi 2026 | clay cleaned of pebbles and roots, clays blended, temper against shrinkage and cracking | queued at the read |
| `nbp-fix-016` | `925b9810-6fbb-4e66-a72f-e98e1b9fcb6d` | PROCESS | Kalita and Devi 2026 | kneaded by hand and foot like dough to a uniform consistency | queued at the read |
| `nbp-fix-017` | `ae643b73-d292-4028-95c9-e6621c4bbbdd` | PROCESS | Kalita and Devi 2026 | dried carefully for even moisture loss, against distortion | queued at the read |
| `nbp-fix-018` | `0e47906d-465c-42ee-b9c6-b2cdcd65f34b` | CHEMISTRY | Kalita and Devi 2026 | iron changes oxidation number with atmosphere; no oxygen gives carbon-rich black | queued at the read |
| `nbp-fix-019` | `1c697c8f-e546-4d3d-9b30-3bac6ecd5bfd` | MATERIALS | Kalita and Devi 2026 | kaolinite the principal pottery clay; its layers give plasticity and drying shrinkage | queued at the read |
| `nbp-fix-020` | `61598b9f-3ca5-427e-8277-58a32e3829ce` | CHEMISTRY | Keeladi TGA-DSC, 2026 | endothermic peaks at 553-557 °C, kaolinite dehydroxylation, strongest in Black-and-Red Ware | queued at the read |
| `nbp-fix-021` | `09b0b3be-308b-4f14-aa76-dc11942829b3` | CHEMISTRY | Keeladi TGA-DSC, 2026 | ferrous iron oxidised to Fe2O3, hematite of the red slip, 600-800 °C | queued at the read |
| `nbp-fix-022` | `be1f96fa-e8f9-4813-84dc-84dc43d1dd49` | CHEMISTRY | Keeladi TGA-DSC, 2026 | black core and red surface: reduction in the core, oxidation at the surface | queued at the read; may meet NOVELTY against held `863a6180` |
| `nbp-fix-023` | `24dc8898-3848-4553-95fd-3651510ae2ad` | CHEMISTRY | Anil Kumar, Black and Red Ware (Univ. of Lucknow) — **new work** | parts without air turned black, parts exposed to air red | queued at the read |
| `nbp-fix-024` | `3c1cba40-1739-453a-ba3e-233c2edf35c4` | CHEMISTRY | Shepard | oxygen, time, heat set carbon burn-out; core stays dark grey | queued at the read |
| `nbp-fix-025` | `5e5287bf-0bc0-452f-9ea2-603a8d019c97` | CHEMISTRY | Shepard | particles drawn together until they touch; shrinkage stops; capillary water; paste lighter | queued at the read |
| `nbp-fix-026` | `f2cf6a3d-4ae3-4003-a14f-bca47d95d1df` | CHEMISTRY | Shepard | luster needs a regular arrangement of surface particles; drying shrinkage destroys it | queued at the read |
| `nbp-fix-027` | `406df78f-418d-4c67-be56-b5172e06f228` | CHEMISTRY | Bhaktilipi explainer | burnishing compresses the surface, smoother and more reflective | queued at the read |
| `nbp-fix-028` | `9db5abf9-d006-4693-be09-ea27d1d656a3` | OVERVIEW | Wikipedia, Matki — **new work** | evaporation through mini-pores cools the water; used only in summer | queued at the read |
| `nbp-fix-030` | `baf65c81-de94-4c47-967d-53c7431783b7` | MATERIALS | Saraswati 1966 | except some alluvial clay, hardly any clay is usable straightaway | queued at the read (for chapter 3's count) |

## Each needed fact

| Old fact | Wanted by | New proposals | Note |
|---|---|---|---|
| `3901e413` | Figs. 8, 12 (pond) | `nbp-fix-019` `nbp-fix-025` | queued at the read |
| `0ad30014` | Fig. 12 (pond) | `nbp-fix-025` | queued at the read |
| `450b4111` | Fig. 12 (pond) | `nbp-fix-006` | published (006) |
| `44dc903c` | Fig. 12 (pond) | `nbp-fix-025` | queued at the read |
| `b9232e87` | Fig. 12 (pond) | `nbp-fix-005` `nbp-fix-007` `nbp-fix-017` | published (005); 007, 017 queued |
| `c0ddeefd` | Fig. 12 (pond) | `nbp-fix-025` (in part) | queued at the read |
| `e05cdc7d` | Fig. 12 (pond) | `nbp-fix-007` | queued at the read |
| `cb78a956` | Fig. 12 (pond) | `nbp-fix-008` (the effect only) | queued at the read |
| `99240f46` | Fig. 12 (pond) | `nbp-fix-008` `nbp-fix-015` | queued at the read |
| `c25ea86a` | Fig. 12 (pond) | `nbp-fix-008` (shrinks less; "open-textured" unsourced) | queued at the read |
| `a73bddee` | Fig. 12 (pond) | `nbp-fix-011` | queued at the read |
| `f00fb976` | Fig. 12 (pond) | `nbp-fix-004` `nbp-fix-005` `nbp-fix-017` | published (005); 004 refused, NOVELTY; 017 queued |
| `9fcdafe7` | Fig. 12 (pond) | none | no source found |
| `4ef9bdcd` | Fig. 12 (pond) | none | no source found |
| `fcf8ac0a` | Fig. 12 (pond) | none sent; kin `b47451a8` | served by held facts |
| `1c7d8db1` | Fig. 12 (pond) | `nbp-fix-008` (the effect only) | queued at the read |
| `a5f47c9b` | Fig. 8 (pond) | `nbp-fix-019` | queued at the read |
| `533fc453` | Fig. 11 (pond) | `nbp-fix-009` | queued at the read |
| `c32c158d` | Fig. 11 (pond) | `nbp-fix-016` | queued at the read |
| `e7289197` | Fig. 11 (pond) | `nbp-fix-015` `nbp-fix-030` | queued at the read |
| `ffde28e6` | Fig. 11 (pond) | `nbp-fix-008` `nbp-fix-015` | queued at the read |
| `7f4e2a5e` | Fig. 59 (pond) | `nbp-fix-028` (in part) | queued at the read |
| `d5046b4b` | Fig. 59 (pond) | `nbp-fix-028` (in part) | queued at the read |
| `c55380a3` | Fig. 25 (wheel, via smoke) | `nbp-fix-026` `nbp-fix-027` | queued at the read |
| `bd146fb2` | Fig. 27 (wheel, via smoke) | none | no source found |
| `7b429270` | Fig. 35 (smoke) | `nbp-fix-002` `nbp-fix-003` | published (003); 002 refused, NOVELTY |
| `210ba4f9` | Fig. 35 (smoke) | `nbp-fix-013` | queued at the read |
| `8dc0edbe` | Fig. 35 (smoke) | `nbp-fix-013` `nbp-fix-020` | queued at the read |
| `dca434a3` | Fig. 35 (smoke) | `nbp-fix-020` | queued at the read |
| `e32375f1` | Fig. 35 (smoke) | none sent; held `7a6778e6` `594c97c9` | served by held facts |
| `6e79fcd3` | Fig. 36 (smoke) | `nbp-fix-004` | refused, NOVELTY: held `642f3c2b` (a pot not dry cracks) already serves Fig. 36 |
| `018e152b` | Fig. 36 (smoke) | `nbp-fix-010` | queued at the read |
| `56e7aa75` | Fig. 36 (smoke) | `nbp-fix-003` (the converse) | published (003) |
| `15f7e5c5` | Fig. 41 (smoke) | `nbp-fix-001` `nbp-fix-021` `nbp-fix-023`; held `bdb177bb` | published (001); 021, 023 queued |
| `9e185486` | Fig. 41 (smoke) | `nbp-fix-001` `nbp-fix-018` `nbp-fix-023` | published (001); 018, 023 queued |
| `8a9cc95d` | Fig. 41 (smoke) | `nbp-fix-024` | queued at the read |
| `d7a62596` | Fig. 41 (smoke) | `nbp-fix-024` (the charcoal analogy unsourced) | queued at the read |
| `f74770b4` | Fig. 41 (smoke) | `nbp-fix-022` `nbp-fix-024` | queued at the read |
| `3d61759f` | Fig. 41 (smoke) | `nbp-fix-022` `nbp-fix-024` | queued at the read |
| `9cb6d05c` | Fig. 41 (smoke) | none sent; held `3a8c9f46` `bb9a5e96` | served by held facts |
| `6786c00e` | Fig. 41 (smoke) | none sent; held `bdb177bb` | served by held facts |
| `c769be8d` | Fig. 41 (smoke) | `nbp-fix-014`; held `432d9cd8` | queued at the read |
| `49c9d8b6` | Fig. 46 (smoke) | none | no source found |
| `d5a0b889` | Fig. 46 (smoke) | `nbp-fix-013` (in part) | queued at the read |

## No source found

- **`49c9d8b6` (archaeologists' soak test), Fig. 46.** Searched: a web search for sherds soaked in water to test underfiring, in India or anywhere, and Shepard (`read_source` around "slake", "soaked in water" and "disintegrate"). Shepard's slaking is about raw clay, not fired sherds. No source states the test, so Fig. 46 goes without its soak bowl. `d5a0b889` (a fired sherd stays hard in water) has only the review's "permanently non-recyclable" (`fix-013`).
- **`bd146fb2` (the sheen survives low firing), Fig. 27.** Searched Shepard around "luster", "luster is lost" and "burnished", and the Bhaktilipi explainer. Neither says that the sheen survives firing. Fig. 27 needs G11.
- **`9fcdafe7` (a drying puddle), `4ef9bdcd` (concrete), `d7a62596`'s charcoal lump.** These analogies come from the seed. No source about clay or pottery states them, so they were not searched further. The mechanism behind `d7a62596` is in `fix-024`.
- **`d5046b4b` and `7f4e2a5e`, in part.** No readable source says a water pot cools best in dry, breezy weather and less well in the humid monsoon. The Tribune India feature that says so is blocked by its robots.txt. The Springer pot-in-pot paper (Discover Materials, 2025) gives the monsoon figure only for Dhaka. `fix-028` holds the summer-only use and the cooling.
- **`cb78a956`, `1c7d8db1`, `c25ea86a`, in part.** The Indian sources give temper's effect: less shrinkage, warping, splitting and cracking (`fix-008`, `fix-015`). None gives the mechanism: a rigid skeleton, pore paths, temper that does not shrink, an open texture.
- **`e32375f1` (passing quickly through 573 °C).** Not sent. Held `7a6778e6` and `594c97c9` already carry the inversion and the slow cooling it needs.

## Served by facts the page already holds

- **`15f7e5c5` and `6786c00e` (iron in the clay, red when oxidised, Fe3O4 when reduced):** held `bdb177bb` (Ovla) says it for Nizamabad's own slip and clay. Fig. 41 already cites it.
- **`9cb6d05c` (several percent iron):** held `3a8c9f46` (the kabiz's Fe 5.24%) and `bb9a5e96` (8.42% Fe in a Latif Shah core). Nizamabad's body clay is not measured (G01).
- **`c32c158d` (kneading):** held `ad285eba`, `ba8f6079` and `691fe77d` already tell it for Nizamabad. `fix-016` adds the review's general account.
- **`fcf8ac0a` (two wet glass slides):** Blue Pottery's `b47451a8` (Shepard's wet-glass test) is on a page the stitch already takes with `--with`, so pond's Fig. 8 can cite it as a kin fact.
- **`c769be8d` (porous after low firing):** held `432d9cd8` (Keeladi: greater porosity in Black-and-Red Ware), with `fix-014`.

## For the lead

- **Duplicates.** No proposal was refused as a duplicate of an uncited fact by the read. Two met NOVELTY against craft facts the page holds: 002 against the sun-drying facts (`100e057e`, `ca3c9e28` and others), and 004 against `642f3c2b`. Both are left refused, by MM's rule. `fix-001` published as sources differ with `3d543291`, `1e87b848`, `075e81c4` and `1b919d43`. That is the gate's reading, since each names a different cause of the black: the lead decides whether those flags stand. `fix-022` may meet NOVELTY against `863a6180` (Keeladi's core reduction), and `fix-015` and `fix-016` against `fix-008` and the held kneading facts.
- **Shepard.** Shepard is general, not Indian. If the gate refuses `fix-024` to `026` as too general (lesson 46), those three mechanisms have no other source this lane found.
- **Read but not sent.** The 1961 Census monograph on pottery in Uttar Pradesh (`c90b9905`) says Khurja's kilns are cooled slowly, "otherwise cracks may deve lop". The OCR is poor, and Saraswati's dunting entry (`fix-010`) serves Fig. 36. Shepard's iron passages (limonite to red ferric oxide; ferric oxide reduced to grey ferro-ferric oxide) are on p. 104 if `bdb177bb` is not enough.
- **`propose_source`.** The skill's route for a fact that lost its quotes is `propose_source`, naming the old fact as `claim_id`. This lane proposed new facts, as briefed. Most of the old general statements say more than any Indian source states, so `propose_source` would not pass the quote gate for them.

## Tokens and minutes

About 30 minutes of wall time by the clock. About 40 `read_source` calls (65 quotes checked), 2 `search_sources`, 3 web searches, 2 `propose_facts` calls, and one `my_work` and eight `get_proposal` to read the outcomes. No git and no subagents.

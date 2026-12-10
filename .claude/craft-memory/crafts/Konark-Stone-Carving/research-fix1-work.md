# Konark Stone Carving, fix round 1: the work lane's research

Lane **work** (masthead, chapters 2, 3 and 11, data credits), 2026-12-10. Keys `ksc-fix1-work-NNN`. Every proposal was read once after it settled; none was polled.

## Facts proposed

| Key | Field | Fact (short) | Source, locator | Ch., home | Proposal id | Outcome |
|---|---|---|---|---|---|---|
| ksc-fix1-work-001 | GEOLOGY | Kendujhar's pyrophyllite in a 90 km belt, Rebna-Palasbahal to Dhobakuchuda-Balabhadrapur, flakes with a soapy feel | Kendujhar DSR, lines 196-198, 203 | 3, Fig. 8 | `0da09034-ea4f-485c-b288-1d4a8d11dd77` | published `6af44ac6` |
| ksc-fix1-work-002 | GEOLOGY | Kendujhar reports 1,606,900 m³ of black granite, 18,044,200 of grey and 8,379,000 of green | Kendujhar DSR, lines 228-229 | 3, Fig. 12 (granite) | `72e798e5-cc71-41e5-beed-ca77c57186e1` | published `3f13fe1f` |
| ksc-fix1-work-003 | MATERIALS | Commercial talc may hold quartz, calcite, dolomite, magnesite, serpentine, chlorite, tremolite and anthophyllite as impurities | Indian Minerals Yearbook 2020, Talc, 30-22-2, lines 31-33 | 3, Fig. 8 | `e8ab0ccc-19e2-4420-8053-82144baaf72d` | published `fdbd30b7` |
| ksc-fix1-work-004 | MATERIALS | Soapstone, melting point 1,630 °C, used in refractories and fire places, quite useful in sculpturing | Indian Minerals Yearbook 2020, Talc, 30-22-4, lines 149-151 | 3, Fig. 8 | `3cef1204-4d11-4aa4-b726-c1395ab341d7` | published `0538ff83` |
| ksc-fix1-work-005 | GEOLOGY | Laterite blocks extensively used in Kendujhar as a very common building material | Kendujhar DSR, lines 244-245 | 3, Fig. 10 (laterite note) | `fb172d9c-d450-49db-abbb-601af47eb86b` | published `6de70a50` |

Five sent, five published, none refused. Gate cost about 0.007 USD.

## Counts (`tools/chapter-counts.mjs`, cited sentences / works)

| Chapter | Before (743d9d70) | After | Row |
|---|---|---|---|
| Masthead | 6 / 11 | 6 / 11 | the sanctioned retelling |
| 2 The work | 40 / 19 | 40 / 19 | held |
| 3 Khadi to muguni | 54 / 28 | 58 / 28 (59 / 29 before the merge, when `1ac5f421` became a link to Figs. 13 and 16) | 58 / 22: met |
| 11 Odisha's stone country | 65 / 33 | 65 / 33 | held |

New work of the page's own: the Indian Minerals Yearbook 2020's talc chapter (the IBM, grade B). The page's sources went from 137 to 142 on this branch; the other four arrived with the fetch, from sources other lanes added to held facts.

## Searched and not found

- **Serpentine's or talc's sheet structure in a source that names Odisha's stones** (G05, for D22): `search_sources` scholarly, "serpentinite talc layered structure soft Odisha soapstone steatite mineralogy": only general and foreign works. The GI journal's page on serpentine could not be read (robots; its Wayback copy timed out). So Fig. 8 draws the share the Yearbook states and no lattice.
- **Odia spellings of the stones** (G06, for D43): lane E's searches stand; none repeated. Named in Fig. 7's notes.
- **Pictures for the tracings:** Commons searches for Kala Bhoomi, Konark's horse, elephant and gajasimha, khondalite, stone carving in Puri and Odisha, the Aditya Narayan temple, Barabati's horses and Konark wheel replicas. Used: four Commons pictures and the Met's open-access Krishna (see `build-fix1-work.md`). No replica of a Konark sculpture whose maker is a named Odisha carver was found beyond Raghunath Mohapatra's horse at Bhubaneswar.
- **Konark's shoreline** (D36): the OpenStreetMap coastline through the Overpass API (two mirrors refused; overpass-api.de answered on the third try).

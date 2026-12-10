# Konark Stone Carving: research lane C (land, quarry, law and market)

Lane C of `research-gaps.md` (section 1): chapters 6 Out of the hill, 11 Odisha's stone country, 13 Market and law; fields GEOGRAPHY, CLIMATE, ECOLOGY, POLICY, ECONOMICS (and GEOLOGY for G24, G32, G33); gaps G22 to G25, G27 to G29, G32, G33, G47, G68; datasets D1 to D6. Keys `ksc-c-NNN`. Started 2026-12-09.

## 1. The datasets: how a builder fetches each

### District codes, confirmed on the site

Each code below was read from the site's own register on 2026-12-09: `GET https://kalavigyan.vercel.app/api/map/districts/{lgd}` returns `district.name` and `district.stateName` for the code. The site's own page keys for this craft are `lgd:362` (Khordha) and `lgd:369` (Puri).

| District (the site's name) | LGD | Why the page needs it |
|---|---|---|
| Kendujhar (Keonjhar) | 361 | soft stone, Dhaukota quarries (sb-002, sb-003); Figs. 21, 22, 54 |
| Mayurbhanj | 365 | Khiching, granite and muguni (sb-003, sb-004, b8e656ba); Figs. 52, 53 |
| Baleshwar (Balasore) | 346 | Nilgiri quarry, green granite (sb-004); a training centre (C55) |
| Cuttack | 350 | Lalitgiri (7bc98c4f) |
| Jajapur | 356 | a parikrama project (sb-017) |
| Khordha | 362 | Bhubaneswar (df48daec) |
| Puri | 369 | Puri, Konark, Pathuria Sahi; Fig. 47 |
| Sambalpur | 371 | a parikrama project (sb-017) |

(345 Balangir to 373 Sundargarh are Odisha's codes on the site; 374 is Bastar, Chhattisgarh.)

### D1. The site's district normals and series (Figs. 22, 47)

- **Address:** `GET https://kalavigyan.vercel.app/api/map/districts/{lgd}` (public, no key). Keonjhar is `361`, Mayurbhanj `365`, Baleshwar `346`, Puri `369`, Khordha `362`, Cuttack `350`.
- **Where the values are:** `land.facets[]`, the facet `CLIMATE`. Each value carries `datasetCode`, `variable`, `stat`, `period`, `value`, `unit`, `resolution`, `method`.
  - Monthly rainfall normals: `variable = monthly_precipitation`, `stat = NORMAL`, `period = 1981-2025-01` to `-12`, unit `mm/month`, dataset `CHIRPS_3_0` (CC BY 4.0, "Climate Hazards Center, UC Santa Barbara (CHIRPS3)").
  - Monthly mean temperature normals: `variable = mean_temperature`, `stat = NORMAL` (also `DISTRICT_P10`, `DISTRICT_P90`), `period = 1981-2010-01` to `-12`, unit `degC`, dataset `CHELSA_2_1_1981_2010` (CC0 1.0).
  - Yearly series 1981 to 2025: `annual_precipitation` (CHIRPS) and `annual_mean_temperature` (`GHCN_CAMS_T2M`, public domain), each with `DISTRICT_MEAN`, `TREND_PER_DECADE` and `TREND_P_VALUE`; also `monsoon_share_jjas`, `annual_precipitation_cv`, `precipitation_seasonality`, `max_temperature_warmest_month`, `min_temperature_coldest_month`.
- **Checked 2026-12-09:** all six districts return the 12 monthly rainfall normals. No value is copied into this file; the builder reads them at build time and cites `datasets[]` from the same reply.
- **Licence and credit:** each record is in the reply's `datasets[]` (code, licence, licence URL, attribution, citation); print the attribution under the figure. These are the site's own layers, so they are never proposed as facts (the dataset guide).

### D2. The site's elevation (Figs. 21, 52)

- **District statistics:** the same reply, facet `TERRAIN`: `elevation` (`DISTRICT_MEAN`, `DISTRICT_MIN`, `DISTRICT_MAX`, `DISTRICT_P10`, `DISTRICT_P90`, metres) and `slope`, dataset `COPERNICUS_DEM_GLO90` (2021_1 COG on AWS Open Data; "Copernicus DEM licence (GLO-90 free worldwide)").
- **Relief map:** the repository's `frontend/public/layers/relief.json` (ETOPO1 ice surface, 1 arc-minute, NOAA NCEI, public domain, redistributable; hypsometric bands, shade and Natural Earth range names), mirrored in `backend/app/data/layers/`. A `timeline_map` or `map_layer` asks for it by name, `relief`.
- **A profile along a line (Fig. 21):** the site holds no sampled profile. ETOPO1 bands are too coarse for one hillside. The way is to sample the Copernicus GLO-90 COGs along the line on GitHub Actions (never on a laptop), keep the dataset code and the sample spacing, and draw only the sampled values; or to drop the named hillsides as the storyboard's fallback allows. Not proposed: an environment value, the repository route.

### D3. Geology behind the quarries (Fig. 53)

- **GSI Bhukosh is not usable.** GSI's Data Dissemination Policy 2019 (geodataindia.gov.in, "4. Data Dissemination policy 2019") says copyright in all GSI products vests in GSI, and Bhukosh downloads need its terms accepted and are sent to the user's mail account. The dataset guide refuses data behind registration or with no stated licence to share, so no Bhukosh value or polygon is drawn.
- **The open alternative:** USGS "Geologic map of South Asia (geo8ag)", from Open-File Report 97-470-C (Wandrey and Law), data DOI 10.5066/P9YC1C8G, ScienceBase item `60c3b89fd34e86b93897ef19`, U.S. public domain. Its polygon shapefile `geo8apg` carries geology by age unit, compiled from UNESCO maps; it is coarse (a South Asia compilation of 1998). It would enter the repository route (`tools/maplayers`, a `Source` in `maplayers/sources.py` and a registry record). Its polygons fit none of the MCP layer classes (rivers, basin reaches, lakes, outlines, relief bands, district shapes, points), so it is not sent with `propose_dataset`.
- **The words for the belts** come from facts, not from a layer: c-011, c-014, c-058, c-059 (khondalite and the Eastern Ghat Super Group in Khordha and Jajpur) and c-035 (talc-schists under the Kolhan sandstones near Kendujhargarh).

### D4. The Survey of India outline, districts and roads (Figs. 23, 52, 54, 56, 57, 61, 65)

- **Outline:** `backend/app/data/layers/india-outline.json` and `state-borders.json`; served with every map reply (`/api/map/layers` gives `boundary` and `outlineCaption`, "External boundaries of India as depicted by Survey of India."). A `timeline_map` draws it by itself.
- **Districts:** `DR_DISTRICT_SHAPES` ("Indian district boundaries, matched to LGD codes", Kaggle, licence "For reference only"). They may be drawn on the site with "District boundaries are indicative." and never leave it in a download or export.
- **Places:** name each place by its Wikidata item (`lookup`, kind entity) or by LGD code, in a `timeline_map`; never type coordinates. The GI's own coordinates (f27cac36) are a fact and may be drawn as stated.
- **Roads: the site holds none.** Fig. 23's road and the distances in Figs. 23 and 57 cannot come from a site layer. Either a route is drawn by hand as a schematic (decision 0262 allows a drawn map; the India outline must still come from the site) with every distance from a fact (sb-002's 300 to 350 km; c-066's 147 km), or OpenStreetMap roads (ODbL, "© OpenStreetMap contributors") enter the repository route as a new physical layer. Not proposed.

### D5. Forest in Keonjhar and Mayurbhanj (Fig. 54)

- **What the site holds:** `GET https://kalavigyan.vercel.app/api/map/layers/{id}` returns `values` keyed by LGD code with the layer's record: `tree-cover-2000` (Hansen GFC-2025 v1.13, CC BY 4.0, % canopy, district mean), `forest-loss-2001-2025` (same dataset, fraction of 2000 forest) and `tree-cover-share` (ESA WorldCover 2021 v200, CC BY 4.0, fraction of the district). Keys `361` and `365` hold values (checked 2026-12-09; not copied here). The two measures differ in kind (canopy per cent against a share of land cover); a figure names the one it draws.
- **The India State of Forest Report:** the Forest Survey of India's district table is on the Open Government Data platform as "District wise forest cover in Odisha" (`https://data.gov.in/catalog/district-wise-forest-cover-odisha`, GODL-India). A per-district environment value belongs to the site's layers, so it enters by the repository route (`etl/geo`), not by `propose_dataset` (a district layer needs district geometry, whose licence here is "For reference only"). Not proposed.
- **The fact layer:** c-023, c-026, c-051, c-052, c-068 and sb-016 say what forest and sanctuary rules did to the quarries.

### D6. OpenStreetMap for Puri's old town (Fig. 55)

- **The site holds only OSM's waterways** (`frontend/public/layers/waters.json`, Geofabrik India extract of 2026-11-26, ODbL 1.0). It holds no streets.
- **How a builder fetches the lanes:** an Overpass API query for `highway=*` ways in a bounding box round the Jagannath temple, run on GitHub Actions, the extract's date and the query kept with the figure, credited "© OpenStreetMap contributors" under ODbL 1.0 (share-alike: the derived street geometry stays ODbL). The temple and Pathuria Sahi are placed by their Wikidata items through `lookup`, or by OSM's own names; never by a typed coordinate. No OSM value is a fact; nothing to propose.

### Where `propose_dataset` would apply

Only a table of values about the craft itself (artisans, production, exports, prices, registry lists) whose licence lets anyone share it. None was found with such a licence: the EPCH price list (c-034) states no licence, so its prices went in as facts, not as a dataset; the ABADHA tonnages (c-003, c-006, c-007) are a news report's figures, also facts. **No `propose_dataset` was sent.**

## 2. Proposals

Every quote was copied from `read_source`'s passages; cross-line PDF quotes were checked with `read_source` quotes before sending (all passed). Chapter and home figure from the storyboard.

### Batch 1, sent 2026-12-09 15:01:45 UTC (18 queued; c-007 and c-008 refused at the door for a quote over 300 characters, re-sent in batch 2)

| Key | Field | Fact (short) | Source | Ch. | Home | Proposal id | Outcome |
|---|---|---|---|---|---|---|---|
| c-001 | POLICY | Narangarh (Khordha) and Gobindhpur khondalite primarily used for Srimandir Parikrama (SJTA chief) | New Indian Express 2024-01-14 ¶12, ¶6; OdishaTV 2024-08-01 ¶8, ¶1 | 6, 11 | Fig. 57 (also 25) | `364010e9-8b09-44d0-b631-28ec92a639f9` || not read yet (settle pass) |
| c-002 | POLICY | Chief Badagrahi alleged 70 per cent of Lord Jagannath's quarry excavated for the corridor | OdishaTV ¶2, ¶6 | 6 | Fig. 25 | `175f10ed-a7c5-4484-84d7-d4042f8d7c46` || not read yet (settle pass) |
| c-003 | POLICY | ABADHA: 20 projects need 27422.76 m³ khondalite; OMC to supply | OrissaPOST 2022-10-11 ¶1, ¶2 | 11 | Fig. 57 | `ef94a4ca-0312-4a38-8a88-07e29a57854c` || not read yet (settle pass) |
| c-004 | GEOLOGY | six khondalite mines: Chandia, Sukhuapada, Teligarh (Jajpur), Gobindpur (Cuttack), Kurumpada, Naranggad (Khurda) | OrissaPOST ¶3 | 11 | Fig. 52 (also 57) | `ac8816a0-c930-4b7b-8d45-25fd80c92cfb` || published `a5c7ff08` |
| c-005 | MATERIALS | first agency at Sukhuapada left after six months over sub-standard stone | OrissaPOST ¶3 | 6 | Fig. 21 | `3a415fbd-edb7-4a72-ad64-de4e88fec5d0` || published `d6f74725` |
| c-006 | POLICY | 1,941.773 m³ for Srimandir Parikrama, 3,308.312 m³ for Jagannath Ballav Pilgrim Centre | OrissaPOST ¶6, ¶4, ¶2 | 11 | Fig. 57 | `42a0f723-71df-4a87-83d6-8a4ce466484a` || not read yet (settle pass) |
| c-009 | POLICY | SJTA identified khondalite hills at Bandareswar, Kesharaipur (Sukuapada) and Teligarh (Chandital) to preserve for craftsmen | Jajpur khondalite DSR lines 208-213 | 6 | Fig. 25 | `ea6ba261-34fc-4773-91c3-fd156229ab1c` || published `1b4180ad` |
| c-010 | ECONOMICS | artisan grade stone dwindling day by day | Jajpur DSR lines 207-208 | 6 | Fig. 25 (also 11) | `df1e2265-18c2-4f6d-9121-c8a0d4fb2314` || not read yet (settle pass) |
| c-011 | GEOLOGY | khondalite as decorative stone from Odisha's Archaean supracrustal formation; zones in west and south | Jajpur DSR lines 205-207 | 11 | Fig. 53 | `c274458c-f909-4636-a6a7-28cde713af96` || published `a14bc5bf` |
| c-012 | POLICY | khondalite to repair Jagannath Temple and Konark Sun Temple, and for Ekamra Kshetra | Jajpur DSR lines 196-198 | 11 | Fig. 57 | `f0e68f1d-ec39-4b28-8d3c-99f1f1a2a7cd` || not read yet (settle pass) |
| c-013 | ECONOMICS | craftsmen use khondalite for carving; sculptures sought in national and international markets | Jajpur DSR lines 184-186, 199-200 | 13 | Fig. 65 | `95064a87-125c-4fdb-8d58-2a79ee95d6a9` || published `e21d5b3e` |
| c-014 | GEOLOGY | artisan grade khondalite in Khordha, around Tapanga and Kurumpada | Khordha decorative-stone DSR lines 237-238, 412-413 | 11 | Fig. 52 | `4937650b-904a-4443-94cb-341df83c072a` || published `3c03a4ad` |
| c-015 | POLICY | Narangarh khondalite lease: OMC, 4.672 ha, 30 years from 01.12.2020, working | Khordha DSR lines 263-269 | 6 | Fig. 25 | `9f28f69b-9229-4a75-a698-381c97d03dc5` || not read yet (settle pass) |
| c-016 | POLICY | prospecting blocks Malipada, Deuli, Narangarh; artisan grade proposal Routpada and Kurumapada | Khordha DSR lines 278-284 | 6 | Fig. 25 | `5c872b4c-e7bb-4dd3-a56a-621ef83e2fdf` || not read yet (settle pass) |
| c-017 | CLIMATE | Khordha and Jajpur DSRs: monsoon breaks in July, lasts till end of October | Khordha DSR lines 619-620; Jajpur DSR lines 271-272 | 6 | Fig. 22 | `3a83a8de-75fd-4f14-940f-9b033eb8d9ca` || published `c78c768e` |
| c-018 | ECONOMICS | Handicrafts Policy-2019: stone carving among export oriented crafts | Odisha Handicrafts Policy-2019 (EPCH copy) lines 88-90 | 13 | Fig. 65 | `0ba7a535-6a85-4f31-bfd6-e79bb85bd314` || not read yet (settle pass) |
| c-019 | POLICY | Policy-2019: artisans' quarries reserved for government agencies, which supply stone to artisans | Policy A.1.3 lines 177-181 | 6, 13 | Fig. 25 (also 63) | `d60b54e1-ffb3-45d4-aa4e-973562d74d05` || not read yet (settle pass) |
| c-020 | POLICY | reservation to ensure supply and prevent over-exploitation by industry | Policy A.1.3 lines 179-182 | 6 | Fig. 25 | `8767291f-70d8-4632-aa64-610902739428` || not read yet (settle pass) |

### Batch 2, sent 2026-12-09 15:06:17 UTC (21 queued, none refused at the door; 119 proposals ahead in the queue)

This call held 21 facts, one over the lane's batch limit of 20: c-007 and c-008 were batch 1's two door refusals, re-sent fixed (each over-long quote split at a sentence), beside 19 new facts. Noted as a slip; later batches keep to 20.

| Key | Field | Fact (short) | Source | Ch. | Home | Proposal id | Outcome |
|---|---|---|---|---|---|---|---|
| c-007 | POLICY | over 5,817.930 m³ Samaleshwari (Sambalpur), 3,593 Cuttack Chandi, 1,272 Nilamadhav (Kantilo), 588 Ekamra | OrissaPOST 2022-10-11 ¶7, ¶2 | 11 | Fig. 57 | `cc1a7e9a-26e2-47c8-aea2-638f22f177d1` || not read yet (settle pass) |
| c-008 | POLICY | six khondalite blocks reserved for OMC to supply heritage projects and artisans | Jajpur DSR lines 184-190 | 6 | Fig. 25 | `e44cd6cf-9d7c-4202-b09b-caaba3ff2402` || not read yet (settle pass) |
| c-021 | ECONOMICS | about 200 sculptors of Sukhuapada, Kuakhia (Jajpur) and Konark carve idols at Swaroopganj, Rajasthan, for Rs 10,000 to 25,000 a month | OrissaPOST 2018-08-03 ¶4, ¶1 | 13 | Fig. 65 | `0a0afc49-8157-4742-8970-4bba0aff18a3` || published `d6493e61` |
| c-022 | ECONOMICS | those idols exported to the US for a Swami Narayan Temple | OrissaPOST 2018 ¶4 | 13 | Fig. 65 | `9c15c7aa-d1dc-4cde-97b4-7a12e6b07ed9` || not read yet (settle pass) |
| c-023 | POLICY | Jajpur DIC: no mining lease for sculptors, most stone mines in forests | OrissaPOST 2018 ¶10, ¶1 | 6, 11 | Fig. 54 (also 25) | `c9590c7f-fefe-468c-a4cf-4e14cde19f0c` || not read yet (settle pass) |
| c-024 | POLICY | Jajpur administration not leasing mines to sculptors nor supplying cheaper stone; most migrate | OrissaPOST 2018 ¶8, ¶1 | 6 | Fig. 25 | `dd4ca7e1-911a-4066-bcac-99a0ce6e8dd3` || not read yet (settle pass) |
| c-025 | ECONOMICS | middlemen and agents buy at throwaway prices | OrissaPOST 2018 ¶3, ¶1 | 13 | Fig. 64 | `3e7149df-60c9-43b2-a87b-6e8693c04ec8` || not read yet (settle pass) |
| c-026 | ECOLOGY | Nilagiri's black granite from Bishnupur in Kuladiha sanctuary; quarrying banned once a sanctuary | OrissaPOST 2015-09-13 ¶3, ¶4 | 6, 11 | Fig. 54 (also 25) | `ab88852f-8ae2-4dc6-8132-79332deefea3` || published `ea6e892a` |
| c-027 | ECONOMICS | Nilagiri's carvers now use substandard stone or pay more for distant granite | OrissaPOST 2015 ¶3, ¶4 | 6 | Fig. 23 | `9306cc62-7827-4369-a69c-ccdb856c7378` || not read yet (settle pass) |
| c-028 | ECONOMICS | Nilagiri (Balasore) carving was a cottage industry selling across India and abroad | OrissaPOST 2015 ¶2 | 13 | Fig. 65 | `1d264049-dc7d-4cab-97bb-fb54c28b9b8c` || not read yet (settle pass) |
| c-029 | SOCIETY | Baulagadia stone artisans' cooperative, 1955; over 150 members from five panchayats | OrissaPOST 2015 ¶10, ¶11 | 13 (lane D's 15) | Fig. 65 | `2b0e4be2-91da-4b14-8ba9-698accb7a31d` || not read yet (settle pass) |
| c-030 | SOCIETY | Baulagadia training centre 1979: two-year course for 20, one-year for 10 from 2015 | OrissaPOST 2015 ¶13 | 12 | Fig. 61 (lane D's G67) | `bac114c0-f22d-4880-a816-3f38099e95e9` || not read yet (settle pass) |
| c-031 | ECONOMICS | after the society, good prices; the problem is raw material | OrissaPOST 2015 ¶14 | 13 | Fig. 64 | `27def10c-2b24-4ffc-8672-042a3682e663` || not read yet (settle pass) |
| c-032 | POLICY | GI record, status Registered: renewal notice 30-01-2017, Form GI-4 30-03-2017 | GI registry, application 87, rows 3-4, documents 1-2 | 13 | Fig. 62 (G68) | `e9c99369-2a41-40f6-b9cb-67ee827886e4` || not read yet (settle pass) |
| c-033 | POLICY | GI record: formality check 11-04-2007, NIFT 10-10-2007, consultative group 17-10-2007, examination report 18-03-2008 | GI registry, documents 6, 7, 12, 13 | 13 | Fig. 62 | `9d6fa657-14dc-42e4-bd79-9de2762eaf18` || not read yet (settle pass) |
| c-034 | ECONOMICS | EPCH price list: HSSC-25 granite 24×24×16 in at 10,000 INR; HSSC-22 sandstone 35×19×19 in at 8500 | EPCH project report (held f44ef485) lines 782-820 | 13 | Fig. 64 | `157aa053-9afa-4253-bc2b-40ee7916dbd7` || not read yet (settle pass) |
| c-035 | GEOLOGY | Kendujhar gazetteer: talc-schists near Kendujhargarh and Dalimpur, slabby, foliated, quartz-veined | Orissa District Gazetteers: Kendujhar (archive.org, grade A) lines 957-961 | 11 | Fig. 53 (also 21) | `dd1f81c4-5e94-4460-a405-db7e8e66c5cf` || published `f6ea2931` |
| c-036 | ECONOMICS | Kendujhar gazetteer: stone carving among the district's main cottage industries | Kendujhar gazetteer lines 6582-6584 | 11 | Fig. 52 | `a8dcfb6a-18a9-4835-a300-d1f60de38ca2` || not read yet (settle pass) |
| c-037 | GEOLOGY | reactivated NW-SE fault turned the Patharbuha into the Kadua, extinguishing the Chandrabhaga near the temple | Jana et al., J. Earth Syst. Sci. (SpringerLink abstract) ¶2 | 11 | Fig. 56 (G47) | `d553437e-07b9-4322-b081-6bcf3dc8af17` || published `33871eeb` |
| c-038 | GEOLOGY | coastal channel shifting contemporaneous with the temple's building and collapse | Jana et al. ¶2 | 11 (link 10) | Fig. 56 | `d064b2e1-bd87-43de-a7d0-1f2118ab8151` || published `fb7151db` |
| c-040 | POLICY | Policy-2019: OMC, OSCHC or another state body to get mining leases for handicraft stones | Policy A.1.2 lines 173-176 | 6, 13 | Fig. 25 | `5093c05e-0a44-420a-8b76-95b53424cc0c` || not read yet (settle pass) |

### Batch 3, sent 2026-12-09 15:25:45 UTC (17 queued, none refused at the door; 127 ahead)

| Key | Field | Fact (short) | Source | Ch. | Home | Proposal id | Outcome |
|---|---|---|---|---|---|---|---|
| c-039 | ECONOMICS | Policy-2019: stone carving a "popular craft" for its market potential and employment | Policy 1.4(a) lines 64-70 | 13 | Fig. 65 | `f2645165-963f-476d-be8a-bdc42b1c35a7` || not read yet (settle pass) |
| c-041 | GEOGRAPHY | carving places: Sukhuapada, Lalitgiri, Baulagadia, Sora, Dhakota, Kandhagada, Tapanga, Naranagada, Kesana, Konark | Down To Earth 2020-07-08 ¶3 | 11 | Fig. 52 | `e515154f-eabe-4f9a-9538-c32764c228c8` || published `bfd853be` |
| c-042 | ECONOMICS | stone sculpting a Rs 50-crore yearly business in Odisha | Down To Earth ¶11 | 13 | Fig. 65 (also 64) | `2d225c58-f627-44b1-aa68-e58ca27424dd` || not read yet (settle pass) |
| c-043 | ECONOMICS | Sukhuapada families carve idols and dancing girls; buyers are often tourists | Down To Earth ¶5 | 13 | Fig. 66 | `279a688c-3676-4245-8d90-d3b5d0a5a2b1` || not read yet (settle pass) |
| c-044 | CLIMATE | a Lalitgiri sculptor: huge losses from cyclone Fani in 2019 | Down To Earth ¶7 | 6 | Fig. 22 | `515d33db-5310-43c0-ac58-5bc1f34d452a` || published `833a62ae` |
| c-045 | POLICY | chief secretary: urban haats at Bhubaneswar, Konark and Puri renovated as a year-round sales platform | Down To Earth ¶12 | 13 | Fig. 65 | `e791529e-4f4a-4184-b477-5cbe4c57ecb6` || not read yet (settle pass) |
| c-046 | POLICY | ODOP: Jajpur's stone carving promoted for tourism, production and employment | ODOP Jajpur product description lines 24-26 | 13 | Fig. 65 | `5aab2687-ba76-4680-930a-08069c922e0e` || not read yet (settle pass) |
| c-047 | SOCIETY | ODOP Jajpur: thousands of stone sculptors in the district | ODOP Jajpur lines 33-35 | 11 (lane D's 15) | Fig. 52 (lane D's Fig. 74) | `a0a07e13-130f-45f9-b9a5-b4f61d020448` || not read yet (settle pass) |
| c-048 | POLICY | OMC awarded khondalite mining at Parabhadi hill (Lalitgiri) for Srimandir under Abadha | OrissaPOST 2022-12-25 ¶1, ¶4, ¶5 | 6, 11 | Fig. 57 (also 25) | `cd7e940d-85a4-483d-8f95-be630eff710f` || not read yet (settle pass) |
| c-049 | MATERIALS | OMC: Sukhuapoda khondalite brittle, so mined at Gobindapur (Cuttack) | OrissaPOST 2022-12-25 ¶11, ¶7 | 6 | Fig. 21 | `f57ee27c-0ace-44d1-9fa6-102f399bc272` || published `2bdf9f2d` |
| c-050 | GEOGRAPHY | Gobindapur stone cut and processed at the foot of Parabhadi hill | OrissaPOST 2022-12-25 ¶7 | 6 | Fig. 23 | `5ed5aa6f-2f9e-4e50-8986-0c73a1a02d59` || published `819a75ee` |
| c-051 | ECOLOGY | hundreds of trees cleared on Parabhadi hill; High Court petition | OrissaPOST 2022-12-25 ¶8, ¶9 | 11 | Fig. 54 | `d953b2eb-5818-4f1d-878a-a4c851097f5e` || published `887e0bf0` |
| c-052 | POLICY | OMC's environment clearance for Parabhadi hill; hundreds of locals opposed | OrissaPOST 2022-04-12 ¶1, ¶6 | 6 | Fig. 25 (also 54) | `b6a0ddde-6d59-49e5-9a1b-7e41f7a11257` || not read yet (settle pass) |
| c-053 | GEOGRAPHY | Parabhadi hill: 80 % Darpan tehsil (Jajpur), 20 % Lalitgiri mouza (Cuttack); stupas of about the 2nd century BC | OrissaPOST 2022-12-25 ¶3 | 11 | Fig. 57 | `555a515a-44a2-448f-a7ba-904c170ccc50` || published `90fe9b41` |
| c-055 | POLICY | Steel and Mines notification: blocks for OMC with acreages (Chandia 4, Sukhuapada 78.3, Teligarh 27.5, Gobindpur 20.3, Kurumpada 1.67, Narangarh 4.67) | Sambad English 2019-12-15 ¶2 | 6, 11 | Fig. 25 (also 57) | `2ddfcbee-18da-495e-9955-c245a17082d1` || not read yet (settle pass) |
| c-056 | POLICY | blocks reserved for ABADHA's Puri heritage project; OMC may sell the surplus (differs from c-008's "to support artisans") | Sambad English ¶1, ¶5 | 6 | Fig. 25; Fig. 94 dispute with c-008 | `46a25083-0d7c-4e68-94ab-268ac368a277` || not read yet (settle pass) |
| c-057 | ECONOMICS | B K Arts and Crafts, Soro (Balasore): 12 stone sculptures exported to Australia | Sambad English 2016-11-24 ¶3 | 13 | Fig. 65 | `0d200cd6-986b-4067-81ec-5e34b4f3e160` || not read yet (settle pass) |

### Batch 4, sent 2026-12-09 15:30:26 UTC (11 queued, none refused at the door; 177 ahead)

| Key | Field | Fact (short) | Source | Ch. | Home | Proposal id | Outcome |
|---|---|---|---|---|---|---|---|
| c-058 | GEOLOGY | Khordha: Eastern Ghat Super Group (Archean to Proterozoic), quartzite, khondalite, charnockite in the west and south-west | Khordha DSR lines 348-354 | 11 | Fig. 53 (G32) | `376456b1-1130-44ed-9708-36f97c0328da` || not read yet (settle pass) |
| c-059 | GEOLOGY | Khordha's Eastern Ghat rocks, khondalite among them, foliated NE-SW, joints aligned | Khordha DSR lines 352-365 | 4 (lane B's G08) | Fig. 17 | `2ad14270-151e-4730-a66d-42cf07aa0a17` || not read yet (settle pass) |
| c-060 | GEOLOGY | soapstone mines round Dhakotha (Kendujhar) made the cluster self-dependent for stone (study of 2010-2011) | Jha, Chitrolekha J. Art and Design 1(1) 2017, doi 10.21659/cjad.v1n1.v1n103, §5 | 6 | Fig. 21 (G24); differs over time with c-068, sb-018 | `8b695093-e7fe-4d7a-8739-b4fd07588ea9` || not read yet (settle pass) |
| c-061 | GEOLOGY | Dhakotha soapstone in blackish grey, pink, orange, light green, dark green | Jha §5 | 5, 11 | Fig. 21 (G24) | `6cc3fe2b-90a3-45bf-93b0-50e1901689c2` || not read yet (settle pass) |
| c-063 | GEOGRAPHY | for clients' needs, other stone bought from elsewhere, soft granite from Chennai | Jha §5 | 6 | Fig. 23 | `f2a3e858-2923-41e5-bac9-d2c4be3fc7b4` || not read yet (settle pass) |
| c-064 | SOCIETY | Dhakotha 2010-2011: about 400 carvers, 50 turners of about 500 | Jha §1, abstract | 15 (lane D's Fig. 74) | Fig. 74; differs with c-070 | `057d8666-426a-40f6-bd57-2f844709d3dc` || not read yet (settle pass) |
| c-066 | GEOGRAPHY | Dhakotha on the Baitarini, 147 km north of Bhubaneswar, 75 km from district headquarters | Jha §3.1, §3.1.1 | 11 | Fig. 52 (also 23) | `000bfd3a-f5cf-44ac-a1f6-128fa5feb943` || not read yet (settle pass) |
| c-067 | ECONOMICS | pilgrim souvenirs for the religious tourism markets of Puri, Bhubaneswar, Konark | Jha §8.4 | 13 | Fig. 66 | `0473fede-ff4e-4d03-a951-5570447e1358` || not read yet (settle pass) |
| c-068 | POLICY | Dhakotha: fewer take up sculpting since state restrictions on stone extraction | OrissaPOST 2020-05-18 ¶2, ¶1 | 6 | Fig. 25 (G27, G28) | `4f48a5fc-16fe-4775-afc9-ab62eda36b95` || not read yet (settle pass) |
| c-069 | ECONOMICS | Dhakotha's sculptors work outside the state on hotels, temples, bungalows | OrissaPOST 2020 ¶9, ¶5 | 13 | Fig. 66 | `ba22e795-7462-4465-9216-09efb9507ced` || not read yet (settle pass) |
| c-070 | SOCIETY | a Dhakotha sculptor: only a few dozen still in the profession; many now daily-wage labour | OrissaPOST 2020 ¶11, ¶6 | 15 (lane D) | Fig. 75 (Fig. 94 against c-064) | `c7312f6b-6fab-4448-a8bd-20592b6439e3` || not read yet (settle pass) |

### Batch 5, sent 2026-12-09 15:34:17 UTC (7 queued; c-071 refused at the door, a quote over 300 characters, re-sent in batch 6; 192 ahead)

| Key | Field | Fact (short) | Source | Ch. | Home | Proposal id | Outcome |
|---|---|---|---|---|---|---|---|
| c-072 | ECONOMICS | hundred-odd shops on the Sun Temple road; hardly three or four stone Konark Wheels among plaster and plastic replicas | OrissaPOST 2014-12-06 ¶3, ¶2 | 13 | Fig. 65 | `626eb913-cd61-42e7-96b5-a70cbf757f4f` || not read yet (settle pass) |
| c-073 | ECONOMICS | buyers balk at hand-carved prices; plaster replicas at half the price | OrissaPOST 2014 ¶3 | 13 | Fig. 64 | `36b930f2-59ad-4263-91bd-ab72413fd366` || not read yet (settle pass) |
| c-074 | ECONOMICS | Konark's red stone sourced from Agra; stone and labour make it dear | OrissaPOST 2014 ¶5 | 6 | Fig. 23 | `9c813299-13bc-4960-b768-e4c77b4f9330` || not read yet (settle pass) |
| c-075 | POLICY | the state banned mining of rocks; stone from Agra or other states at about Rs 3 lakh a consignment | OrissaPOST 2014 ¶6 | 6 | Fig. 25 (G25: a ban before December 2014) | `62c90e70-1256-4f23-842a-60b704095b8a` || not read yet (settle pass) |
| c-076 | ECONOMICS | Konark's artisans migrate to Rajasthan and Gujarat to polish diamond and gold | OrissaPOST 2014 ¶7 | 13 (lane D's 15) | Fig. 75 | `2f02a99a-026f-4a86-b936-ec9b8187cc81` || not read yet (settle pass) |
| c-077 | ECONOMICS | about 30 nearby artisans make marble statues (Rajasthan stone) for the December tourist season | OrissaPOST 2014 ¶8 | 13 | Fig. 66 | `1b7a772e-3a64-425c-a946-b30cded5b19c` || not read yet (settle pass) |
| c-078 | ECONOMICS | Sukhuapada Crafts Village: crafts on local stone, artisans at work, hands-on training for visitors | Sharma, Zenodo record 14435363 (abstract) | 13 | Fig. 65 | `040f3e33-dc52-45fa-88ba-1c935aef84bc` || not read yet (settle pass) |

### Supplied source, 2026-12-09 15:35 UTC

- Jana, Mohanty, Gupta, Rath, Behera and Patnaik (2016), "Multi-Pronged Search for Palaeo-Channels near Konark Temple, Odisha - Implications for the Mythical River Chandrabhaga", Current Science 111(8) 1387-1393, doi 10.18520/cs/v111/i8/1387-1393. Current Science's robots.txt refuses the fetcher and its Wayback copy has no text layer, so three passages (the abstract's end, paragraph 1, paragraph 3) were supplied with `supply_source` (BLOCKED_SITE): supplied source id `a2b9a30e-e15d-4d8f-a898-99c92e8b0467`, graded A (OpenAlex W2581483087), cite as `https://doi.org/10.18520/cs/v111/i8/1387-1393`. The PDF read is in the scratchpad (`lane-c/dl/cs/`), not in the repository.

### Batch 6, sent 2026-12-09 15:36:25 UTC (6 queued, none refused; 195 ahead)

| Key | Field | Fact (short) | Source | Ch. | Home | Proposal id | Outcome |
|---|---|---|---|---|---|---|---|
| c-071 | POLICY | no sculptors included in the Puri Heritage Corridor; Tata, building contractors (re-sent, quote split) | The Pioneer 2022-04-01 (Wayback) ¶3, ¶2 | 11 | Fig. 57 (sb-017's benches without an arrow) | `0f7a2d08-3c16-41e0-a891-34ee50ad3cde` || not read yet (settle pass) |
| c-079 | GEOGRAPHY | the Sun Temple reported to have stood originally on the Bay of Bengal's coast | Jana et al. 2016, p. 1387 ¶1 (supplied) | 11 | Fig. 56 (G47) | `9b580d22-c986-4d4d-922e-10d504053822` || not read yet (settle pass) |
| c-080 | GEOGRAPHY | the Chandrabhaga believed about 2 km from the temple; its swamp enclosed for Magha Saptami | Jana et al. 2016 ¶1 | 11 | Fig. 56 | `0cd49b0a-9314-4913-aee2-aea3cb41bfc2` || not read yet (settle pass) |
| c-081 | GEOLOGY | a palaeo-channel north of the temple, parallel to the coast (satellite, GPR) | Jana et al. 2016, abstract | 11 | Fig. 56 | `f7c12b4d-03b9-449a-8e66-8abe3a7cb7af` || not read yet (settle pass) |
| c-082 | GEOLOGY | Konark in the Mahanadi delta's alluvium; to the west Gondwana rocks over Eastern Ghats khondalites | Jana et al. 2016 ¶3 | 11 | Fig. 53 (G32) | `1534f54a-75ba-40ad-8796-67ea27214d74` || not read yet (settle pass) |
| c-083 | GEOLOGY | depressions of Cuttack (3000 m), Paradip (1400 m), Puri-Konark (2500 m) alternate with ridges | Jana et al. 2016 ¶3 | 11 | Fig. 53 (the section) | `0da58d55-1513-42ef-805d-db55129bc016` || not read yet (settle pass) |

### Batch 7, sent 2026-12-09 15:38:22 UTC (5 queued, none refused; 190 ahead)

| Key | Field | Fact (short) | Source | Ch. | Home | Proposal id | Outcome |
|---|---|---|---|---|---|---|---|
| c-084 | GEOLOGY | serpentinites west of Khiching in the Baitarani's bed, with banded hematite jasper | Orissa District Gazetteers: Mayurbhanj (Orissa Government Press, archive.org, grade A) lines 1019-1021 | 11 | Fig. 53 (G33) | `a5b3eeca-3bb7-4a2a-a8e5-dab2487afab9` || not read yet (settle pass) |
| c-085 | GEOGRAPHY | Khiching's carvers work serpentine of many shades from the neighbouring localities | Mayurbhanj gazetteer lines 10556-10561 | 11 | Fig. 52 | `7254e261-e0b2-4b13-bc2b-0758ed9af3d0` || not read yet (settle pass) |
| c-086 | HISTORY | carving families round Khiching; the 1924 temple renovation employed some | Mayurbhanj gazetteer lines 10556-10559 | 12 (lane D) | Fig. 58 | `57ea809a-fbd4-49c5-aa94-72cc76a7d751` || not read yet (settle pass) |
| c-087 | ECONOMICS | Khiching Stone Workers' Society: utensils, caskets, images; show room at Khiching; fine texture and polish | Mayurbhanj gazetteer lines 10562-10567 | 13 | Fig. 65 | `f594647a-8a1d-4bd7-a1f2-54add7687156` || not read yet (settle pass) |
| c-088 | GEOLOGY | steatite at Lulung, Kendumundi, Kesna and others; called potstone and soapstone | Mayurbhanj gazetteer lines 1231-1235 (OCR quoted as it stands) | 3, 11 | Fig. 53; Fig. 11 (lane B's G04: a place called Kendumundi) | `c20e807d-3f51-40d3-a183-021befc02829` || not read yet (settle pass) |

### Batch 8, sent 2026-12-09 15:40:53 UTC (4 queued; c-092 refused at the door, a quote over 300 characters, re-sent fixed at 15:40:58; about 190 ahead)

| Key | Field | Fact (short) | Source | Ch. | Home | Proposal id | Outcome |
|---|---|---|---|---|---|---|---|
| c-089 | CLIMATE | cyclone Fani (May 3) destroyed stone idol makers' houses and stone at Sukhuapada, Kampagarh, Chhatia | OrissaPOST 2019-06-06 ¶1, ¶10 | 6 | Fig. 22 | `7f34a301-b35d-4c5e-b872-75c42234bc41` || not read yet (settle pass) |
| c-090 | CLIMATE | Fani at Raghurajpur, 14 km from Puri: 160 artisan families, broken stone sculptures | Down To Earth 2019-05-13 ¶6 | 11 | Fig. 47 | `24c0e23b-271a-4d2e-a700-536a0016c221` || not read yet (settle pass) |
| c-092 | POLICY | mines leased to industry and forest land converted, while Jajpur's sculptors lacked stone | OrissaPOST 2018-08-03 ¶7, ¶1 | 6 | Fig. 25 | `960339a3-954c-4a53-9299-6a9faac42419` || not read yet (settle pass) |
| c-093 | ECONOMICS | Nilagiri's artisans worked across India; Oriya artisans on Akshardham, New Delhi | OrissaPOST 2015-09-13 ¶6, ¶7, ¶2 | 13 | Fig. 65 | `34f2f5af-0f13-4666-9718-b784d2e4ec0c` || not read yet (settle pass) |
| c-094 | POLICY | Policy-2019: raw-material shortage a major problem; aid for raw material banks | Policy A1 line 139, A.1.4 lines 182-185 | 6, 13 | Fig. 25 | `fa7a88a5-de5e-439d-bcd8-3bb2fd8f87dc` || not read yet (settle pass) |

| c-095 | ECONOMICS | IITF-2026 (45th), Bharat Mandapam: Odisha's pavilion showed stone carvings and live stone carving (sent alone 15:42:05) | Sambad English 2026-11-14 ¶1, ¶7, ¶8 | 13 | Fig. 65 | `019c3bb8-c2df-481d-8e50-af502f279701` || not read yet (settle pass) |

**Totals sent:** 91 facts under 91 keys (c-001 to c-095; c-054, c-062, c-065 and c-091 unused), in eight batches and five single sends or re-sends; one supplied source; no `propose_dataset`.

## 3. The gaps, after this lane

| Gap | State | What fills it | What was searched and not found |
|---|---|---|---|
| G22 quarry photographs | **open** | none | `search_sources` pictures: "stone quarry Odisha Keonjhar Mayurbhanj Khiching Lalitgiri", "quarry Odisha" (one hit, a Sundarpur house, unrelated), "Khiching stone" (only the Kichakeswari temple at Khiching, CC BY-SA 4.0: usable for Fig. 52's Khiching, not a quarry), "khondalite rock" (Visakhapatnam outcrops by Adityamadhav83, CC BY-SA: another state, a stand-in at most), "Konark handicraft market stone carvings shop", "Odisha stone carving shop sculptures", "Konark souvenir" (none). The Drive's film is the remaining hope (P25). |
| G23 pumping a flooded quarry | **open for Odisha** | c-017 (monsoon July to end of October, two DSRs) and c-044 (cyclone Fani's losses) add climate | The 15 November minutes' pumping line (dossier, Meeting 2, B, "pumps keep pumping, so it takes one month, two months, three months") is a speaker from "Cheekpur" whose stone goes to Colgate for toothpaste: another tradition, not Odisha's. Not proposed. |
| G24 quality across Keonjhar's deposits | **partly filled** | c-035 (quartz-veined talc-schists near Kendujhargarh), c-060, c-061 (five soapstone colours at Dhakotha), c-063, c-005 and c-049 (Sukhuapada khondalite sub-standard and brittle) | no GSI or IBM text comparing deposits; IBM yearbooks not read (lesson 46: too general) |
| G25 closure dates | **partly filled** | c-075 (a state ban on mining rocks, reported in December 2014), c-068 (restrictions reported May 2020), c-055 and c-056 (the reservation notification, reported December 2019), c-026 (Kuladiha sanctuary ban, reported 2015) | no notice dating the closure of the kochila, kenduadi or green-stone quarries; "baulamalia stone" restriction at Narangarh (a web summary of a Sambad report) could not be found at an address the reader opens |
| G27 the transport rule | **open** | the policy side is filled: c-019, c-020, c-040 (Handicrafts Policy-2019 reserves artisans' quarries for state agencies), c-008, c-009 | the rule that seizes raw stone and frees carved work: no source ties a transit-pass rule to carvers. Lead: the Directorate of Handicrafts' "Notification for SoP" on supplying stone to artisans through raw material banks and stone depots (`https://crafts.odisha.gov.in/wp-content/uploads/2023/10/Notification-for-SoP.pdf`), refused from this machine (robots for the reader; connection refused for curl and WebFetch). A contributor in India can open it and give it with `supply_source`. |
| G28 forest and quarrying | **filled for Jajpur, Balasore, Parabhadi; open for Keonjhar** | c-023 (Jajpur DIC: mines in forests, no leases), c-026 (Kuladiha sanctuary), c-051 and c-052 (Parabhadi's trees and environment clearance), c-068 (Keonjhar restrictions) | no Keonjhar forest-clearance order naming the carvers' quarries |
| G29 the temple projects' stone | **filled** | c-001 to c-003, c-006, c-007, c-012, c-048, c-055, c-056, c-071 | tonnage is given as cubic metres per project (c-006, c-007): Fig. 57 can draw its arrows to scale |
| G32 Eastern Ghats khondalite | **filled** | c-011, c-014, c-058, c-082, c-083 | GSI Bhukosh not usable (D3) |
| G33 the northern rocks | **partly filled** | c-035 (talc-schists under Kolhan sandstones), c-084 (serpentinites west of Khiching), c-088 (steatite at Kendumundi, Kesna, Lulung) | Barbil's pink stone: no geological source found |
| G47 Konark's past shoreline | **partly filled** | c-079 (reported originally on the coast), c-080, c-081, c-037, c-038 | no dated shoreline or distance to today's coast |
| G68 the GI's renewal | **filled as far as the registry shows** | c-032 (status Registered; renewal notice 30-01-2017; Form GI-4 30-03-2017); held 81a14b29 (valid to 08-04-2027) | read 2026-12-09: the registry lists no document after 30-03-2017 |

## 4. For other lanes (the lead copies these into their briefs)

- **Lane B (G04, Fig. 7, 11):** the Mayurbhanj gazetteer lists **Kendumundi** among steatite deposits (c-088), a place name behind the EPCH's "kendumundi" and the ODOP Jajpur sheet's "Kendumundi" soft stone (`https://eodbodisha.odisha.gov.in/Upload/ODOP/Prod_Desc/Jajpur.pdf`, lines 5-7: "Soft stones like Kendumundi, green stone are used for carving interior decorative works", not proposed by this lane). The Kendujhar gazetteer glosses **khadi** as "a piece of soapstone" (a caste symbol, lines 3344-3345, not proposed).
- **Lane B (G08, Fig. 17):** c-059 gives NE-SW foliation of Khordha's Eastern Ghat rocks, khondalite among them.
- **Lane D (G67, Fig. 61):** c-030 (Baulagadia training centre, 1979; two-year course, then one-year from 2015). **(G69, Fig. 74):** c-047 (thousands of sculptors in Jajpur), c-064 against c-070 (Dhakotha: about 400 carvers in 2010-2011, "a few dozens" in 2020). **(Fig. 58):** c-086 (Khiching's temples renovated in 1924). Sukhuapada's 1,400-year claim is in Sharma's abstract (`https://zenodo.org/records/14435749`), not proposed.
- **The differ board (Fig. 94):** c-008 (blocks reserved "to support these artisans") against c-056 (reserved for the ABADHA heritage project); c-060 (Dhakotha self-dependent for stone, 2010-2011) against c-068 and sb-018; c-064 against c-070.
- **Source titles (lesson 17):** the gate stored the Jajpur DSR under its PDF's junk title "Microsoft Word - Draft_dsr_Jajpur -Khondalite_ 19.04.2024 (1)" (source `adf36f38`). `source-titles.json` should give it "Khondalite Block DSR of Jajpur District (draft)".

## 5. Outcomes, read 2026-12-09 16:08 UTC (the lead stopped the lane before the queue drained)

Read from `get_page` brief (which lists published facts by id; it stopped at its cursor in the history chapter, so the market and people chapters were not listed) and three `get_proposal` reads (c-011, c-017, c-021).

- **Confirmed published (18):** c-004, c-005, c-009, c-011, c-013, c-014, c-017, c-021, c-026, c-035, c-037, c-038, c-041, c-044, c-049, c-050, c-051, c-053, each approved at once (PROVISIONAL). Their fact ids are in the tables above.
- **Refused by a gate:** none seen yet. **Refused at the door and re-sent fixed:** c-007, c-008, c-071, c-092 (quotes over 300 characters), all now queued.
- **Not read (73):** still queued at 16:08, or published in the chapters the brief did not reach. The settle pass reads them by key.
- **Likely duplicates to watch:** lane B published two Dhakotha facts from the same Chitrolekha paper (`e5c102d3`, soapstone mines and talc; `1ac5f421`, the five soapstone colours). c-060 and c-061 may come back refused as duplicates; let them go. Lane B also published "Odisha's Artisan Grade Stone Policy, 2021" (`4202c465`): G27's policy side has a second source there.

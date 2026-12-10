# Nizamabad Black Pottery: research lane PHML (place, history, market and law)

Lane PHML, 2026-12-09, about 15:45 to 17:00 UTC. It owns gaps G39 to G58 and datasets D1 to D6 (`research-gaps.md` sections 4 and 8). Keys are `nbp-phml-NNN`; the method is `research-brief.md`.

## Result

- **Sent: 92 proposals** in 8 batches: 87 facts (`nbp-phml-001` to `090`; 014, 053 and 070 were dropped before sending) and 5 re-sends (`086b` to `090b`), from 19 works, 15 of them new to the site (the Imperial Gazetteer's one fact was refused, so 14 new works reach the page).
- **Outcomes,** read once at about 16:47 UTC, the last seven at 16:53 and the re-sends at 17:03 (the page brief, then `get_proposal` for every key not in it):
  - **79 published** (74 first time and all 5 re-sends), all PROVISIONAL and approved at once (`084`, the 700 years, kept as sources differ; `086b`, the clay problem "solved", stands against the makers' own words);
  - **13 refused:** 2 by DUPLICATE (`006`, `079`), 6 by NOVELTY (`009`, `019`, `032`, `061`, `068`, `080`), none of them mendable from its source without rewording past the gate; and 5 by QUOTES (`086` to `090`), only because "News18" in the statement put the number 18 in no quote;
  - **the 5 QUOTES refusals were fixed and re-sent once** at 16:55 UTC (`086b` with the artisan's line that names Local 18; `087b` to `090b` attributed to "a Hindi news report"), and **all 5 published** (read at 17:03 UTC). Distinct facts: 79 published, 8 refused.
  - None held for a reviewer. Every quote was checked with `read_source` before sending.
- **Published by field:** ECONOMICS 16, SOCIETY 13, POLICY 13, HISTORY 10, GEOLOGY 6, DESIGN 6, PROCESS 4, MATERIALS 3, ECOLOGY 3, GEOGRAPHY 3, CLIMATE 1, BOTANY 1 (the page's first BOTANY facts came today: BOTANY now holds 3).
- **Published by chapter (home):** 12 Azamgarh's ponds 15; 13 History 14; 14 Market and law 24; 15 The potters 13; and 13 in chapters 2 to 10 (documents of the past that answer a making question, each noted for its lane below).
- **The page** went from 313 facts at this lane's start to 427 at the read (all lanes).
- **Supplied:** 2 sources (`supply_source`, BLOCKED_SITE): the ODOP portal's Azamgarh page (`2d8d7dcd`) and the V&A record 436-1852 (`fecaa24a`).
- **Reported:** 1 site defect (`report_site_gap`): Azamgarh's district panel carries Sanganeri's river story (D1 below).
- **Datasets:** D1 ready (the site's own district record, fetch recipe below); D5 a count only; D6 ready but for four unlocated places; D2, D3 and D4 open (no open district table reachable without a form).

## What was read, and why it matters

The page held almost no document older than the 2013 GI application. This lane cited nineteen works, fifteen of them new to the site; the four already held were Watt's catalogue, Tiwari 2025, the GI registry page and GI Journal 68. Together they give the craft a record from 1883 to 2026, the spine of chapter 13 (Figs. 63 to 65) and of the counts in Fig. 73.

"What it gave" lists what each work holds for the page; a few of those lines were refused, and the proposals table at the end gives every outcome.

| Work | Year | Where it is cited | Grade | What it gave |
|---|---|---|---|---|
| V&A, huqqa base 436-1852 (**supplied**, supplied id `fecaa24a-11b4-401f-b366-ad839cb007f8`) | c. 1850 | `https://collections.vam.ac.uk/item/O449318` | C | black earthenware huqqa base, glazed, silver painted decoration, "Probably Nizamabad or Azamgarh". The place note is in the museum's record (`api.vam.ac.uk/v2/object/O449318`) but not drawn in the item page, so its words were supplied. The earliest dated piece found; it has an image (V&A terms, 768 px) for P28. |
| F. H. Fisher, *Statistical, Descriptive and Historical Account of the North-Western Provinces*, vol. XIII part I, Azamgarh | 1883 | `https://archive.org/stream/wbsl.16041/16041_djvu.txt` | A | "said to be indigenous to Azamgarh"; annual value no more than Rs. 820; "confined to three men, who guard its secret closely"; fineness reached in the last 30 years; a family of potters; sajji exported; Nizamabad 8 miles west, population 1881 |
| George Birdwood, *The Industrial Arts of India*, part II (new edition) | 1884 | `https://archive.org/stream/industrialartsof00birduoft/industrialartsof00birduoft_djvu.txt` | A | Azimghar's black and silvery pottery among India's fancy wares made for export; the black "obtained by baking it with mustard oilseed cake"; the pattern etched **after** baking; a water-jug with horn-like handles in the India Museum, "the only tolerable example" |
| H. R. C. Dobbs, *A Monograph on the Pottery and Glass Industries of the North-Western Provinces and Oudh* | 1895 | `https://archive.org/stream/in.ernet.dli.2015.107101/2015.107101.Monograph-On-The-Pottery-And-Glass-Industries_djvu.txt` | C (the archive record names no publisher) | Bhairopur's pond clay; kabiz made with reh; prices (milk jugs 7 annas, a vase 10 annas); exports to Calcutta, Sylhet and Bombay for Europe, Rs. 600 a year and declining; the Gujarat designs replaced by "a Grecian style"; Birdwood's verdict |
| *Indian Art at Delhi, 1903* (George Watt's official catalogue) | 1903 | `https://archive.org/stream/cu31924010093056/cu31924010093056_djvu.txt` | A (already held) | Azamgarh among India's black-pottery places; the finer Azamgarh work fired in a closed jar in the kiln; kabis of yellow earth, mango bark and crude carbonate of soda; bamboo and vasaka (*Adhatoda vasica*) leaves in kabis |
| *Imperial Gazetteer of India*, new edition, vol. VI (Azamgarh District) | 1908 | `https://archive.org/stream/imperialgazettee06grea/imperialgazettee06grea_djvu.txt` | A | "Pottery of a rather poor style is produced at Nizamabad." Vol. XIX has no entry for this Nizamabad (only Hyderabad's). |
| A. C. Chatterjee, *Notes on the Industries of the United Provinces* | 1908 | `https://archive.org/stream/notesonindustri00chatgoog/notesonindustri00chatgoog_djvu.txt` | A | Nizamabad among the province's chief art-pottery centres; potters "very small" in number; silver foil or a mercury-tin amalgam let in **before** the kiln (Dobbs and the 1911 gazetteer say after the baking: a sources-differ pair for Fig. 31); hawked by pedlars in the eastern districts; "neither high nor pure" |
| D. L. Drake-Brockman, *Azamgarh: A Gazetteer* (District Gazetteers of the United Provinces, vol. XXXIII) | 1911 | `https://archive.org/stream/dli.csl.2919/2919_djvu.txt` | A | the pottery paragraph (origin with Abdul Farah Nizamabadi under Aurangzeb, the ware, kabiz "rust-coloured earth", the inlay after baking, the black-pebble claim); the town (on the Tons, 8 miles west, the saint Nizam-ud-din, a qazi under the Mughals, 4,476 people in 1901); geology, kankar, brick earth, usar and reh, sajji; lakes, jhils and fishing leases; 208,728 goats in 1909; potters in every tahsil, 27,512 Kumhars |
| *Census of India 1961*, vol. XV, part VII-A, *Pottery Industry in Uttar Pradesh* | 1961 | `https://censusindia.gov.in/nada/index.php/catalog/30946/download/34127/43626_1961_KHU.pdf` | B | thirty families at Nizamabad; clay once free from village ponds, paid for after zamindari's abolition |
| *Uttar Pradesh District Gazetteers: Azamgarh* | 1989 | `https://archive.org/stream/dli.csl.2902/2902_djvu.txt` | A | 4 registered co-operative pottery units, 60 persons, Rs 13,500 in 1975; a Pottery Development Centre planned at Nizamabad; black clay "plentifully available"; 7,642 potters and clay formers in the district in 1961; Nizamabad 17 km from headquarters |
| ICAR and NAAS, *Degraded and Wastelands of India* | 2010 | `https://icar-nbsslup.org.in/wp-content/uploads/2022/Books/Publication_Degraded-and-Wastelands.pdf` | C | Azamgarh 100 thousand ha affected by sodicity (Table 25: 32 exclusively sodic, 68 eroded sodic) |
| *Times of India*: "Now GI tag for black clay pottery of Nizamabad" (2 December 2015) and "Azamgarh's black pottery: a nine-year journey of revival" (17 August 2026) | 2015, 2026 | the two TOI addresses in the table | C | potters' condition "abysmal" at the GI's grant; ODOP flagship, SFURTI CFCs, loan subsidies, export programmes, Delhi traders, turnover "in the crore range", youth returning |
| ODOP portal, Azamgarh page (**supplied**, `supply_source` BLOCKED_SITE, supplied id `2d8d7dcd-3334-4a1e-be7c-d3a2b605ad4b`) | 2026 | `https://odopup.in/en/districts/azamgarh` | C | the CFC at Begpur Khalsa, Nizamabad (blunger, pug mills, tunnel kiln); Exim Bank's Rs 51 lakh packaging facility; the Hindi description's lacquer finish. The page renders by script, so the fetcher read nothing; its values were copied verbatim from the page's data payload, the CFC's phone number left out. |
| Press Information Bureau, "GST Rate Cut: Empowering Livelihood and Growth in Uttar Pradesh" (2 October 2025; archived copy, the live page answers 403) | 2025 | `https://web.archive.org/web/20251002084457/https://www.pib.gov.in/PressReleasePage.aspx?PRID=2174018` | B | GST on pottery and terracotta cut from 12% to 5%; Nizamabad Black Pottery a GI-registered ODOP cluster; 10,000 to 15,000 artisans across the Gorakhpur and Azamgarh clusters |
| News18 Hindi (Local18), "मिट्टी को खास धुएं से देते हैं काला रंग, विदेशों तक पहुंच रही ब्लैक पॉटरी" (23 November 2026; archived copy, the live page answers 403) | 2026 | `https://web.archive.org/web/20261126044031/https://hindi.news18.com/news/uttar-pradesh/azamgarh-nizamabad-black-pottery-700-year-old-art-transition-from-local-to-global-local18-11006132.html` | C | an artisan's "about 700 years"; the first wares (pickle, water and curd pots); clay "no longer a problem" (against the makers' own words); self-help groups; wages then and now; ODOP exhibition stalls; traders from Mumbai, Kolkata and Gujarat buying by the truckload. Quoted in Hindi. |

Also read: Tiwari 2025 (held) for its 25 km and "more than 500 registered pottery artists" lines, which the MM lane left for this lane; the GI registry page (held) for its document ledger; GI Journal 68 (held) for the facilitating body.

**Spent:** about 42 `read_source` calls (about 100 quote checks and 15 page reads), 3 `lookup`, 19 searches, 2 `supply_source`, 1 `report_site_gap`. The archive texts were downloaded to this machine with `curl` and searched locally, so only the passages quoted were read through the account.

**Tried and not usable:** the V&A API (no Nizamabad pottery); CRC 2026 chapter "The Role of Black Pottery in Cultural Storytelling..." (DOI 10.1201/9781003796466-7: no main text); S. S. Das, "Nizamabad Pottery", *Trans. Indian Ceramic Society* 1942 (DOI 10.1080/0371750x.1942.11011944: paywalled, for SMK or a supplied copy); the ODOP CFC PDF (`api.odopup.in/uploads/cfc/49a752ed-...pdf`, a scan with no text); Wikipedia's Nizamabad entry (2001 population only, grade C); CGWB's old district-brochure address (404).

## Datasets: how a builder fetches each

### D1. Azamgarh's climate (Fig. 59; G39, G45)

The site's own district record. Never type a value into the page: read it at build time.

```
curl -s https://kalavigyan.vercel.app/api/map/districts/123 > district-123.json
```

`district` is `{districtLgd: 123, name: "Azamgarh", stateName: "Uttar Pradesh"}`, which confirms the page's key `lgd:123`. Values sit in `land.facets[]`; take the facet whose `facet` is `"CLIMATE"` and filter its `values[]` by `variable` and `stat`. Each value carries `datasetCode`, `period`, `unit`, `resolution` and `method`; each dataset's record (licence, citation, DOI, `readOn`, `sha256`) is in the same response's `datasets[]`.

| Figure needs | `variable` | `stat` | `period` | Unit | Dataset (licence) |
|---|---|---|---|---|---|
| Monthly rain, the year ring | `monthly_precipitation` | `NORMAL` | `1981-2025-01` to `-12` (12 values) | mm/month | `CHIRPS_3_0` (CC BY 4.0) |
| Monthly temperature | `mean_temperature` | `NORMAL` (and `DISTRICT_P10`, `DISTRICT_P90` for the band across the district) | `1981-2010-01` to `-12` | degC | `CHELSA_2_1_1981_2010` (CC0) |
| 45-year rain series | `annual_precipitation` | `DISTRICT_MEAN` (and P10, P90) | `1981` to `2025` (45) | mm/year | `CHIRPS_3_0` |
| 45-year temperature series | `annual_mean_temperature` | `DISTRICT_MEAN` | `1981` to `2025` (45) | degC | `GHCN_CAMS_T2M` (public domain) |
| Normals and trends for the caption | `annual_precipitation`, `annual_mean_temperature` | `NORMAL`, `TREND_PER_DECADE`, `TREND_P_VALUE` | `1981-2025` | as stated | as above |
| The monsoon's share; rain's variability | `monsoon_share_jjas`; `annual_precipitation_cv` | `NORMAL` | `1981-2025` | fraction | `CHIRPS_3_0` |
| Hottest month's maximum, coldest month's minimum, seasonality | `max_temperature_warmest_month`, `min_temperature_coldest_month`, `precipitation_seasonality` | `NORMAL`, P10, P90 | `1981-2010` | degC, CV % | `CHELSA_2_1_1981_2010` |

```python
import json
d = json.load(open("district-123.json", encoding="utf-8"))
clim = next(f for f in d["land"]["facets"] if f["facet"] == "CLIMATE")["values"]
rain = sorted((v for v in clim if v["variable"] == "monthly_precipitation" and v["stat"] == "NORMAL"), key=lambda v: v["period"])
temp = sorted((v for v in clim if v["variable"] == "mean_temperature" and v["stat"] == "NORMAL"), key=lambda v: v["period"])
series = sorted((v for v in clim if v["variable"] == "annual_precipitation" and v["stat"] == "DISTRICT_MEAN"), key=lambda v: v["period"])
```

- Keep the dataset's precision; whole degrees on maps; credit each dataset's `attribution`.
- **G45, drought years:** no source read names Azamgarh's drought years. Draw the 45 annual totals as they stand and call none of them a drought; the held `9099a7e9` (frequent drought made clay scarce, Folkartopedia) is the only sentence about drought.
- The same response also holds `SOIL` (SoilGrids 2.0, CC BY 4.0: `clay`, `silt`, `sand`, `phh2o`, `cec`, `soc`, `bdod`, `nitrogen` at 0-5, 5-15 and 15-30 cm, district mean, P10 and P90), `WATER` (HydroRIVERS: river density and length, distance to a major river, Strahler order; shown only inside the site's own maps) and `TERRAIN` (Copernicus GLO-90 elevation and slope). Fig. 61 can draw the district's top-soil clay, silt and sand from `SOIL`, and Fig. 60 its pH, with these as the cited values.
- **A site defect, reported** (`report_site_gap`, DRAWING): `land.blocks[0]` of this response is Sanganeri's Mashi river story for Jaipur (lgd 102), not Azamgarh's. Use only `land.facets` and `datasets`, never `land.blocks[0]`, until the team fixes it.

### D2. Sodic land of Azamgarh (Figs. 16, 60; G42)

- **Facts, not a layer, for now:** `nbp-phml-065` (ICAR and NAAS 2010, Table 25: 100 thousand ha affected by sodicity, 32 exclusively sodic and 68 eroded sodic) the 1911 gazetteer's saline earths (`029`) and sajji (`033`), and the other lane's reh as a saline efflorescence (`51d5c6bd`); this lane's usar definition (`032`) was refused as held. Fig. 60 draws these as numbers with their sources, not as patches.
- **No open map of the patches was found.** The atlas's maps are figures in an "All rights reserved" PDF. NRSC's *Wastelands Atlas of India* and UPBSN's maps were not reached. Until an open layer exists, Fig. 60 shows the district outline with the counts, and SoilGrids `phh2o` (D1's response) as the district's top-soil pH, labelled as a modelled district mean.

### D3. Water bodies of Azamgarh by ownership and use (Figs. 10, 58; G43)

- **Open.** The Ministry of Jal Shakti's *First Census of Water Bodies* (2023) volume 1 (`https://www.jalshakti-dowr.gov.in/static/uploads/2024/03/2023040672-3.pdf`, 9.7 MB, 200 pages) has no text layer, so nothing can be quoted from it as fetched. data.gov.in lists "First Census of Water Bodies Data" (`https://www.data.gov.in/catalog/first-census-water-bodies-data`, GODL-India), but its files download through a form, which the dataset guide does not allow.
- **What the page has instead:** the 1911 gazetteer's lakes and jhils (`034`), their drying in the hot season (`035`) and fishing leases on the smaller tanks (`036`); the 1961 monograph on clay from village ponds (`050`); the makers' own pond facts (held).
- **For the lead:** ask the Ministry (or the UP Minor Irrigation department) for the Azamgarh district table as a CSV, then `propose_dataset` it; or supply volume 2's Uttar Pradesh pages with `supply_source` and quote their rows.

### D4. Goats, cattle and buffalo in Azamgarh (Fig. 62; G44)

- **Open for the modern count.** data.gov.in holds "District-wise Details of Livestock Population in Uttar Pradesh - 20th Livestock Census 2019" (`https://www.data.gov.in/resource/district-wise-details-livestock-population-uttar-pradesh-20th-livestock-census-2019`, GODL-India, contact jsdairy-ahd). Its file `livestock_census_2019_Uttar_Pradesh.csv` answers 403 to a direct fetch and downloads only through the site's form, so it is not usable as the guide stands. DAHD's PDF (`https://www.dahd.gov.in/static/uploads/2026/09/792e283baf05487202e9710656ffb0df.pdf`, 50 pages) is all-India only.
- **What the page has:** 208,728 goats and 71,049 sheep in 1909 (`037`). The 1989 gazetteer has a district livestock table in its Chapter IV, but its census year did not survive the OCR, so nothing from it was proposed.
- **For the lead:** the DAHD district-wise volume of the 20th census, or the CSV obtained by hand and given with `propose_dataset`.

### D5. GI 459's authorised users (Figs. 67, 73)

- **Count only.** The registry page `https://search.ipindia.gov.in/GIRPublicSearch/Application/Details/459` (held) has an "Authorized User Details" table: serial, AU number (`AU/<n>/GI/459/<k>`), name, address, status. The held fact `5c249336` gives 53 entries.
- The table holds **no dates**, and its names and addresses are personal data: never show, quote or count them by locality.
- The page's "Document Details" table is the GI's own ledger. Facts `046` to `048` add the formality check (26 March 2014), the reply (22 July 2014), the examination report (31 October 2014) and its reply (17 November 2014), and the papers filed on 31 October 2013. With the held `432245d9`, `2f014d43`, `8790ecf3`, `eb984167` and `79011864` they make Fig. 67's ledger.

### D6. The map: outline, rivers, roads, places (Figs. 57, 64)

- The site draws the outline (Survey of India), the district's boundary (indicative) and its layers; read every layer's record with `get_page` and guide `map-layers/1`. Area layers held for this district: `annual-precipitation`, `river-density`, `elevation`, `slope`.
- **Places by Wikidata** (`lookup`, CC0): Nizamabad town `Q2424539` (26.05 N, 83.06 E); Nizamabad tehsil `Q123259857`; Azamgarh district by `lgd:123`. **Bhairopur, Dhuripur, Nasirpur and Avantika Dham have no Wikidata item**: name them in words where a source puts them, never as guessed points.
- **Rivers:** the Tons by OpenStreetMap's name through the site's small-rivers layer; the Kunwar (it joins the Tons near the town, says the 1911 gazetteer; OCR "lyun-war", not proposed).
- **Distances, each with its source (sources differ):** 8 miles west of Azamgarh (1883 `076`, 1911 `040`); 17 km from the headquarters (1989 `074`); 13 km (written process, held `5525188e`); 25 km (Tiwari 2025 `044`); about 100 km north of Varanasi (held `f4edc177`) or about 80 km (held `513ddee5`). Any distance the page computes itself is labelled computed.

## Gaps G39 to G58: where each stands

| Gap | Status | What was done or searched |
|---|---|---|
| G39 climate | **Dataset, ready** | D1 above. No fact proposed: district values are the site's own data. |
| G40 place data | **Partly** | 1881 and 1901 populations (`076`, `043`); Bhairopur's pond clay (`027`); Wikidata for the town. No Census 2011 town figure from an open official source (census2011.co.in is unofficial; Wikipedia has 2001 only). Avantika Dham and Kotila not located by any source read. |
| G41 geology | **Partly** | 1911: Gangetic alluvium, saline earths, brick earth, kankar (`029` to `031`). CGWB's district brochure not reached (old address 404). No section across the district. |
| G42 usar and reh | **Done for facts (`032` refused as held); no open map** | `028` (kabiz made with reh, Dobbs), `033` (sajji exported), `065` (100 thousand ha sodic), `020` (crude carbonate of soda in kabis, Watt). |
| G43 ponds | **Partly** | `034` to `036`, `050`. Water Bodies Census not usable (D3). |
| G44 animals | **Partly** | `037` (1909). 2019 census gated (D4). |
| G45 drought | **Open** | No source names Azamgarh's drought years (D1 note). |
| G46 district gazetteers | **Done** | 1911 (`006` to `010`, `029` to `043`) and 1989 (`069` to `075`). |
| G47 colonial surveys | **Done** | Fisher 1883, Birdwood 1884, Dobbs 1895, Chatterjee 1908, the Imperial Gazetteer 1908 (`001` to `005`, `012` to `017`, `021` to `028`, `068`, `077` to `080`). |
| G48 exhibition and museum records | **Done for one piece** | Watt 1903 (`018` to `020`, `066`); the V&A huqqa base 436-1852, c. 1850, "probably Nizamabad or Azamgarh" (`083`), and Birdwood's India Museum water-jug (`080`, refused by NOVELTY; the jug stays a lead for the pictures lane). P28: the V&A object has an image (V&A non-commercial terms, at most 768 px); the pictures lane places it. The jug Birdwood saw was not traced. |
| G49 GI 459's file | **Done but the specification** | `046` to `049`, `064`, `067`. The statement of case and the map are listed in the registry's file but their PDFs were not read. |
| G50 ODOP, CFC | **Done** | `051`, `052` (ODOP portal, supplied), `055` to `057`, `062`, `073` (the 1989 plan for a Pottery Development Centre). No unit count or export figure in an official source. |
| G51 markets and exports | **Done** | 1883 value (`002`), 1884 made for export (`077`), 1895 exports (`023`, `024`), 1908 pedlars (`016`), 1989 fairs (`071`), 2026 traders, exports and wages (`058`, `059`, `088`, `090`), the early-2010s slump (`063`). EPCH and DC Handicrafts figures not found. |
| G52 metal prices | **Not searched** (conditional) | Held `b33c6bce` (mercury USD 200 a kg in 2014) remains the only one. |
| G53 awards | **Not searched** | Award lists name people; left. Held `b9a859f1` and `4a5a525b` stand. |
| G54 Yuva Udyami order | **Dropped** | sb-066 on the loan scheme was refused as too general; `056` (loans under ODOP, TOI) covers the potters' side. |
| G55 GST | **Done** | PIB names the cluster and the cut from 12% to 5% on pottery and terracotta (`081`); the potters' wish is held (`57ae0bc3`). |
| G56 clay rights | **Partly** | `050` (1961: free once, paid after zamindari's abolition); `086` (an artisan to News18: the clay problem solved, against the workshop makers' own words). No current UP order naming potters was read. |
| G57 distance | **Done** | Five distances from five sources (D6). |
| G58 number of potters | **Done** | 1883 three men (`004`), 1908 "very small" (`013`), 1911 27,512 Kumhars in the district (`039`), 1961 thirty families at Nizamabad (`011`) and 7,642 potters in the district (`075`), 1975 60 persons in 4 co-operatives (`069`), 2025 more than 500 registered artists (`045`), 10,000 to 15,000 artisans across the Gorakhpur and Azamgarh clusters (PIB, `082`), mid-2020s several hundred (`060`); women in self-help groups (`087`). |

## For other lanes and the lead

- **SMK:**
  - Dobbs 1895 describes the fine wares fired two or three to a big jar with straw and oilseed husks, its mouth sealed with clay, in the kiln (the passage beginning "In the case of fine wares two or three articles" in the Dobbs text above); a sealed-pot account 130 years old, for G13 and Fig. 40. Not proposed here; the other lane already holds Dobbs's black-ware passage (`075e81c4`, `4107053e`), so check whether the jar is among them.
  - Dobbs's black-pebble recipe is for **black patterns on household vessels** of the northern districts; the 1911 gazetteer applies it to Nizamabad's black (`008`). Fig. 43 and the differ board should say so.
  - `020` (Watt 1903: kabis with crude carbonate of soda, published) and `066` (bamboo and vasaka leaves in kabis, published, one of BOTANY's first three facts) touch G05 and G07; `019` (Watt's closed jar) was refused.
- **MM (lane done):** `054` (ODOP's Hindi description: a lacquer shine after firing) answers G36 in part.
- **Fig. 31, sources differ:** Chatterjee 1908 has the amalgam let in **before** the kiln (`015`); Dobbs 1895 and the 1911 gazetteer have it rubbed in **after** the baking into lines etched on the **unbaked** ware (`010`); Birdwood 1884 has the pattern itself etched **after** baking (`079`, refused as a duplicate of the GI journal's `b7524b0d`; the builder can cite Birdwood's line from this log only through a held fact).
- **Fig. 43, sources differ on the black:** a smoking process (Chatterjee, held facts), mustard oilseed cake in the firing (Birdwood `078`), black pebbles brushed on (1911 `008`), kabis and cow-dung smoke in a closed jar (Watt `020`; the closed jar itself is the other lane's `032106bc`, this lane's `019` having been refused).
- **Fig. 63, the craft's age and origin:** 1883 "said to be indigenous to Azamgarh" (`001`) against the Gujarat and Kutch accounts; 1883's "fineness reached during the last 30 years" (`003`); Dobbs's Gujarat designs kept "until the beginning of the century" (`025`); an artisan's "about 700 years" (`084`) beside the held 300, 400, 500 and 600.
- **Facts told twice across lanes (for the lead, an Admin's `stage_reviews` to retract one of each pair).** Another lane worked from Dobbs, Watt and Birdwood at the same hour, and both copies passed the DUPLICATE gate because they sat in the queue together:
  - Birdwood's black from mustard oilseed cake: this lane's `078` (`4a922ee0`) and the other lane's `7a39a318`;
  - Watt's kabis of yellow earth, mango bark and crude carbonate of soda: this lane's `020` (`17511ed0`) and `a5bef19b`;
  Keep the other lane's copy where the figure is theirs (Figs. 40 and 43 are SMK's) and retract this lane's.
- **Lesson for the lead** (`lessons.md`): archive.org's `stream/<id>/<file>_djvu.txt` address is read whole by the gate and graded by the item's record; the `details/<id>` page reads as two lines. Download the djvu text with `curl` to find passages, then spend reads only on quote checks. The gate folds an ordinary line-break hyphen ("diver- sified") but not the "¬" these scans use: end a quote before a "¬". And a number inside a name counts as a number: "News18" in a statement was refused by QUOTES ("18 … appears in none of its quotes") wherever no quote carried "18"; name such a source without its digits, or quote a line that carries them.

## Every proposal

| Key | Proposal | Field | Gap | Ch. / home | Source | Fact | Outcome |
|---|---|---|---|---|---|---|---|
| phml-001 | a530bc00 | HISTORY | G47 | 13 / 63 | Fisher 1883 | The 1883 statistical account of Azamgarh says the manufacture of the polished black pottery, diversified wi... | published, `15a1df23` |
| phml-002 | 0b926cee | ECONOMICS | G51 | 14 / 70 | Fisher 1883 | The 1883 statistical account of Azamgarh says the black pottery could scarcely rank as a branch of commerce... | published, `3d68be5f` |
| phml-003 | 2d8a6465 | HISTORY | G47 | 13 / 63 | Fisher 1883 | The 1883 statistical account of Azamgarh says the black pottery's present fineness of execution had been re... | published, `b4d02a94` |
| phml-004 | e572f724 | SOCIETY | G58 | 15 / 73 | Fisher 1883 | The 1883 statistical account of Azamgarh says the black pottery work showed no sign of extension because th... | published, `1b0863f6` |
| phml-005 | 69f7464a | HISTORY | G47 | 13 / 65 | Fisher 1883 | The 1883 statistical account of Azamgarh says the fancy pottery made in Nizamabad by a family of potters li... | published, `6e59b021` |
| phml-006 | bde6bb62 | HISTORY | G46 | 13 / 65 | Gazetteer 1911 | The 1911 Azamgarh district gazetteer says Nizamabad's fancy pottery had some local celebrity, its art said ... | **refused**, DUPLICATE of `776d34f0` (the Gujarat origin with Abdul Farah) |
| phml-007 | fbe6c9bf | DESIGN | G46 | 13 / 65 | Gazetteer 1911, Dobbs 1895 | The 1911 Azamgarh district gazetteer describes Nizamabad's pottery as a black or reddish brown ware, orname... | published, `bbed20ae` |
| phml-008 | 384ffd3f | PROCESS | G46 | 9 / 43 | Gazetteer 1911 | The 1911 Azamgarh district gazetteer says Nizamabad's black colour was made by grinding black pebbles, mixi... | published, `71285429` |
| phml-009 | ed27a203 | MATERIALS | G46 | 4 / 13 | Gazetteer 1911 | The 1911 Azamgarh district gazetteer says a dark terra-cotta colour was produced on Nizamabad's pottery by ... | **refused**, NOVELTY (kabiz's rust colour read as held) |
| phml-010 | 8ea947da | PROCESS | G46 | 10 / 48 | Gazetteer 1911, Dobbs 1895 | The 1911 Azamgarh district gazetteer says that after the baking, silver foil or an amalgam of mercury and t... | published, `73e23ae3` |
| phml-011 | 4775baed | SOCIETY | G58 | 15 / 73 | Census 1961 | The 1961 Census handicrafts monograph on pottery in Uttar Pradesh says thirty families were reported to be ... | published, `55fb59c4` |
| phml-012 | 8fe405e7 | HISTORY | G47 | 13 / 65 | Chatterjee 1908 | Notes on the industries of the United Provinces lists Nizamabad, in Azamgarh, among the chief centres of th... | published, `364acf70` |
| phml-013 | b8a5e3f1 | SOCIETY | G58 | 15 / 73 | Chatterjee 1908 | Notes on the industries of the United Provinces says the number of Nizamabad's potters was very small, and ... | published, `7121b69a` |
| phml-015 | 256b4e39 | MATERIALS | G47 | 7 / 31 | Chatterjee 1908 | Notes on the industries of the United Provinces says Nizamabad's white lines were made with silver foil or,... | published, `1ac893cb` |
| phml-016 | 3f193019 | ECONOMICS | G51 | 14 / 70 | Chatterjee 1908 | Notes on the industries of the United Provinces says Nizamabad's pottery was hawked by pedlars in all the e... | published, `d75a3e46` |
| phml-017 | be9e79ea | DESIGN | G47 | 13 / 65 | Chatterjee 1908 | Notes on the industries of the United Provinces judges that the Nizamabad art is neither high nor pure, but... | published, `fc64075a` |
| phml-018 | 65f8460d | HISTORY | G48 | 13 / 65 | Watt 1903 | The official catalogue of the 1902-1903 Delhi exhibition names Azamgarh, with Aligarh in the United Provinc... | published, `7ee1fdbf` |
| phml-019 | 75aaec1d | PROCESS | G48 | 8 / 40 | Watt 1903 | The official catalogue of the 1902-1903 Delhi exhibition says the finer work of Azamgarh was fired in a clo... | **refused**, NOVELTY (the sealed pot held; oil cake the only new term) |
| phml-020 | 2a273ed6 | MATERIALS | G48 | 4 / 16 | Watt 1903 | The official catalogue of the 1902-1903 Delhi exhibition says Azamgarh's finer black pottery was washed bef... | published, `17511ed0` |
| phml-021 | c2ad0e6d | DESIGN | G47 | 2 / 2 | Dobbs 1895 | A monograph on the pottery and glass industries of the North-Western Provinces and Oudh says the articles o... | published, `9ee85fdf` |
| phml-022 | 6a027832 | ECONOMICS | G47 | 14 / 69 | Dobbs 1895 | A monograph on the pottery and glass industries of the North-Western Provinces and Oudh calls Azamgarh pott... | published, `ccc2760c` |
| phml-023 | a681d59d | ECONOMICS | G51 | 14 / 70 | Dobbs 1895 | A monograph on the pottery and glass industries of the North-Western Provinces and Oudh says Nizamabad's po... | published, `254c607d` |
| phml-024 | b31b42b3 | ECONOMICS | G51 | 14 / 70 | Dobbs 1895 | A monograph on the pottery and glass industries of the North-Western Provinces and Oudh values Nizamabad po... | published, `2bfb5521` |
| phml-025 | 7bde8ab1 | DESIGN | G47 | 13 / 66 | Dobbs 1895 | A monograph on the pottery and glass industries of the North-Western Provinces and Oudh says Azamgarh's pot... | published, `9755895b` |
| phml-026 | b6840255 | DESIGN | G47 | 13 / 65 | Dobbs 1895 | Sir George Birdwood, quoted in a monograph on the pottery of the North-Western Provinces and Oudh, judged A... | published, `478d617b` |
| phml-027 | d020ec30 | GEOLOGY | G40 | 3 / 7 | Dobbs 1895 | A monograph on the pottery and glass industries of the North-Western Provinces and Oudh says Nizamabad's or... | published, `1c2b871a` |
| phml-028 | fe697692 | MATERIALS | G42 | 4 / 16 | Dobbs 1895 | A monograph on the pottery and glass industries of the North-Western Provinces and Oudh says kabiz was prep... | published, `6b55224c` |
| phml-029 | 90eabbc6 | GEOLOGY | G41 | 12 / 61 | Gazetteer 1911 | The 1911 Azamgarh district gazetteer says the district's geology is nothing beyond the ordinary Gangetic al... | published, `861ffe97` |
| phml-030 | d44aecc6 | GEOLOGY | G41 | 12 / 61 | Gazetteer 1911 | The 1911 Azamgarh district gazetteer says kankar, in smaller or larger nodules, occurs in most of the stiff... | published, `9d8bfe91` |
| phml-031 | 8dca04c5 | GEOLOGY | G41 | 12 / 61 | Gazetteer 1911 | The 1911 Azamgarh district gazetteer says brick earth can be had in most places from the beds of grey and y... | published, `973d3c91` |
| phml-032 | 4a8b0b12 | GEOLOGY | G42 | 12 / 60 | Gazetteer 1911 | The 1911 Azamgarh district gazetteer says usar, strictly, is land injured by the saline efflorescence known... | **refused**, NOVELTY (reh as a saline efflorescence held, from the survey and a potter) |
| phml-033 | d83d9f9c | ECONOMICS | G42 | 12 / 60 | Fisher 1883, Gazetteer 1911 | The 1883 statistical account of Azamgarh says carbonate of soda, called sajji, was exported to Patna and ea... | published, `088ae04d` |
| phml-034 | a87b78d7 | ECOLOGY | G43 | 12 / 58 | Gazetteer 1911 | The 1911 Azamgarh district gazetteer says the district's lakes and jhils are very numerous and often of con... | published, `d7b93498` |
| phml-035 | f569ea0d | CLIMATE | G43 | 12 / 59 | Gazetteer 1911 | The 1911 Azamgarh district gazetteer says jhils at the heads of nalas become dry or nearly so in the hot se... | published, `c1a7a2a7` |
| phml-036 | 6d4b1ade | ECOLOGY | G43 | 12 / 58 | Gazetteer 1911 | The 1911 Azamgarh district gazetteer says fishing rights in some estates were sold for a lump sum every sea... | published, `34bb73b3` |
| phml-037 | c9286de9 | ECOLOGY | G44 | 12 / 62 | Gazetteer 1911 | The 1911 Azamgarh district gazetteer records 208,728 goats and 71,049 sheep in the district in 1909. | published, `7e2029d1` |
| phml-038 | ff008e80 | SOCIETY | G58 | 15 / 77 | Gazetteer 1911 | The 1911 Azamgarh district gazetteer says potters were found in all tahsils of the district and usually cul... | published, `a55830b1` |
| phml-039 | 7f371870 | SOCIETY | G58 | 15 / 73 | Gazetteer 1911 | The 1911 Azamgarh district gazetteer counts 27,512 Kumhars among the numerically strongest of the district'... | published, `57279f34` |
| phml-040 | 8f2969a5 | GEOGRAPHY | G57 | 12 / 57 | Gazetteer 1911 | The 1911 Azamgarh district gazetteer places the town of Nizamabad on the banks of the river Tons, 8 miles w... | published, `4217eb4f` |
| phml-041 | 3e9667dc | HISTORY | G46 | 13 / 63 | Gazetteer 1911 | The 1911 Azamgarh district gazetteer says Nizamabad is an old town, said to have been a Hindu settlement, w... | published, `43361e83` |
| phml-042 | a19c7179 | HISTORY | G46 | 13 / 64 | Gazetteer 1911 | The 1911 Azamgarh district gazetteer says that under the Mughals a qazi and pargana officers were stationed... | published, `a9377682` |
| phml-043 | 0f774526 | SOCIETY | G40 | 12 / 57 | Gazetteer 1911 | The 1911 Azamgarh district gazetteer gives the population of Nizamabad in 1901 as 4,476 persons. | published, `1f7feb4e` |
| phml-044 | 820e02df | GEOGRAPHY | G57 | 12 / 57 | Tiwari 2025 | A 2025 review of Nizamabad's black pottery business places the small town of Nizamabad 25 km from the Azamg... | published, `22dcd293` |
| phml-045 | e6224f76 | SOCIETY | G58 | 15 / 73 | Tiwari 2025 | A 2025 review of Nizamabad's black pottery business says more than 500 registered pottery artists with thei... | published, `99a257d1` |
| phml-046 | 906463e3 | POLICY | G49 | 14 / 67 | GI registry | The GI registry's file for application 459 holds a formality check report of 26 March 2014 and the applican... | published, `10da11d9` |
| phml-047 | 7844fd3c | POLICY | G49 | 14 / 67 | GI registry | The GI registry's file for application 459 holds an examination report of 31 October 2014 and the reply to ... | published, `a97e86ef` |
| phml-048 | 11b45e97 | POLICY | G49 | 14 / 67 | GI registry | The GI registry's file holds application 459's statement of case, three affidavits, an annual report and pi... | published, `c632989a` |
| phml-049 | 7f579ddc | POLICY | G49 | 14 / 67 | GI Journal 68 | The GI journal says the Yuva Jagriti Pottery Shilp Samiti's application of 31 October 2013 was facilitated ... | published, `8d23cc8e` |
| phml-050 | 20f801b0 | POLICY | G56 | 12 / 58 | Census 1961 | The 1961 Census pottery monograph says Uttar Pradesh's village potters once dug clay from village ponds or ... | published, `cfbcdef6` |
| phml-051 | b17a7568 | POLICY | G50 | 14 / 72 | ODOP portal (supplied) | The ODOP portal lists a common facility centre at Begpur Khalsa, Nizamabad, giving common production and ki... | published, `71fd1b6e` |
| phml-052 | 24937201 | ECONOMICS | G50 | 14 / 71 | ODOP portal (supplied) | The ODOP portal says a packaging facility for black pottery was set up by Exim Bank under CSR funding of Rs... | published, `0340d09a` |
| phml-054 | ffd985e5 | PROCESS | G36 (MM's, lane done) | 6 / 26 | ODOP portal (supplied) | The ODOP portal's Hindi description of Azamgarh's black pottery says that after the closed, low-oxygen firi... | published, `371e56a4` |
| phml-055 | e2fe6e2e | POLICY | G50 | 14 / 72 | TOI 2026 | The Times of India reports that Uttar Pradesh's ODOP initiative designated black pottery as Azamgarh's flag... | published, `1b439c8a` |
| phml-056 | b3f3708f | ECONOMICS | G50 | 14 / 72 | TOI 2026 | The Times of India reports that Nizamabad's artisans describe easier access to bank loans under ODOP, often... | published, `38387b7d` |
| phml-057 | 4333f0b7 | POLICY | G50 | 14 / 72 | TOI 2026 | The Times of India reports that common facility centres set up under schemes such as SFURTI offered Nizamab... | published, `86d7d08e` |
| phml-058 | 5a893bf2 | ECONOMICS | G51 | 14 / 70 | TOI 2026 | The Times of India reports that much of Nizamabad's black pottery has long moved through traders based in l... | published, `7ee454dc` |
| phml-059 | 8105c65d | POLICY | G51 | 14 / 70 | TOI 2026 | The Times of India reports export capacity-building for the craft by the DGFT, District Industries Centres,... | published, `fc262af7` |
| phml-060 | 7bfdaaa7 | SOCIETY | G58 | 15 / 73 | TOI 2026 | The Times of India reports that by the mid-2020s several hundred artisans and families remained engaged in ... | published, `eff108c4` |
| phml-061 | 7dd06c31 | SOCIETY | G58 | 15 / 77 | TOI 2026 | The Times of India reports that younger people who once migrated for work have begun returning to Nizamabad... | **refused**, NOVELTY ("a general trend claim") |
| phml-062 | 53e945c0 | ECONOMICS | G50 | 14 / 70 | TOI 2026 | The Times of India reports that turnover figures in district plans and media reports place the Nizamabad bl... | published, `1f001a06` |
| phml-063 | 5a4997b8 | HISTORY | G51 | 13 / 63 | TOI 2026 | The Times of India reports that by the early 2010s the craft faced serious pressure: younger people were le... | published, `a08901a6` |
| phml-064 | 779667a1 | POLICY | G49 | 14 / 67 | TOI 2026 | The Times of India reports that artisans and observers note the GI alone did not immediately reverse the cr... | published, `6f19fb22` |
| phml-065 | 8efebb99 | GEOLOGY | G42 | 12 / 60 | ICAR 2010 | A 2010 ICAR atlas of degraded and wastelands names Azamgarh, with 100 thousand ha, among Uttar Pradesh dist... | published, `0bb3b2ad` |
| phml-066 | 952c76a3 | BOTANY | G07 (SMK's) via G48 | 4 / 15 | Watt 1903 | The official catalogue of the 1902-1903 Delhi exhibition says leaves of the bamboo and of the vasaka (Adhat... | published, `9b5b8d5e` |
| phml-067 | b16f8e17 | SOCIETY | G49 | 15 / 77 | TOI 2015 | A Times of India report on the GI tag given to the black clay pottery of Nizamabad says the condition of th... | published, `d3a1ea54` |
| phml-068 | 16dbcd15 | HISTORY | G47 | 13 / 65 | Imperial Gazetteer 1908 | The 1908 Imperial Gazetteer of India, in its Azamgarh District entry, says pottery of a rather poor style i... | **refused**, NOVELTY ("rather poor style" read as adding nothing) |
| phml-069 | f6cc1bcb | ECONOMICS | G46, G58 | 15 / 73 | Gazetteer 1989 | The 1989 Azamgarh district gazetteer counts only four registered co-operative pottery units in the district... | published, `9ad95247` |
| phml-071 | c49a3831 | ECONOMICS | G46 | 14 / 70 | Gazetteer 1989 | The 1989 Azamgarh district gazetteer calls pottery one of the district's oldest industries, still contribut... | published, `6d533d78` |
| phml-072 | ec27827e | GEOLOGY | G46 | 3 / 10 | Gazetteer 1989 | The 1989 Azamgarh district gazetteer says the smooth black clay commonly used by the district's potters is ... | published, `c909b6a0` |
| phml-073 | 0f6b746f | POLICY | G46, G50 | 14 / 72 | Gazetteer 1989 | The 1989 Azamgarh district gazetteer says the government was then giving incentives to develop the pottery ... | published, `543b2ba2` |
| phml-074 | 7b5352c3 | GEOGRAPHY | G57 | 12 / 57 | Gazetteer 1989 | The 1989 Azamgarh district gazetteer places Nizamabad on the banks of the river Tons, on the Azamgarh-Nizam... | published, `7c7efffd` |
| phml-075 | df36b5cf | SOCIETY | G58 | 15 / 73 | Gazetteer 1989 | The 1989 Azamgarh district gazetteer counts 7,642 potters and related clay formers in the district in 1961. | published, `91cbf1e9` |
| phml-076 | 50ac55f9 | SOCIETY | G40 | 12 / 57 | Fisher 1883 | The 1883 statistical account of Azamgarh gives Nizamabad's population in 1881 as 5,196, of whom 3,254 were ... | published, `82f648b7` |
| phml-077 | efd7ca84 | ECONOMICS | G47, G51 | 14 / 70 | Birdwood 1884 | Birdwood's Industrial Arts of India lists the black and silvery pottery of Azimghar in the North-Western Pr... | published, `c9d9765d` |
| phml-078 | 8d7748ba | PROCESS | G47 | 9 / 43 | Birdwood 1884 | Birdwood's Industrial Arts of India says the fine black colour of the Azimghar pottery was obtained by baki... | published, `4a922ee0` |
| phml-079 | 3bd191fb | PROCESS | G47 | 7 / 31 | Birdwood 1884 | Birdwood's Industrial Arts of India says the silvery ornament of Azimghar pottery was made by etching the p... | **refused**, DUPLICATE of `b7524b0d` and `a088336f` (inlay after baking) |
| phml-080 | 0ae0e15e | HISTORY | G48 | 13 / 65 | Birdwood 1884 | Birdwood calls a water-jug in the India Museum, with a pair of horn-like handles, the only tolerable exampl... | **refused**, NOVELTY (Birdwood's verdict held in `478d617b`) |
| phml-081 | ae67ac83 | POLICY | G55 | 14 / 72 | PIB 2025 | A Press Information Bureau release names Nizamabad Black Pottery among Uttar Pradesh's GI-registered ODOP p... | published, `86d60939` |
| phml-082 | 66ffb918 | SOCIETY | G58 | 15 / 73 | PIB 2025 | A Press Information Bureau release estimates that the Gorakhpur and Azamgarh pottery clusters, Nizamabad Bl... | published, `3ddb790e` |
| phml-083 | a71456bb | HISTORY | G48 | 13 / 65 | V&A 436-1852 (supplied) | A V&A record describes a glazed black earthenware huqqa base with silver painted decoration, made about 185... | published, `c3cfaafb` |
| phml-084 | 7b9dbc30 | HISTORY | G46 | 13 / 63 | News18 Hindi 2026 | An artisan told News18 that the tradition of making black pottery has come down from the ancestors and that... | published, `64db6067` (kept as sources differ with `892cee60`, over 600 years, and `776d34f0`) |
| phml-085 | b399c82a | DESIGN | G46 | 2 / 2 | News18 Hindi 2026 | An artisan told News18 that Nizamabad's potter families at first made mainly small vessels: pots for keepin... | published, `31ca07dc` |
| phml-086 | 274ede0f | ECONOMICS | G56 | 3 / 10 | News18 Hindi 2026 | An artisan told News18 that the art was once near extinction for want of clay and resources, and that with ... | **refused**, QUOTES ("18" of News18 in no quote); re-sent once as `086b` |
| phml-087 | 9ace0ead | SOCIETY | G58 | 15 / 74 | News18 Hindi 2026 | News18 reports that women join Nizamabad's black pottery industry through self-help groups and start their ... | **refused**, QUOTES ("18" of News18 in no quote); re-sent once as `087b` |
| phml-088 | 3661cfbb | ECONOMICS | G51 | 15 / 77 | News18 Hindi 2026 | News18 reports that Nizamabad's artisans who once laboured 12 hours for daily wages of 100 to 200 rupees no... | **refused**, QUOTES ("18" of News18 in no quote); re-sent once as `088b` |
| phml-089 | 16811af9 | POLICY | G50 | 14 / 72 | News18 Hindi 2026 | News18 reports that since black pottery joined ODOP, government help gives artisans and women's groups free... | **refused**, QUOTES ("18" of News18 in no quote); re-sent once as `089b` |
| phml-090 | ca9f1d06 | ECONOMICS | G51 | 14 / 70 | News18 Hindi 2026 | News18 reports that traders from Mumbai, Kolkata and Gujarat come straight to Nizamabad and carry its black... | **refused**, QUOTES ("18" of News18 in no quote); re-sent once as `090b` |
| phml-086b | 74c99f59 | ECONOMICS | G56 | 3 / 10 | News18 Hindi 2026 | An artisan told News18 that the art was once near extinction for want of clay and resources, and that with ... | published, `82caf32a` (re-send of `086`) |
| phml-087b | cb9b250b | SOCIETY | G58 | 15 / 74 | News18 Hindi 2026 | A Hindi news report says that women join Nizamabad's black pottery industry through self-help groups and st... | published, `31f8dfd6` (re-send of `087`) |
| phml-088b | 139e5878 | ECONOMICS | G51 | 15 / 77 | News18 Hindi 2026 | A Hindi news report says that Nizamabad's artisans who once laboured 12 hours for daily wages of 100 to 200... | published, `f16ecbde` (re-send of `088`) |
| phml-089b | 1d924349 | POLICY | G50 | 14 / 72 | News18 Hindi 2026 | A Hindi news report says that since black pottery joined ODOP, government help gives artisans and women's g... | published, `37e87e21` (re-send of `089`) |
| phml-090b | 9acb9c12 | ECONOMICS | G51 | 14 / 70 | News18 Hindi 2026 | A Hindi news report says that traders from Mumbai, Kolkata and Gujarat come straight to Nizamabad and carry... | published, `2dcf3525` (re-send of `090`) |


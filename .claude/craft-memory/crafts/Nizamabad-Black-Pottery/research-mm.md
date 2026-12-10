# Nizamabad Black Pottery: research lane MM (making and the makers)

Lane MM, 2026-12-09, from about 14:55 to 16:00 UTC. It owns gaps G23 to G38 and the Centre's facts C01 to C50 (`research-gaps.md` sections 3 and 6). Keys are `nbp-mm-NNN`; the method is `research-brief.md`.

## Result

- **Sent: 80 proposals.**
  - 70 come from the Centre's record: the 13 transcripts and the written process, at no source-read cost.
  - 4 come from one published paper (Tiwari 2025), sent again with a fix as `071b` to `074b`.
  - 2 are late: mm-075, a new fact, and mm-076, mm-007 sharpened.
- **Outcomes,** read once after each wave drained (15:36 and 15:37 UTC):
  - **61 published**, all PROVISIONAL and approved at once:
    - 56 of the first 74;
    - 071b, 072b and 073b;
    - 075 and 076.
  - **19 refused:**
    - 15 by NOVELTY: 14 of the first wave and 074b;
    - 4 by QUOTES: the statement said "2025" and no quote did. Fixed with the journal's running head, which carries the year, and re-sent; 3 of the 4 then published.
  - **None held** for a reviewer.
  - **Distinct facts:** 61 published, 14 refused. mm-007 is covered by mm-076.
  - The page went from 252 facts to 308 after the first wave, and gained 5 more after the second.
- **C-facts.** 48 of C01 to C50 were sent (C30 merged into mm-001, C37 into mm-051).
  - **Published (42, counting C06 by mm-076):** every C except those below; C16 and C36 in part (mm-022; mm-050 and mm-052).
  - **Refused by NOVELTY (6 net):**
    - C06, whose re-send sharpened to the stone wheel published as mm-076 (`e79b1e0a`);
    - C13, C19, C29, C31, C50;
    - C37 with the rest of mm-051.
  - **Not sent (2):**
    - C21 is already held (`6210c2c8`);
    - C44 cannot be quoted: its "pure, from the market" line is 20 characters (a36581fb 3:47) and the gate needs 25.
  - **C27:** its Mudra and SIDBI loan was not sent, because sb-066's loan scheme was refused as "too general". Its craft part, a loan to stock raw material, published as mm-041.
- **Spent:** 10 `read_source` calls.
  - 3 on Tiwari 2025, the last with its quote checks;
  - 2 on the Ceramics Technical article: the live page answered 403, so its Wayback copy;
  - 1 on the ODOP portal;
  - 3 on unreadable sources: the DC Handicrafts page twice, the ODOP gifting catalogue once.
  - 8 searches, 2 of which timed out.

## How the facts were made

- **Checked before sending.** `.../scratchpad/nbp/mm/build.mjs`, copied from the storyboard lane's validator, checks every quote against the local texts: 72 transcript and written-process facts, 0 problems.
  - It adds one check: no quote may start or end against an em dash, hyphen or ellipsis.
  - Two quotes failed that check and were cut back before sending; no quote was refused by QUOTES for its text.
- **Credit.** A maker's words go to "a Nizamabad black potter at the Centre's 2026 workshop" and the document's to "the Centre's written process for its 2026 workshop".
- **Left out.** No quote names a person, a family member, a debt, a bribe, an award or an illness.
  - From the bribe passage (8eabe17c 13:27 to 17:28) only its GI-stall, GST, sales and competition sentences were quoted.
  - From the AI lines (0382d5db 0:01 to 2:45) only "For the rest, we maintain the old patterned system." was used (C46), and it says nothing of AI.
- **Files.** In `.../scratchpad/nbp/mm/`:
  - `facts.mjs`: each fact with its C number, chapter and home figure;
  - `batch-*.json`: the payloads as sent;
  - `ids1.tsv` to `ids6.tsv`: the proposal ids;
  - `outcomes.tsv`: the outcomes.

## What the NOVELTY refusals teach (for the settle pass and later lanes)

The gate refuses a maker's line when held facts already cover its topic, even when it adds a value or a name. Refused:
- the hawaz tank (mm-069);
- the blood from the thumb (mm-067);
- the ghont "a smooth stone" (mm-066, held in `bcd07913`);
- the sun-dry, re-wet and cloth-rub step (mm-051, against `a7fab460`);
- price "by design, shape, designs and packing" (mm-063, against `9e5543fa`);
- "designs are old and named, no story" (mm-017, "too general").

What passed were facts with a new number, place, name, institution, cost or remedy:
- the 13 km;
- 8 to 10 bags;
- 5 or 10 trolleys in March and April;
- the trainees' toolkit;
- the 200 rupees and the 25,000 rupees;
- the GST and courier requests;
- the 1-inch grid;
- colour change when overheated.

Do not re-send the NOVELTY refusals reworded. mm-007 was re-sent once, sharpened to its one new detail, the stone wheel (mm-076).

## Every proposal

"WP" means the written process. Ch. / home is the storyboard's chapter and home figure.

| Key | Proposal | Field | C / gap | Ch. / home | Fact | Outcome |
|---|---|---|---|---|---|---|
| mm-001 | efc345c9 | PROCESS | C01, C30 | 4 / 18 | the kavish paste is made into round cakes like chipri or upla, dried in the sun and kept in stock, where … | published, `d847c936` |
| mm-002 | 91fed47d | GEOGRAPHY | C02 | 12 / 57 | WP: places Nizamabad village in Azamgarh district, 13 km from the main district centre. | published, `5525188e` |
| mm-003 | 5d5c7df0 | PROCESS | C03 | 3 / 11 | WP: says 8 to 10 bags of dried clay are crushed fine and soaked in a water pit, then passed through a clo… | published, `8b606323` |
| mm-004 | b523be85 | CLIMATE | C04 | 12 / 59 | pond clay is to be had in summer, in March and April, when the ponds have dried, and 10 or 5 trolleys of … | published, `3bc59afb` |
| mm-005 | 57af2f3b | CLIMATE | C48 | 12 / 59 | the ponds fill with water in the rainy season, when clay is hard to get, so the potters collect their cla… | published, `c42df340` |
| mm-006 | 6dd52d65 | ECONOMICS | C05 | 14 / 71 | paddy straw for packing is had only at the paddy harvest and stored before the rains rot it, and when pua… | published, `215a7761` |
| mm-007 | f321bc69 | PROCESS | C06 | 5 / 21 | the stone wheel the potters once used has given way to an electric wheel, while the rest of their tools r… | **refused**, NOVELTY (electric wheels held); re-sent sharpened to the stone wheel as mm-076 |
| mm-008 | c3e27d78 | POLICY | C07 | 14 / 72 | learners in the government's training, run through the DIC, get money and a toolkit at the end: a chaak, … | published, `649fc8e2` |
| mm-009 | 2443508d | POLICY | C07 | 14 / 72 | the potters have received 10-day, 20-day and one-month trainings from DCH, with certificates and toolkits… | published, `565be3a7` |
| mm-010 | c2fd3536 | POLICY | C08 | 14 / 72 | the trainings should last six months to a year, so that everyone can be taught step by step, asking what … | published, `a335bb11` |
| mm-011 | 82ceb8b4 | ECONOMICS | C09 | 14 / 70 | sales are mostly offline and wholesale, besides the potters' own shop, with an occasional online advertis… | published, `f18790ae` |
| mm-012 | 16baf49e | ECONOMICS | C09 | 14 / 70 | the potters sell at exhibitions, entered through the DCH portal or sometimes through an organisation such… | published, `74da4cf2` |
| mm-013 | 05cea38f | ECONOMICS | new | 14 / 70 | the potters occasionally post a new item, sometimes on Facebook, have put their number on Google, and giv… | **refused**, NOVELTY (online and exhibition sales held) |
| mm-014 | c10476d0 | ECONOMICS | C10 | 10 / 51 | the highest cost in the work is the raw material, clay and upla, and that large orders using the metal co… | published, `fe76dcd3` |
| mm-015 | e60a5f25 | PROCESS | C11 | 8 / 39 | if some chemical were found to make pots black in an electric bhatti, the potters could use it for the sm… | published, `b4bfc677` |
| mm-016 | fdeb18e7 | MATERIALS | C12 | 12 / 62 | goat droppings for the firing are not easily had, found sometimes and sometimes not, so a stock of them m… | published, `b709ee72` |
| mm-017 | bb1719d8 | DESIGN | C13 | 7 / 30 | all the designs are from old times and have names, but no story has been composed for them. | **refused**, NOVELTY ("too general") |
| mm-018 | 3f0be276 | DESIGN | C14 | 2 / 5 | A Nizamabad black potter at the Centre's 2026 workshop, asked what new things the potters had tried, said… | published, `40016f22` |
| mm-019 | 0dfc1420 | DESIGN | C46 | 2 / 5 | the potters have two kinds of customer, those who want traditional items and those who want modern ones, … | published, `ad6ec8e9` |
| mm-020 | 84968470 | SOCIETY | C15 | 15 / 77 | when work stops, it stops for everyone, and workers help with farming or other work, with no company or g… | published, `e0662d46` |
| mm-021 | d6db727c | ECONOMICS | C16 | 14 / 70 | handicraft items are not sold every day, and the potters' sales come when Diwali, festivals or an exhibit… | **refused**, NOVELTY (read as covered by the sales-channel facts) |
| mm-022 | e6a2a72a | POLICY | C16 | 14 / 72 | handicraft items should be free of GST, since an online listing takes the GST number and brings monthly G… | published, `57ae0bc3` |
| mm-023 | 8d1ab01d | ECONOMICS | C17 | 14 / 70 | some sales happen online, through Amazon, Mi Mart and now Reliance, which brings the potters a packaging … | published, `9eb7c80c` |
| mm-024 | 5d8c4ca8 | ECONOMICS | C17 | 14 / 71 | goods sent out must be packed heavily, packaging of that standard is hard to find or too costly, and good… | published, `e814bc77` |
| mm-025 | 0c33bff0 | ECONOMICS | C17 | 14 / 71 | couriers should take responsibility for clay products as breakable items, marked as such, and handle them… | published, `07630b6d` |
| mm-026 | a6f11b48 | ECONOMICS | C18 | 14 / 70 | selling in Karnataka, West Bengal and Tamil Nadu brings a language problem, managed in stating prices but… | published, `fa6e6f99` |
| mm-027 | 533f2ee1 | ECONOMICS | new | 14 / 70 | a listed product's details should be given in every language, such as Bengali, English and Hindi, so that… | published, `f2b520c8` |
| mm-028 | 292b3500 | ECONOMICS | new | 14 / 70 | buyers at the stall like a piece but ask what it is for, such as whether a tumbler is for drinking water … | published, `b71d3a7a` |
| mm-029 | a4ef7316 | PROCESS | C19 | 7 / 30 | the steps needing the most attention are giving the exact shape the order asks for, then the finishing, a… | **refused**, NOVELTY (a ranking of steps already held) |
| mm-030 | 4bbd18d3 | DESIGN | new | 7 / 30 | nakashi is central and takes time to learn, and the engraving must be exact so that the filling goes in p… | published, `d60f8f18` |
| mm-031 | 8fd98e99 | DESIGN | new | 7 / 74 | since each hand's nakashi differs, a single person must carve an order, a large order puts the pressure o… | published, `1d06e725` |
| mm-032 | 4f57bbda | PROCESS | C20 | 5 / 24 | the potters judge the clay a piece needs by taking it in the hand, while in many places potters first wei… | published, `ba2e17d3` |
| mm-033 | 7f0ce71b | HEALTH | C22 | 11 / 54 | rubber gloves tear after two or three uses in the filling, so the potters want a finger grip that keeps t… | published, `99b2cb89` |
| mm-034 | d37c684f | HEALTH | new | 11 / 54 | in shaping, clay gets all over the potters' hands, and after working a long time the skin becomes differe… | **refused**, NOVELTY (skin and fingerprint facts held) |
| mm-035 | e0c04c94 | POLICY | C23 | 14 / 67 | the GI's benefit is recognition in many places, people knowing the black pottery as from here, and someti… | published, `44cbb290` |
| mm-036 | 44a77d36 | POLICY | C24 | 14 / 72 | the potters take their concerns to the District Industries Centre in each district, where some get throug… | published, `3dcf620b` |
| mm-037 | ce3fa4bc | POLICY | C25 | 14 / 70 | the DIC and DC Handicrafts, which organise the exhibitions, should make a system by which every potter le… | published, `09bb49c5` |
| mm-038 | 5d1167c1 | SOCIETY | C26 | 15 / 75 | there is no fixed period for learning: it depends on the learner's talent, giving shape comes first, and … | published, `1c52f02b` |
| mm-039 | 61c8817a | SOCIETY | new | 15 / 75 | a new learner first does the basic work of bringing, soaking and filtering clay and checking when it is f… | published, `530576ef` |
| mm-040 | 2618ace1 | SOCIETY | new | 15 / 75 | one learns only by making and practising, and new designs come through continuous practice. | **refused**, NOVELTY (learning by practice held) |
| mm-041 | 1728e8ad | ECONOMICS | C27 | 14 / 72 | the potters need a loan when they expand the business, because they then keep extra raw material. | published, `0076ed0d` |
| mm-042 | 3dc841dd | ECONOMICS | C28 | 14 / 69 | buyers who call ask a piece's width, length, weight and handle width, which are hard for the potters to m… | published, `036bfa23` |
| mm-043 | 0df86f65 | ECONOMICS | C28 | 14 / 69 | some have tried a 1-inch grid on two papers, so that a photograph of a piece placed on it shows how many … | published, `63ab22a7` |
| mm-044 | cf6b1e69 | PROCESS | C29 | 3 / 11 | clay soaked in water is churned to a liquid and strained through a net-like mesh the next day, and the pu… | **refused**, NOVELTY (soaking and straining held, mm-003 among them) |
| mm-045 | c70d7031 | PHYSICS | C31 | 8 / 36 | firing is the most important step, the one that gives a pot its strength, though it sometimes brings crac… | **refused**, NOVELTY (firing and durability held) |
| mm-046 | 1d766405 | PROCESS | C32 | 8 / 39 | the furnace falls short when goods must be fired in larger quantities or more often, and the potters want… | published, `fb062f1c` |
| mm-047 | 385274f6 | ECONOMICS | C33 | 14 / 70 | to take the craft forward on a large scale, the first need is an arrangement for clay and the second a lo… | published, `7c06ed74` |
| mm-048 | f5bb7801 | ECONOMICS | C34 | 14 / 72 | much of the work runs on electricity, so it is interrupted when there is none, and high electricity bills… | published, `79a70a01` |
| mm-049 | 46965769 | POLICY | C35 | 3 / 10 | the government should make clay available to every kumhar on time, a set amount at a set time, since when… | published, `22dc1fcf` |
| mm-050 | 833f80bf | PROCESS | C36 | 3 / 11 | WP: says the filtered clay is sun-dried until workable and rolled into round balls called pinda for the w… | published, `8be0be35` |
| mm-051 | fc83a1ee | PROCESS | C36, C37 | 6 / 28 | WP: says the pots are sun-dried completely, re-moistened with water and rubbed with a cotton cloth to enh… | **refused**, NOVELTY (cloth rubbing held in a7fab460) |
| mm-052 | 45c55bb2 | PROCESS | C36 | 4 / 18 | WP: names the tools of the kabiz's preparation: the ingredients are pounded in a mortar, the okhli, with … | published, `8d0eac52` |
| mm-053 | 141e3ae3 | PROCESS | C38 | 5 / 24 | a small hole left in a pot's surface is filled with clay and rubbed with a cloth until it is cleared. | published, `638e8422` |
| mm-054 | 7935083c | HEALTH | C39 | 11 / 54 | the potters keep desi ghee and apply it to cuts, wounds and swellings, such as an injury from using a spa… | published, `2f64a7cf` |
| mm-055 | 00b84668 | MATERIALS | C40 | 2 / 3 | the raw materials are clay first, paddy straw called kora for packing, upla for firing, and the metals le… | published, `2ee99268` |
| mm-056 | 41c9a129 | POLICY | C41 | 14 / 72 | it is heard that in a 10-day training a learner gets 200 rupees with food, drinks and snacks, and an inst… | published, `98ff5aa5` |
| mm-057 | 6e8c8e2a | HEALTH | C42 | 11 / 55 | the potters sit on a low seat or stool; a chair still means bending down but gives the feet and hands sup… | published, `4fad456a` |
| mm-058 | 1d23b03c | SOCIETY | C43 | 11 / 55 | theirs is home-based work done for themselves, not under anyone, often until late at night, with a walk o… | published, `4b118386` |
| mm-059 | 1a1c7bc9 | PROCESS | C45 | 9 / 45 | a coating done wrong lowers the quality of the firing, and such faults bring trouble in selling and cance… | published, `166cb45b` |
| mm-060 | 321dc27e | PROCESS | C47 | 4 / 13 | the kavish soil is dug out with a farukha or a kudal, packed in sacks and carried away. | published, `3700fdad` |
| mm-061 | 598b2b6c | POLICY | C49 | 14 / 68 | a rule should stop anyone copying another's craft, so that the government benefit for a craft goes only t… | published, `97e9b95b` |
| mm-062 | 0fd29633 | POLICY | new | 14 / 68 | though they are authorised users of the GI, the potters have not had their products patented, because the… | published, `4041254d` |
| mm-063 | a74b0365 | ECONOMICS | C50 | 14 / 69 | a piece's price is set by its design, its shape, the designs made on it and the packaging, and kept affor… | **refused**, NOVELTY (read as covered by 9e5543fa, prices follow finishing) |
| mm-064 | 4691339b | PROCESS | sb-073 re-send | 5 / 23 | WP: puts the shaped pot in a room for 25 minutes, to allow initial moisture loss, before kharad, the turn… | published, `e3a4862f` |
| mm-065 | a45849a4 | DESIGN | new | 7 / 31 | WP: says the nakkashi's intricate designs and patterns are hand-carved into the smooth surface as shallow… | published, `119deb89` |
| mm-066 | a4f0d11c | PROCESS | new | 6 / 25 | the ghont, among the tools for scraping a pot, is a smooth stone used to smooth the surface of the vessel… | **refused**, NOVELTY (ghont held in bcd07913) |
| mm-067 | 774df12f | HEALTH | new | 11 / 54 | packing the paste beyond the limit damages the skin of the thumb and can draw blood, but the potters stop… | **refused**, NOVELTY (thumb damage held in 42c8b33f) |
| mm-068 | f4e38ace | ECONOMICS | new | 14 / 70 | no other product competes with theirs in the market, since every craft is busy with its own orders and th… | published, `46dcb62c` |
| mm-069 | 0b2484d5 | PROCESS | new | 3 / 11 | the stored pond clay is spread out to dry completely, beaten to an even powder and soaked in water in a h… | **refused**, NOVELTY (drying, beating, soaking held) |
| mm-070 | 8aa7e1d8 | PHYSICS | new | 8 / 36 | when the temperature in the bhatti becomes too high, a pot's colour sometimes changes as well as its shap… | published, `570a3287` |
| mm-071 | 6fadb9e3 | SOCIETY | G29 | 15 / 74 | Tiwari 2025: women make the motifs and prepare and apply the slip | **refused**, QUOTES ("2025" in no quote); re-sent as 071b |
| mm-072 | f5d9fe1b | POLICY | G30 | 14 / 72 | Tiwari 2025: the government distributed electric chaks; many did not last | **refused**, QUOTES ("2025" in no quote); re-sent as 072b |
| mm-073 | ae40ebf3 | ECONOMICS | G35 | 14 / 69 | Tiwari 2025, a potter: intricacy, not size, decides the price | **refused**, QUOTES ("2025" in no quote); re-sent as 073b |
| mm-074 | 5d97448e | PROCESS | Fig. 31 | 7 / 31 | Tiwari 2025: motifs drawn with sharp twigs before firing; silver pressed in after | **refused**, QUOTES ("2025" in no quote); re-sent as 074b |
| mm-071b | 71043515 | SOCIETY | G29 | 15 / 74 | the same, with the journal line that carries 2025 | published, `93de6ece` |
| mm-072b | 895f5058 | POLICY | G30 | 14 / 72 | the same, with the journal line that carries 2025 | published, `2079156b` |
| mm-073b | 2812f53e | ECONOMICS | G35 | 14 / 69 | the same, with the journal line that carries 2025 | published, `241f3d00` |
| mm-074b | decc8d28 | PROCESS | Fig. 31 | 7 / 31 | the same, with the journal line that carries 2025 | **refused**, NOVELTY (the order of carving and firing read as held in `b7524b0d`, `dc5ba9bc`, `9eb6ff16`) |
| mm-075 | ee3da5a7 | SOCIETY | new | 15 / 74 | when an artisan works at home, two, four or five people are engaged behind him and their livelihood runs … | published, `45227faa` |
| mm-076 | b391f185 | PROCESS | C06 (mm-007 sharpened) | 5 / 21 | the potters' wheel, the chakka, was once a stone wheel. | published, `e79b1e0a` |

## Published source used, and what it holds for other lanes

Dinesh Kumar Tiwari, "An analysis of challenges and future prospect of Nizamabad's black pottery business", *International Journal of Arts, Humanities and Social Studies* 7(1), 2025, pp. 188 to 191. It is cited at its open PDF (`https://www.socialstudiesjournal.com/archives/2025/vol7issue1/PartC/7-1-45-102.pdf`) with DOI 10.33545/26648652.2025.v7.i1c.182, which grades it A. Every quote passed `read_source`'s check before sending.

**Use it with care.** Parts are copied from a Meghalaya black-pottery study:
- lines 127 to 156 speak of the "Doloi" and of "Khoh" baskets;
- the conclusion (line 319) says "this unique art in Meghalaya".

Quote only lines that name Nizamabad. Its training passage (lines 259 to 274: three-month trainings, clay moulds, exposure visits to Bangalore and Himachal) reads as copied too, so MM did not use it.

**Lines for other lanes** (not proposed by MM):
- **SMK:** "kept in an airtight Aanva or kiln at a temperature of around 600 °C" (p. 188, lines 62 to 64; G12, Fig. 34).
- **PHML:**
  - Nizamabad "located 25km far from the Azamgarh district", where the written process says 13 km (mm-002, published);
  - "about more than 500 registered pottery artists with their families" (p. 188, lines 47 to 50; G57 and G58, Figs. 57 and 73).

## Gaps G23 to G38: where each stands

| Gap | Status | What was done or searched |
|---|---|---|
| G23 film stills, speech | **Open (stills: the pictures lane).** No speech in the 14-step film is transcribed. | The films are in `C:/dev/IIT/nbp-drive/files/suvadeep/black pottery process/` (10 of the 14 steps, step 6 in two files; steps 1, 2, 8 and 13 are not in the local copy's `manifest.jsonl`). |
| G24 furnace films | **Open (pictures lane).** | `suvadeep/Natural Furnace/` and `Electric Furnace/` are not in the local copy: `manifest.jsonl` lists neither folder. |
| G25 problems video, Deepak films, sound clip | **Open, with a lead.** | Of the Drive's 13 recordings, five match transcripts by duration: jahir 7 (17.6 min) is 8eabe17c, jahir 8 (1.8) cdc6562b, jishan Q (5.7) 947ee44a, jishan U (3.1) e9114cd7, nandini (6.2) 71afd3fd. **meenakshi's six Section A and B recordings (11.3, 13.2, 11.2, 7.0, 5.1 and 16.0 min, two of them with Manisha Verma and Reena Prajapati) match none of the 13 transcripts' durations** except perhaps 16.0 against a36581fb's 15.5. Up to an hour of interviews may be untranscribed: the lead could ask the Field Repository to transcribe them. The problems video is 1.0 min. The 8eabe17c clip for Fig. 37 still needs the lead's word that it may be played. |
| G26 tools on the grids | **Open (the Centre).** | `list_field_photos` captions give only "Height grid (measurement) for Whetstone" and the like, never a tool's use or Hindi name. Held: sb-004's three names. mm-066 (ghont, a smooth stone) was refused as held in `bcd07913`. |
| G27 sutuwa, ghont, chholni | **Partly.** | Their uses are held only in the transcript's glosses (`26cb093f`). No published source names them. |
| G28 named motifs on pieces | **Open.** | The Ceramics Technical "Designs galore" section (read in its Wayback copy) says only what `ed45396f` holds. The DC Handicrafts page could not be fetched: no Wayback copy; the site and this machine both timed out. A search for jhoomar, bel and laung found nothing more. |
| G29 who carves today | **Covered.** | `33502360` (Outlook 2023, 30 Stades 2020); Tiwari 2025 on women (071b, published `93de6ece`); mm-031 (each hand's nakashi; one person carves an order). |
| G30 ODOP training and toolkit | **Partly.** | The makers' own account: mm-008 (toolkit), mm-009 (DCH trainings), mm-056 (stipend and fee), mm-010 (duration wanted), all published; Tiwari's electric chaks (072b, published `2079156b`). The scheme's own order is not found: the ODOP portal page (`odopup.in/districts/azamgarh`) renders by script and reads as "Loading...". |
| G31 C01 to C50 | **Done.** | 41 published, 7 refused, 2 not sendable (above). |
| G32 piece sizes, a sack's weight | **Open (the Centre).** | Nothing in the record. |
| G33 field kit | **Open (the owner to ask the Centre).** | |
| G34 the lead, zinc and mercury film | **Open.** | `Debajyoti/Black pottery/Deepak(Lead+Zinc+Mercury addition ...).mp4` (290 MB) is held; nobody has transcribed it or watched it for proportions. |
| G35 prices | **Partly.** | The makers' own words: 9e5543fa and mm-063 (refused). Tiwari, a potter: intricacy, not size, decides the price (073b, published `241f3d00`). A search for prices at government outlets found only shop listings (grade D, undated). The ODOP gifting catalogue (High Commission of India, Ottawa, December 2022; 24 MB, over the fetcher's 16 MB cap) was downloaded here: its Nizamabad entry (p. 59) has no price. |
| G36 lacquer | **Open.** | No transcript mentions lacquer. The claim stands on `d6c2bbc9` (TOI 2015, Outlook 2023). The Centre should ask. |
| G37 kabiz cake, okhli, bucket | **Facts in; stills open.** | The cake: mm-001. The okhli and musar: mm-052. The bucket and settling: held `b6b3d53a`. Stills S3 and S4 belong to the pictures lane. |
| G38 paint | **Open.** | mm-018 (design changed, material the same) and mm-019 (traditional and modern customers) are published. Neither says when paint entered the work. |

## Hand-off notes

- **For the lead:**
  - meenakshi's six recordings look untranscribed (G25);
  - G26, G32, G33, G36 and G38 need the Centre.
- **For the storyboard's homes:**
  - Fig. 21 has C06 as mm-076 (`e79b1e0a`, the stone wheel), with `504fb464`, `691fe77d` and Tiwari's electric chaks (`2079156b`).
  - Fig. 24 has C20 (mm-032, clay judged by hand) and C38 (mm-053, the small hole filled), both published.
  - Fig. 30 lost C13 (refused). Fig. 76's "designs with no story" card needs another line.
  - Fig. 31's "film's order" has no new source: Tiwari's twigs-before-firing (074b) was refused as held.
  - Fig. 74 gains mm-075 (`45227faa`: two, four or five people depend on one artisan) and Tiwari's women (`93de6ece`).
- **Lesson for the lead** (`lessons.md`): a statement that dates its source ("a 2025 review") must carry that year in a quote. A running head or citation line works ("International Journal of Arts, Humanities and Social Studies 2025; 7(1): 188-191").

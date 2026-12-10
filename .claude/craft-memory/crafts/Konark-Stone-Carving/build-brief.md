# Konark Stone Carving: the build brief

Five lanes build the page's chapters in parallel: the storyboard's 85 bespoke figures, 15 to 18 a lane. Each lane owns whole chapters, so no two lanes touch one file. The lanes start when the research is at target: every chapter in the storyboard's table "Published against target" has reached its target, or its shortfall is a named gap in `research-gaps.md` (lesson 48).

This brief names only what is new to this craft. The rules are in the skill and the template; read them there (lesson 60).

## Read first

1. The skill `kalavigyan-craft-monograph`: "The builder's rules" and "The builder's check loop". They bind every lane from its first draft. Load `kalavigyan-design`, `kalavigyan-interactives` and `frontend-practices` too.
2. `.claude/craft-memory/ground-rules.md` and `lessons.md`.
3. `frontend/public/monographs/konark-stone-carving/chapters/README.md`: the page's contract, with `.fig-dn` and its worked example.
4. Your chapters' sections of `storyboard.md`, its "Where each central fact is told", "New ideas no earlier page had", and the research logs (`research-a.md` to `research-d.md`, `research-gaps.md` sections 6 to 9) for the fact ids each figure draws.
5. `frontend/public/monographs/konark-stone-carving/pictures.md`: every picture held, slot by slot, and the slots left empty.
6. Bamboo Root Carving's matching chapter (`frontend/public/monographs/bamboo-root-carving/chapters/`), the best page live, and Kutch Ajrakh's. Your chapter must beat both.

## Where you work

- **Worktree** `C:/dev/IIT/kvb-ksc-<lane>`, on branch `craft-lane/ksc-<lane>` made from `deploy/craft/Konark-Stone-Carving`.
- **Alone.** No subagents and no forks.
- **You own** your chapters' files (`chapters/NN-key.html`), their figure scripts (`figures/fig-*.js`), the pictures you add to `img/` with their entries in `img/credits.json`, and your notes. You commit the stitched `index.html` the check loop needs. You never commit `frame.html` or `citations.json`, and never another lane's files.
- **No comments** in HTML, CSS or JS.
- **Commit and push.** Commit as the lead's git identity with no trailers. Push with `bash /c/dev/IIT/science-behind-craft/.lead/tools/push.sh deploy craft-lane/ksc-<lane>`. Open no pull request.
- **Notes.** Write `build-<lane>.md` beside this file: each figure (id, form, facts drawn), the sentences cited, where your chapters fall short of Ajrakh's and Bamboo's, facts still waiting by proposal key, "For other lanes" (lesson 56), "For the lead", the quick render's run id and what it cleared, and the tokens and minutes used.

## The stitch and the check loop

The page's full stitch command, with the kin crafts the page cites:

```
node .claude/craft-memory/crafts/Konark-Stone-Carving/stitch.mjs --fetch --strict --with Mysuru-Stone-Carving --with Mahabalipuram-Stone-Sculpture --with Varanasi-Soft-Stone-Jali-Work --with Agra-Marble-Inlay --with Meghalaya-Stone-Carving
```

- The kin: the four other traditions of the Centre's 4th workshop (Mysuru's Krishna Shila, Mahabalipuram's granite, Varanasi's soft-stone jali, Agra's marble inlay; `research-d.md`, "Kin facts to link"), and Meghalaya, the stone page the storyboard's Fig. 84 names. Agra's page also holds the dust contrasts for Figs. 67 and 68. A lane that cites another craft's fact adds that craft's `--with` and says so under "For the lead".
- On a lane branch, before the lead merges the lanes, `--strict` refuses because other lanes' chapters have no file yet. Run the same command without `--strict`, and check that the markers it reports still waiting are only other lanes' chapters. The lead stitches with `--strict` after merging.
- Then the skill's check loop, with this page's quick render:
  ```
  gh workflow run "Craft page" --ref craft-lane/ksc-<lane> -f slug=Konark-Stone-Carving -f quick=true
  ```

## The lanes

| Lane | Chapters (files) | Bespoke figures | Target sentences | What weighs on it |
|---|---|---|---|---|
| **strike** | masthead (`masthead-lede.html`, `masthead-picture.html`), `01-answer`, `03-stones`, `04-inside`, `09-tools` | 18: Figs. 1, 7 to 17, 40 to 45 | 134 (masthead 6, 6, 58, 30, 34) | the signature lab (Fig. 1); the stone science, with four conditional figures (13, 14, 16, 43); the two kits at true scale from 27 grid photographs |
| **bench** | `05-block`, `07-measure`, `08-making` | 17: Figs. 18 to 21, 27 to 39 | 113 (25, 22, 66) | the traced murti, pushed first; Fig. 32's seven states with the film's stills; five labs (19, 29, 31, 34, 39) |
| **land** | `06-quarry`, `10-weathering`, `11-land`, `data-credits.html` | 17: Figs. 22 to 26, 46 to 57 | 134 (36, 36, 62) | the six maps on one base (Fig. 52, with 23 and 57 on it) and the datasets D1 to D6; the quarry pit on the district's normals (Fig. 22); three conditional weathering figures (47 to 49) |
| **record** | `02-work`, `12-history`, `13-market`, `15-people` | 18: Figs. 2 to 6, 58 to 66, 72 to 75 | 178 (28, 50, 50, 50) | the most prose, though chapters 2, 12 and 13 are at or over target; the traced wheel; the law lab (Fig. 63); the carvers' voices in Odia and Hindi |
| **tail** | `14-dust`, `16-what-if`, `17-kin`, `18-reading`, `19-differ` (a part inside Sources, class `kv-part`, as Bamboo's `17-differ`) | 15: Figs. 67 to 71, 76 to 84, 94; and the site's tools, Figs. 85 to 93, 95, 96 | 209 (34, 15, 35, 80 with 30 translated, 45) | the first page in Odia (Bamboo's `fig-lang.js` loads a script's font on demand); the quiz and the what-if read the other lanes' figures, so build 14, 17 and 19 first, then 16 and 18 once the other lanes' first pushes are up |

The masthead's two part files and `data-credits.html` belong to the lead (the README); for this build the lead hands the masthead to strike, as Bamboo's opening lane had it, and the data credits to land, whose figures draw every dataset.

## The figure ids

Fixed now, so that a lane can link a figure in another lane's chapter before it exists (lesson 36). A chapter's section id is its file key without the number (`stones`, `block`, `what-if`).

| Ch. | Figures |
|---|---|
| 1 | 1 `fig-one-blow` |
| 2 | 2 `fig-gi-kinds`, 3 `fig-replicas`, 4 `fig-dance-poses`, 5 `fig-scale-stair`, 6 `fig-wheel` |
| 3 | 7 `fig-stone-names`, 8 `fig-serpentine-sheets`, 9 `fig-khondalite`, 10 `fig-temple-stones`, 11 `fig-lost-stones`, 12 `fig-stone-uses` |
| 4 | 13 `fig-micrographs`, 14 `fig-edge`, 15 `fig-water-vein`, 16 `fig-wet-test`, 17 `fig-grain` |
| 5 | 18 `fig-four-tests`, 19 `fig-slice-block`, 20 `fig-flaw-price`, 21 `fig-which-mountain` |
| 6 | 22 `fig-quarry-year`, 23 `fig-stone-road`, 24 `fig-moving-block`, 25 `fig-quarry-rules`, 26 `fig-carver-stock` |
| 7 | 27 `fig-truing-base`, 28 `fig-centre-line`, 29 `fig-proportion`, 30 `fig-pencil-line`, 31 `fig-pointing` |
| 8 | 32 `fig-murti-stages`, 33 `fig-two-orders`, 34 `fig-kilo-balance`, 35 `fig-time-map`, 36 `fig-machine-hand`, 37 `fig-finish`, 38 `fig-repairs`, 39 `fig-blow-too-many` |
| 9 | 40 `fig-two-kits`, 41 `fig-tagi-gunati`, 42 `fig-mallet-hammer`, 43 `fig-blacksmith`, 44 `fig-ghasa`, 45 `fig-diamond-brass` |
| 10 | 46 `fig-khondalite-decay`, 47 `fig-sea-salt`, 48 `fig-sand-hall`, 49 `fig-iron-stone`, 50 `fig-lime-tamarind`, 51 `fig-replica-original` |
| 11 | 52 `fig-stone-map`, 53 `fig-two-belts`, 54 `fig-forest-quarry`, 55 `fig-pathuria-sahi`, 56 `fig-konark-sea`, 57 `fig-parikrama-flow` |
| 12 | 58 `fig-record`, 59 `fig-built-carved`, 60 `fig-masters`, 61 `fig-training` |
| 13 | 62 `fig-gi-69`, 63 `fig-block-not-god`, 64 `fig-murti-price`, 65 `fig-how-sold`, 66 `fig-who-buys` |
| 14 | 67 `fig-seven-hundred-grams`, 68 `fig-unseen-dust`, 69 `fig-two-clouds`, 70 `fig-mask-hour`, 71 `fig-where-it-hurts` |
| 15 | 72 `fig-in-their-words`, 73 `fig-forty-five-families`, 74 `fig-how-many`, 75 `fig-young-leave` |
| 16 | 76 `fig-what-if`; 77 to 83 `fig-what-if-vein`, `-damp`, `-hand`, `-patch`, `-machine`, `-mask`, `-july`; the card `#not-measured` |
| 17 | 84 `fig-five-stones`, 85 `fig-concept-atlas` |
| 18 | the reading tools, with Bamboo's ids (`fig-lang`, `fig-words`, `fig-story`, `fig-quiz`) and the rest as Bamboo's `16-reading` builds them |
| 19 | 94 `fig-differ` |

## The traced figures

Each is traced once, kept in one figure, and copied as paths into every other figure that draws it (lesson 23). Copy the `d` attributes from the owning lane's pushed chapter (`git show deploy/craft-lane/ksc-<lane>:frontend/public/monographs/konark-stone-carving/chapters/<file>`). Never `<use>` (lesson 13), never clip art.

- **The murti: bench lane, Fig. 32 (`fig-murti-stages`, `08-making.html`).**
  - Traced from `img/workshop-buddha-head-on-stepped-base-960.jpg` (slot P3). No 1-foot Krishna is in the Drive, so the page's one murti is this Buddha head on its stepped base. Where a fact names a 1-foot Krishna (`1d5f8637`, the 97c531be process), the drawing is "a murti", never that Krishna.
  - Keep its paths in one `<g class="ksc-murti">` in a stated `viewBox`, and push Fig. 32 with the tracing as the lane's first commit, within its first hour.
  - Copied by bench into Figs. 27 to 31 and 33 to 39; by record into Figs. 63 and 64; by tail into Figs. 76 to 83, and into Fig. 67 if it draws the murti.
  - Fig. 4's dance poses need a body, which a head cannot give: record traces its three dancers from `img/konark-dance-sculptures-wall-960.jpg` (P9a), the wall figures the storyboard pairs them with.
- **The wheel: record lane, Fig. 6 (`fig-wheel`, `02-work.html`).** Traced from `img/konark-wheel-frontal-960.jpg` (P10), kept in `<g class="ksc-wheel">`, copied into Fig. 3 and Fig. 58, both record's own.
- **Bodies.** Fig. 71 (tail) traces its seated carver from `img/workshop-film-jambeswar-behera-seated-at-work-960.jpg` (P57). Fig. 24 (land) has no still of a block being moved (P5 is empty), so its body stays in type: no body drawn from nothing.

## The material tokens

In `kv-page-tokens` in `frame.html`. Each colour is the median of the pixels in one region of a named photograph's `-500.jpg` file (left, top, width × height in its pixels), read with `sharp`. A photograph is the colour's sample only: no record names which stone a Centre picture shows, so no caption calls a pictured stone khadi, kochila, sahana or muguni without a fact that says so (`pictures.md`).

| Token | Value | Sampled from | Region | The fact that names its colour |
|---|---|---|---|---|
| `--dye-ksc-khadi` | `#C2C4AF` | `workshop-film-white-seated-figure` (a pale stone seated figure) | 285, 250, 80 × 40: the lap | `a3d4627c`: "ultra soft white" khadipathara |
| `--dye-ksc-kochila` | `#626348` | `chlorite-schist-specimen-geodil` (chlorite schist, not from Odisha) | 180, 110, 200 × 150 | `a3d4627c`: "greenish" chlorite, kochilapathara; `cedf2a86`: a greenstone rich in chlorite |
| `--dye-ksc-sahana` | `#998679` | `workshop-film-pink-block-roughing-out` (the film's pink block) | 80, 60, 200 × 120: the top face | `a3d4627c`: "pinkish" khondalite, sahanapathara or baulapathara |
| `--dye-ksc-muguni` | `#4F4F51` | `workshop-film-black-stone-openwork-figure` (a black stone piece) | 90, 345, 280 × 40: the base's front | `a3d4627c`: "black" granite, mugunipathara |
| `--dye-ksc-khondalite` | `#9C8E86` | `museum-indian-museum-surya-shiva-konark-khondalite` (Konark khondalite, weathered, as the museum names it) | 200, 280, 120 × 100: the torso | `e89b1b6f`: Konark's temple built of khondalite |
| `--dye-ksc-line` | `#4F4F51` in light, `#C2C4AF` in dark | the muguni and khadi samples above | | the page's line token (lesson 52), under both dark-mode selectors |

- **Contrast against the panel.** Khadi reads 1.7:1 on the light panel, so a khadi block takes an outline in `--dye-ksc-line`. Kochila reads 2.8:1 and muguni 2.1:1 on the dark panel, so blocks of either take the same outline there. Sahana (3.4:1 light, 5.0:1 dark) and khondalite (3.1:1, 5.4:1) read in both.
- **Ink on stone.** Muguni ink on khadi reads 4.6:1, but on sahana only 2.4:1: a label on a sahana fill sits in a label box.
- **No token yet** for serpentine dry and wet (`6010b815`: solid grey, translucent green when worked or washed; Figs. 8 and 16), laterite (`07301244`: a crust of red and yellow ochre; Fig. 10), naali's red (`39b7f93e`) or Barbil's pink stone (`c2dbf258`). No photograph in `img/` shows a stone named as any of them. A lane that finds one samples it the same way and gives the token under "For the lead"; the frame is the lead's.

## The homes

Each central fact is told in one figure. Everywhere else it is a phrase and a link to that figure, by the id above. The full list, with the facts behind each figure, is the storyboard's "Where each central fact is told"; here with its key facts and the lane that owns the home.

| Fact | Key facts | Home | Elsewhere, only a phrase and a link |
|---|---|---|---|
| The four stones in the carvers' order | `a3d4627c` | Fig. 7, strike | Fig. 1 strikes them; masthead sentence 2 |
| Soft stones scraped, hard stones chiselled | `17301c64` | Fig. 1, strike | Fig. 14 gives the mechanism; Figs. 42, 76 |
| A carver knows the stone at the blow | `7687427a` (sb-019) | Fig. 1, strike | Fig. 18 |
| Mallet for soft stone, hammer for hard | `6de2355b` (sb-028b) | Fig. 42, strike | Fig. 1 draws the strikers, Fig. 40 names them |
| Serpentine's formula and sheets | `cec4de57` | Fig. 8, strike | Fig. 14 |
| Khondalite's minerals and name | G01's facts (`research-b.md`) | Fig. 9, strike | Figs. 13, 46 |
| Konark's three stones | `e89b1b6f` | Fig. 10, strike | masthead sentence 6 |
| The succession of lost stones | `bfb7d580` (sb-001), `058d00fe` (sb-018) | Fig. 11, strike | masthead sentence 5; Fig. 21 |
| What each stone is for | Fig. 12's facts | Fig. 12, strike | Fig. 5 draws only the pink stone's ceiling (`4975cf5c`) |
| The water vein | `8968cb01` (sb-021) | Fig. 15, strike | Figs. 19, 38, 77 |
| The wet test | `6010b815` | Fig. 16, strike | Fig. 18 |
| Grain and the four sides | `41f4d626` (sb-020) | Fig. 17, strike | Fig. 18; Fig. 1 draws its flying chunk only |
| The kits and their names | `7f0b4bb6` | Fig. 40, strike | Fig. 41 sections two of them |
| The blacksmith | `ead50a54` (sb-052) | Fig. 43, strike | Fig. 41 |
| Diamond tools | `1a5b0092` (sb-047) | Fig. 45, strike | Fig. 76 |
| Hidden flaws | `9195bc23` (sb-022) | Fig. 19, bench | Fig. 18 |
| One day becomes four; a flawed stone's price | `b9c6775f` (sb-023), `72236881` (sb-010) | Fig. 20, bench | Fig. 78 |
| Truing a block; the khutto | `1d5d65e4` (sb-033), `1d5f8637` (sb-026) | Fig. 27, bench | Fig. 32's first state names it |
| The centre line; the proportion | `1807fae6` (sb-034); `2d94135b` (sb-035) | Figs. 28 and 29, bench | none |
| Clay, fibre, stone | `96eab9cf` (sb-036) | Fig. 31, bench | none |
| The stages | Fig. 32's facts | Fig. 32, bench | Fig. 33 shows only the order dispute |
| A kilo becomes 300 grams | `662d1930` (sb-029), `9d036937` (sb-030) | Fig. 34, bench | masthead sentence 4; Fig. 67 follows it |
| Where the days go | `f8a10545` (sb-040b), `460541ff` (sb-039) | Fig. 35, bench | none |
| Machine and hand | `0451d4a5`, `b3f85597` (sb-045) | Fig. 36, bench | Fig. 81 |
| The finish | `9a761785` (sb-042b), `d5c239f7` (sb-041) | Fig. 37, bench | Fig. 32's last state names it |
| Repairs | `5e9303a8` (sb-049), `5ffca787` (sb-051) | Fig. 38, bench | Fig. 80 |
| Quarries under water; the stock | `5a043b77` (sb-005), `eb43df0e` (sb-006); `978f7fba` (sb-007) in Fig. 26 | Fig. 22, land | Figs. 26, 83 |
| A rupee becomes ten | `571bdc8d` (sb-008), `cd9246c8` (sb-009) | Fig. 23, land | masthead sentence 5; Fig. 63 |
| Moving a block | C01 to C03 (`research-a.md`) | Fig. 24, land | Fig. 71 links the crushed hands |
| Closed quarries; the parikrama projects | `c4682820` (sb-014); `78534404` (sb-017) | Fig. 25 (the rules), Fig. 57 (the flow), land | Fig. 11 |
| Khondalite's decay | `bf67e5a1`, `1f0a3e31` | Fig. 46, land | masthead sentence 6; Fig. 51 |
| The glues | `6df69fb2` (sb-050), `7ee6796b`, `ee1ddad3` | Fig. 50, land | Fig. 80 |
| The map of stones and centres | Fig. 52's facts | Fig. 52, land | Figs. 23, 57 draw on its base |
| Pathuria Sahi | C51 to C54 (`research-a.md`) | Fig. 55 (the place), land; Fig. 73 (the families), record | Fig. 72 names it |
| The record of dates | Fig. 58's facts | Fig. 58, record | none |
| The GI | `81a14b29` | Fig. 62, record | masthead sentence 6; the masthead carries no GI seal |
| Raw stone seized, carved work free | `c470d1f8` (sb-015) | Fig. 63, record | Fig. 25 |
| A murti's price | Fig. 64's facts | Fig. 64, record | none |
| How many carve | `cb5fffb0` (sb-060) | Fig. 74, record | Fig. 62 names the two users |
| Dust and TB | `5183470f` (sb-056), `87134e40` (sb-054) | Fig. 69, tail | masthead sentence 4; Fig. 82 |
| Masks | `9f9b9a36` (sb-057), `9945da91` (sb-055) | Fig. 70, tail | Fig. 69 |
| The body's hurts | `ba226258` (sb-053), `0476ba63` (sb-059) | Fig. 71, tail | Fig. 24 |

The masthead's six sentences (strike) cite their homes' facts as the storyboard's "Masthead sentences" list them, and "The answer, part by part" links each to its home figure: they are the one sanctioned retelling.

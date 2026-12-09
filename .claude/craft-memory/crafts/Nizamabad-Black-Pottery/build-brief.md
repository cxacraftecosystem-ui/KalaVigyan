# Nizamabad Black Pottery: the build brief

Five lanes build the page's chapters in parallel: the storyboard's 88 bespoke figures, 15 to 20 a lane. Each lane owns whole chapters, so no two lanes touch one file. The lanes start when the research is at target: every chapter in the storyboard's table "Published against target" has reached its target, or its shortfall is a named gap in `research-gaps.md` (lesson 48). The second wave (`research-gaps.md` section 10, `research-p2.md` and the rest) is still landing as this brief is written.

This brief names only what is new to this craft. The rules are in the skill and the template; read them there (lesson 60).

## Read first

1. The skill `kalavigyan-craft-monograph`: "The builder's rules" and "The builder's check loop". They bind every lane from its first draft. Load `kalavigyan-design`, `kalavigyan-interactives` and `frontend-practices` too.
2. `.claude/craft-memory/ground-rules.md` and `lessons.md`.
3. `frontend/public/monographs/nizamabad-black-pottery/chapters/README.md`: the page's contract, with `.fig-dn` and its worked example.
4. Your chapters' sections of `storyboard.md`, its "Where each central fact is told", "New ideas no earlier page had" and "Figures by kind of form", and the research logs (`research-smk.md`, `research-mm.md`, `research-phml.md`, `research-khr.md`, `research-p2.md` and any later wave's, `research-gaps.md` sections 7 and 10) for the fact ids each figure draws. A storyboard `sb-NNN` key is a fact id by `research-gaps.md` section 7.
5. `frontend/public/monographs/nizamabad-black-pottery/pictures.md`: every picture held, slot by slot, the slots left empty, and the lead's decisions on credits and names.
6. Bamboo Root Carving's matching chapter (`frontend/public/monographs/bamboo-root-carving/chapters/`), the best page live, and Kutch Ajrakh's. Your chapter must beat both.

## Where you work

- **Worktree** `C:/dev/IIT/kvb-nbp-<lane>`, on branch `craft-lane/nbp-<lane>` made from `deploy/craft/Nizamabad-Black-Pottery`.
- **Alone.** No subagents and no forks.
- **You own** your chapters' files (`chapters/NN-key.html`), their figure scripts (`figures/fig-*.js`), the pictures you add to `img/` with their entries in `img/credits.json`, and your notes. You commit the stitched `index.html` the check loop needs. You never commit `frame.html` or `citations.json`, and never another lane's files.
- **No comments** in HTML, CSS or JS.
- **Commit and push.** Commit as the lead's git identity with no trailers. Push with `bash /c/dev/IIT/science-behind-craft/.lead/tools/push.sh deploy craft-lane/nbp-<lane>`. Open no pull request.
- **Notes.** Write `build-<lane>.md` beside this file: each figure (id, form, facts drawn), the sentences cited, where your chapters fall short of Ajrakh's and Bamboo's, facts still waiting by proposal key, "For other lanes" (lesson 56), "For the lead", the quick render's run id and what it cleared, and the tokens and minutes used.

## The stitch and the check loop

The page's full stitch command, with the kin crafts the page cites:

```
node .claude/craft-memory/crafts/Nizamabad-Black-Pottery/stitch.mjs --fetch --strict --with Bidriware --with Blue-Pottery-Of-Jaipur --with Khurja-Pottery
```

- **The kin.**
  - **Bidriware** (159 facts): the mirror craft. Fig. 86 sets its black metal and real silver against this page's black clay and "silver" amalgam (G63), and Fig. 66 names bidri's influence (`45317475`).
  - **Blue Pottery of Jaipur**: the clay family's live page. It holds the lead facts that chapter 11 compares (`2854d270`, `be5ebab9`) and the potters' body-part study (`cfbadfcd`, `f700b2d7`), and Fig. 87 links it.
  - **Khurja Pottery**: Uttar Pradesh's other pottery. Its five own facts are the electric and gas kilns' control (`89d02b10`, for Fig. 39), the pug mill (`6709d5d9`, Fig. 11) and the Doab's alluvial clay (`a8cf9203`, Fig. 61).
  - **Not added.** Gorakhpur-Terracotta and Black-Pottery hold only the clay family's 71 general facts, which this page already holds. A lane that cites another craft's fact adds that craft's `--with` and says so under "For the lead".
- **On a lane branch**, before the lead merges the lanes, `--strict` refuses because other lanes' chapters have no file yet. Run the same command without `--strict`, and check that the markers it reports still waiting are only other lanes' chapters. The lead stitches with `--strict` after merging.
- **Then the skill's check loop**, with this page's quick render:
  ```
  gh workflow run "Craft page" --ref craft-lane/nbp-<lane> -f slug=Nizamabad-Black-Pottery -f quick=true
  ```

## The lanes

| Lane | Chapters (files) | Bespoke figures | Target sentences | What weighs on it |
|---|---|---|---|---|
| **smoke** | masthead (`masthead-lede.html`, `masthead-picture.html`), `01-answer`, `08-fire`, `09-black` | 15: Figs. 1, 33 to 46 | 93 (masthead 6, 6, 45, 36) | the signature lab (Fig. 1) and the vase every lane copies, pushed first; six of the page's twelve labs (1, 33, 35, 41, 44, 46); the first figure a reader hears (Fig. 37); three conditional figures (37, 39, 44) |
| **pond** | `03-clay`, `04-kabiz`, `12-land`, `data-credits.html` | 19: Figs. 7 to 19, 57 to 62 | 151 (56, 34, 61) | three labs (12, 17, 19); four maps on one base with the datasets D1 to D4 and D6 (57, 58, 60, 62); three conditional figures (7, 13, 17) |
| **wheel** | `02-work`, `05-wheel`, `06-shine`, `07-nakkashi` | 18: Figs. 2 to 6, 20 to 32 | 112 (30, 30, 24, 28) | the film's fourteen steps (Fig. 20); the toolkit at true size from its twelve grid photographs (Fig. 22); the band and the fourteen pieces, traced first; two labs (23, 25); three conditional figures (26, 27, 31) |
| **record** | `11-health`, `13-history`, `14-market`, `15-people` | 20: Figs. 52 to 56, 63 to 77 | 182 (34, 48, 50, 50) | the most figures and sentences of the craft lanes, but no lab: ledgers, cards, rails, two maps (64, 73) and the makers' words in Hindi (Fig. 76); D5 (count and dates only, never names); two conditional figures (53, 56) |
| **silver** | `10-inlay`, `16-what-if`, `17-kin`, `18-reading`, `19-differ` (a part inside Sources, class `kv-part`, as Bamboo's `17-differ`) | 16: Figs. 47 to 51, 78 to 87, 97; and the site's tools, Figs. 88 to 96, 98, 99 | 208 (34, 14, 36, 80, 44) | the thumb, traced first; the eight recipes on the periodic table (Fig. 48); the Hindi glossary from the makers' Devanagari lines (Fig. 93); the quiz and the what-if read the other lanes' figures, so build 10, 17 and 19 first, then 16 and 18 once the other lanes' first pushes are up |

- **The balance.** smoke carries the fewest sentences because it carries the signature, half the labs, the audio and the vase the other lanes wait on. record carries the most because its figures are ledgers and cards, not labs.
- **The three parts.** The masthead's two part files and `data-credits.html` belong to the lead (the README). For this build the lead hands the masthead to smoke, as Bamboo's opening lane had it, and the data credits to pond, whose maps draw D1 to D4 and D6. record gives pond D5's credit line under "For other lanes".
- **The masthead.** Use the Centre's own `workshop-stall-inlaid-vases` (the lead's decision in `pictures.md`). The frame carries no GI seal: the GI's home is Fig. 67, and masthead sentence 5 names it. The GI fact is `98c4bb03`; the storyboard's masthead writes it `98bc4bb0`.

## The figure ids

Fixed now, so that a lane can link a figure in another lane's chapter before it exists (lesson 36). A chapter's section id is its file key without the number (`clay`, `kabiz`, `what-if`).

| Ch. | Figures |
|---|---|
| 1 | 1 `fig-close-the-lid` |
| 2 | 2 `fig-fourteen-pieces`, 3 `fig-gi-wares`, 4 `fig-surahi`, 5 `fig-new-paint`, 6 `fig-wedding-elephants` |
| 3 | 7 `fig-three-ponds`, 8 `fig-mica`, 9 `fig-judge-pond`, 10 `fig-pond-lives`, 11 `fig-lump-to-pinda`, 12 `fig-water-ladder` |
| 4 | 13 `fig-before-dawn`, 14 `fig-sack-recipe`, 15 `fig-three-plants`, 16 `fig-reh-to-soda`, 17 `fig-settling-bucket`, 18 `fig-cake-to-dip`, 19 `fig-slip-faults` |
| 5 | 20 `fig-fourteen-steps`, 21 `fig-stone-to-electric`, 22 `fig-toolkit-grids`, 23 `fig-kharad`, 24 `fig-eye-hand-ear` |
| 6 | 25 `fig-ghont-particles`, 26 `fig-mustard-oil`, 27 `fig-sheen-survives`, 28 `fig-five-surfaces` |
| 7 | 29 `fig-four-tools`, 30 `fig-fifty-designs`, 31 `fig-before-or-after`, 32 `fig-band-read` |
| 8 | 33 `fig-build-matka`, 34 `fig-four-clocks`, 35 `fig-clay-events`, 36 `fig-fire-faults`, 37 `fig-ring`, 38 `fig-grass-to-blanket`, 39 `fig-electric-black`, 40 `fig-five-fires` |
| 9 | 41 `fig-two-blacks`, 42 `fig-carbon-sources`, 43 `fig-four-explanations`, 44 `fig-black-depth`, 45 `fig-light-means-thin`, 46 `fig-soak-sherd` |
| 10 | 47 `fig-groove-filled`, 48 `fig-eight-recipes`, 49 `fig-amalgam`, 50 `fig-thumb-work`, 51 `fig-inlay-rare` |
| 11 | 52 `fig-table-shelf`, 53 `fig-exposure`, 54 `fig-fingerprint`, 55 `fig-low-stool`, 56 `fig-ash-blanket` |
| 12 | 57 `fig-nizamabad-tons`, 58 `fig-ponds-by-use`, 59 `fig-potters-year`, 60 `fig-usar-reh`, 61 `fig-under-ponds`, 62 `fig-goats-cattle` |
| 13 | 63 `fig-six-ages`, 64 `fig-from-kutch`, 65 `fig-documents`, 66 `fig-bidri-influence` |
| 14 | 67 `fig-gi-459`, 68 `fig-who-checks`, 69 `fig-price-ruler`, 70 `fig-roads-to-buyers`, 71 `fig-breakage-box`, 72 `fig-schemes` |
| 15 | 73 `fig-how-many`, 74 `fig-seven-hands`, 75 `fig-learning`, 76 `fig-in-their-words`, 77 `fig-work-stops` |
| 16 | 78 `fig-what-if`; 79 to 85 `fig-what-if-thin`, `-wet`, `-undried`, `-hot`, `-cow-dung`, `-low-fired`, `-fish-pond`; the card `#not-measured` |
| 17 | 86 `fig-mirror-crafts`, 87 `fig-black-wares`, 88 the concept atlas as Bamboo's `15-kin` builds it (`fig-kin-shared`) |
| 18 | the reading tools, with Bamboo's ids (`fig-lang`, `fig-words`, `fig-story`, `fig-quiz`) and the rest as Bamboo's `16-reading` builds them |
| 19 | 97 `fig-differ` |

## The traced figures

Each is traced once, kept in one figure, and copied as paths into every other figure that draws it (lesson 23). Copy the `d` attributes from the owning lane's pushed chapter (`git show deploy/craft-lane/nbp-<lane>:frontend/public/monographs/nizamabad-black-pottery/chapters/<file>`). Never `<use>` (lesson 13), never clip art.

- **The vase: smoke lane, Fig. 1 (`fig-close-the-lid`, `01-answer.html`).**
  - Traced from `img/workshop-decorative-pot-inlaid-band-vikash-prajapati-960.jpg` (slot P1, the Detailed Small Pot, piece by Vikash Prajapati): its outline, its lip and the edges of its band.
  - Keep its paths in one `<g class="nbp-vase">` in a stated `viewBox`, and push Fig. 1 with the tracing as the lane's first commit, within its first hour.
  - Copied by smoke into Figs. 36, 37 and 45; by pond into Figs. 12 and 19; by wheel into Fig. 24 and as the inlaid small pot of Fig. 2; by record into Figs. 68 and 74; by silver into Figs. 78 to 85.
- **The band: wheel lane, Fig. 30 (`fig-fifty-designs`, `07-nakkashi.html`).** Traced from the same P1 photograph: the floral band of its inlay, as a repeat strip in `<g class="nbp-band">`. Copied by wheel into Figs. 2 and 31; by silver into Figs. 47, 50 and 86. It is the page's one ornament; the frame carries none.
- **The pieces: wheel lane, Fig. 2 (`fig-fourteen-pieces`, `02-work.html`).**
  - The fourteen pieces traced at one height from the Centre's piece photographs (`pictures.md`: P1, P3, P4, P6 to P12 and the pieces held without a slot), each in its own `<g class="nbp-piece-<name>">`.
  - The inlaid small pot is the vase, copied from Fig. 1, not traced again.
  - Copied by wheel into Fig. 3; by record into Figs. 52, 53 (the cup) and 69.
- **The thumb: silver lane, Fig. 50 (`fig-thumb-work`, `10-inlay.html`).** Traced from `img/workshop-film-rubbing-inlay-into-vase-960.jpg` (S13) in `<g class="nbp-thumb">`, its pad on the traced band. Copied by record into Fig. 54.
- **The matka: smoke lane, Fig. 33 (`fig-build-matka`, `08-fire.html`).** Drawn in section once from the stills of S7 to S10 and the natural furnace's two steps. Copied by smoke into Figs. 1 and 38, and by silver into Fig. 83.
- **Bodies.** Fig. 55 (record) traces its seated potter from `img/workshop-film-potter-at-electric-wheel-960.jpg`, no face drawn. Fig. 74 (record) traces its hands from the film's stills, each step's hands from that step's still. Fig. 24's four checks (wheel) draw the hand the same way. A tracing is not a placing: the still may be placed in another figure.

## The material tokens

In `kv-page-tokens` in `frame.html`. Each colour is the median of the pixels in one region of a named photograph's `-500.jpg` file (left, top, width × height in its pixels), read with `sharp`.

| Token | Value | Sampled from | Region | The facts that name its colour |
|---|---|---|---|---|
| `--dye-nbp-clay` | `#A78C71` | `workshop-unfired-pots-drying` (P5, unfired pots, 18 September 2026) | 395, 270, 45 × 55: the front cup's body | `e37380da`: a dried pot turns completely white; `1c2b871a`: a whitish flaky clay from one small pond |
| `--dye-nbp-kabiz` | `#744E39` | `workshop-film-carving-flowers-on-vase` (S6, the slipped vase being carved) | 410, 438, 55 × 20: the slip below the flowers | `206a3f4f`: a special lustrous red soil; `3ee7271a`: it shines in the dark, a little red |
| `--dye-nbp-black` | `#040807` | `workshop-decorative-pot-inlaid-band-vikash-prajapati` (P1) | 200, 400, 120 × 100: the body below the band | `d4266f7a`: a dark lustrous body; `f12eb825`: a shiny black surface |
| `--dye-nbp-silver` | `#C9CAC1` | `workshop-film-inlaid-vase-in-palm` (S14) | 300, 390, 90 × 70: the flower's head; the median of its pixels of luminance 170 or more, since the inlaid lines are too thin for a plain region | `209d014e`: a silvery hue against the black background; `1ac893cb`: white lines |
| `--dye-nbp-sheen` | `#9FA4AA` | `workshop-film-black-vases-on-carpet` (S12) | 215, 470, 40 × 60: the light on the largest vase's body | `f9f19f01`: rubbed until the surface becomes glossy; `bd146fb2`: a sheen that survives low firing |
| `--dye-nbp-line` | `#040807` in light, `#A78C71` in dark | the black and the clay above | | the page's line token (lesson 52), under both dark-mode selectors |

- **Contrast against the panel.**
  - The black reads 1.2:1 on the dark panel and the kabiz 2.3:1, so a black or slipped pot on the panel takes an outline in `--dye-nbp-line` there.
  - The clay reads 3.1:1 on the light panel but 2.9:1 on the light ground, so a clay fill on the ground takes the same outline.
  - The silver (1.6:1) and the sheen (2.4:1) vanish on the light panel: draw them on the black, or outline them.
- **Ink on the materials.** The black is dark in both themes, so a stroke or label drawn on it keeps the silver, a fixed light ink (12.1:1), never a theme ink (lesson 37). The sheen on the black reads 8.0:1. The black on the kabiz reads only 2.7:1: a label on a slipped fill takes the silver (4.4:1) or sits in a label box.
- **No red token.** No photograph shows a Nizamabad pot fired open (G33), so Fig. 1's red state stays in the held words of `366c1697`, as the storyboard designs it.
- **The kabiz's colour is disputed.** The soil is told red (`206a3f4f`, `3ee7271a`) and yellow (`eb87a8c7`, `a929bba6`, `1ba42c99`). The token is the slip on a pot as the film shows it; Fig. 13 holds the dispute, and the differ board carries its card.

## The homes

Each central fact is told in one figure. Everywhere else it is a phrase and a link to that figure, by the id above. The full list is the storyboard's "Where each central fact is told"; here with its key facts and the lane that owns the home.

| Fact | Key facts | Home | Elsewhere, only a phrase and a link |
|---|---|---|---|
| Oxygen turns it red; sealed, it fires black | `366c1697` | Fig. 1, smoke | masthead sentence 3; Fig. 78 |
| The matka: siai, lid or tasla, ceramic blanket | `cca7886a` (sb-025), `a8976548` (sb-026) | Fig. 33, smoke | Figs. 1, 38, 42 |
| Goat dung reaches down around small pots | `6210c2c8` (sb-023) | Fig. 33, smoke | Figs. 62, 83 |
| The firing's times | `2e99f4ea` (sb-027), `d01365f2`, `9a1ab849`, `52e66306`, `d9159deb` (sb-022) | Fig. 34, smoke | Figs. 27, 97 |
| The firing's temperatures | `7687cf86`, `dca434a3`, `984c0242`, `7a6778e6`, `c769be8d`, `e939a6b5` | Fig. 35, smoke | Figs. 27, 97 |
| Too hot: shape lost, melting, bubbles | `b6990317` (sb-017) | Fig. 36, smoke | Fig. 82 |
| The ring of a sound pot | `38c3f8ff` (sb-019) | Fig. 37, smoke | Fig. 24 |
| Carbon and reduced iron | `15f7e5c5`, `9e185486`, `8a9cc95d`, `d7a62596` | Fig. 41, smoke | Figs. 43, 44 |
| Where the carbon comes from: dung smoke, the slip's plants, other fuels | `f7b1a324`, `882b97a4`, `64c9b010` | Fig. 42, smoke | masthead sentence 3 |
| The sources' explanations of the black | `db3b6553`, `3d543291`, `b88239b9`, `9c26d50e`, `4a922ee0`, `71285429` | Fig. 43, smoke | masthead sentence 3; the differ board's card |
| A light pot means a thicker kavish | `46b26eed` (sb-013) | Fig. 45, smoke | Figs. 19, 79 |
| A low-fired tumbler fails | `35dae65d` (sb-018) | Fig. 46, smoke | Fig. 84 |
| Mica-rich, fine pond clay | `8e3256e9`, `4b914a89` | Fig. 8, pond | masthead sentence 1; Fig. 61 |
| How potters judge clay | `bd587520` (sb-051), `47b8820b` (sb-052) | Fig. 9, pond | Fig. 76 |
| Buffaloes, polythene, fish farms; clay gone in 7 to 10 years | `b108a79c`, `ab7b2a60`, `56c5ab09`, `e2d986bf` | Fig. 10, pond | Figs. 58, 62, 76, 85 |
| A dried pot turns white | `e37380da` (sb-020) | Fig. 12, pond | Fig. 24 |
| The slip's soil, found before dawn | `206a3f4f`, `3ee7271a`, `eb87a8c7` | Fig. 13, pond | the differ board's card |
| The slip's recipe per sack | `d76c9e2c` (sb-007), `131b4a3c` (sb-008), `17511ed0`, `5181f406` | Fig. 14, pond | masthead sentence 2; Fig. 15 |
| Reh replaced by soda | `59812010` (sb-010), `9d30b437` (sb-009) | Fig. 16, pond | Fig. 60 |
| The slip's preparation | `b6b3d53a` (sb-012) | Fig. 17, pond | Fig. 18 names the steps |
| Slip on a wet pot; a pot not dry | `54ed7281` (sb-014), `642f3c2b` (sb-015) | Fig. 19, pond | Figs. 36, 80, 81 |
| The potters' year | `8f915e0e` (sb-046), `cfe83cc5` (sb-047), `84bd0fe3` | Fig. 59, pond | Fig. 77 |
| The film's fourteen steps | the fourteen stills | Fig. 20, wheel | every making figure links its step |
| Burnishing aligns platelets | `c55380a3` | Fig. 25, wheel | Fig. 27 |
| Mustard oil | `33ca3bf8`, `f9f19f01` | Fig. 26, wheel | masthead sentence 2 |
| The sheen survives the fire | `bd146fb2` | Fig. 27, wheel | none |
| Nakkashi freehand; fifty designs; each hand differs | `c3e06062`, `ed45396f`, `1364bfcb` (sb-016) | Fig. 30, wheel | Fig. 74 |
| Carve before or after the fire | `dc5ba9bc`, `b7524b0d`, `a088336f` | Fig. 31, wheel | the differ board opens on it |
| The inlay's metals | `17e2257a`, `fb2d41a3`, `50a5fa07`, `34c338fd`, `a088336f`, `d21e6e77` (sb-076), `a585e608` (sb-034) | Fig. 48, silver | masthead sentence 4; Figs. 52, 86 |
| The paste in the groove | `d21e6e77` (sb-076), `2f9e0e27`, `209d014e` | Fig. 47, silver | Fig. 50 |
| Mercury's price; made to order | `963a6af6` and Fig. 51's facts | Fig. 51, silver | Fig. 69 |
| Metal only on display pieces | `20f45055` (sb-033), `f62b808f` | Fig. 52, record | Fig. 3 |
| Thumb injuries and fingerprints | `42c8b33f` (sb-036), `f8934609` (sb-037) | Fig. 54, record | Fig. 50 |
| Back, wrist and shoulder; the low seat | `c69533e7` (sb-039), `4fad456a` | Fig. 55, record | none |
| Masks against ash and the blanket | `e931b023` (sb-038) | Fig. 56, record | Fig. 38 |
| The craft's age | `892cee60` (sb-070), `79ab0bb4`, `776d34f0` | Fig. 63, record | the differ board's card |
| The route from Kutch | `bbe921a2` (sb-071), `7b44e898` | Fig. 64, record | Fig. 6 |
| Bidri's influence | `45317475` | Fig. 66, record | Fig. 86 |
| The GI's ledger | `98c4bb03`, `5772f319` (sb-072) | Fig. 67, record | masthead sentence 5 |
| Counts of potters | `d8376b40` (sb-054), `371284da` (sb-055), `0bff6d49`, `9cb6a1f8` | Fig. 73, record | Figs. 51, 70 |
| Six or seven hands behind one pot | `03973322` (sb-045) | Fig. 74, record | none |

The masthead's five sentences (smoke) cite their homes' facts as the storyboard's "Masthead sentences" list them, and "The answer, part by part" links each to its home figure: they are the one sanctioned retelling.

## The film stills

Every still is placed once (`pictures.md` gives each one's frame, film and credit). Fig. 20 takes one still a step; each step's other stills go to the figure or opener that holds its facts. A figure that draws from a placed still traces it and does not place it again.

| Step | In Fig. 20 (wheel) | Placed elsewhere |
|---|---|---|
| S1 shaping | `workshop-film-thrown-pots-on-stand` | `-potter-at-electric-wheel` in Fig. 21 (wheel), also traced for Fig. 55; `-hands-shaping-clay-on-wheel` as chapter 15's opener (record, P31) |
| S2 trimming and smoothing | `workshop-film-turned-pot-in-hands` | `-shaping-top-of-clay-cone` and `-pot-held-in-cloth` in Fig. 28 (wheel), thrown and cloth-rubbed |
| S3 kabiz and matka | `workshop-film-clay-coated-matka-on-grass` | `-pounding-in-small-mortar` as chapter 4's opener (pond); Fig. 17 draws its okhli |
| S4 kabiz coating | `workshop-film-dipping-pot-in-slip` | `-slip-dipped-pots-on-cloth` in Fig. 18 (pond) |
| S5 oil and polishing | `workshop-film-slipped-pots-set-out` | `-rubbing-slipped-pot-with-cloth` in Fig. 26 (wheel), annotated |
| S6 nakkashi | `workshop-film-incising-diamond-outline` | `-carving-flowers-on-vase` as chapter 7's opener (wheel, P24); Fig. 29 draws the film's tool |
| S7 ready for firing | `workshop-film-loading-pots-into-matka` | `-matka-packed-with-pots` in Fig. 33 (smoke) |
| S8 sealing the lid | `workshop-film-dung-cake-on-lid` | `-sealing-lid-with-clay` as chapter 8's opener (smoke); `-sealed-matka-under-tile` in Fig. 33 |
| S9 firing and the cloth | `workshop-film-smouldering-fuel-on-tile` | `-laying-ceramic-cloth` in Fig. 38 (smoke); `-smoke-at-sealed-furnace` in Fig. 42 (smoke); `-furnace-under-ceramic-cloth` in Fig. 56 (record) |
| S10 more siai | `workshop-film-iron-sheet-over-matka` | `-adding-siai-with-stick` in Fig. 33; `-black-pots-in-glowing-matka` as chapter 9's opener (smoke), in place of the storyboard's P3 crop, since it shows the pots already black while the embers glow |
| S11 out of the matka | `workshop-film-black-pots-beside-matka` | `-black-pots-in-opened-matka` in Fig. 1's black state (smoke) |
| S12 cleaning for the inlay | `workshop-film-wiping-black-vase` | `-black-vases-on-carpet` in Fig. 27 (wheel), the sheen token's sample |
| S13 the inlay | `workshop-film-dropper-bottle-and-metal-on-plate` | `-rubbing-inlay-into-vase` as chapter 10's opener (silver), also traced for Fig. 50; `-vase-silvered-over-pattern` in Fig. 50; `-silvery-granules-on-plate` in Fig. 49 (silver) |
| S14 final cleaning | `workshop-film-finished-pieces-on-sheet` | `-inlaid-vase-in-palm` in Fig. 47 (silver); `-inlaid-vase-and-plain-bottle` in Fig. 52 (record) |
| Deepak's inlay film | | `-inlay-on-elephant-money-bank` as chapter 11's opener (record); `-elephant-money-bank-silvered` in Fig. 3 (wheel); `-box-of-metal-pieces` in Fig. 48 (silver) |
| The natural furnace | | `-digging-furnace-pit` and `-matka-set-in-pit` in Fig. 33, as the first two layers |
| The electric furnace | | `-loading-electric-kiln`, `-dung-in-bowl-in-electric-kiln`, `-electric-kiln-glowing` and `-electric-fired-pots-on-floor` in Fig. 39 (smoke) |

- **Held, not slotted:** `-tile-laid-over-matka`, `-electric-kiln-controller` (its display reads numbers with no unit: a page that states a temperature needs a fact), `-black-pots-in-electric-kiln`.
- **Names.** Deepak Prajapati may be named in the captions of the two films whose Drive file names name him: the mustard oil (S5's stills) and the lead, zinc and mercury fill (the Deepak inlay film's three). No one else is named from a still (`pictures.md`, "The lead's decisions").
- **Chapter 6's opener.** Its two S5 stills are in Figs. 20 and 26. The wheel lane may take one more frame of the oil film's cloth-rubbing (0:25 to 3:35, `pictures.md`) for it, with its credit entry; else the chapter opens on Fig. 25.
- **P1 is placed once, in Fig. 32.** Fig. 86 sets the traced band beside the bidri piece; it does not show the P1 photograph again.

## The lead's decisions during the build (2026-12-10)

- **Sound in Fig. 37 (the ring test).**
  - No Field Repository recording is played on the page: its lines are not marked publishable.
  - A clip of a few seconds from the Centre's own film may be used, if only the pot's ring is heard and no voice. Trim it, keep it small, load it on demand, and credit it as the film stills are.
  - With no such clip, the figure stays silent and says so.
- **The 63 uncited facts.** The clay family's older facts with no quote cannot be cited, and the stitch refuses them. Never cite them. Where a figure needs one, the integration lane proposes it again with a source, or the figure does without.

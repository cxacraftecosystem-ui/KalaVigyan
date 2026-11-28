# 0256. A page bundle applies as one change, a component improves under its own label, a replacement keeps its owner, and a photograph masthead shows its photograph

A page bundle is judged against the page as the bundle itself leaves it: its components and their
replacements first, written into its own page's layout as one version, then its layout and its
withdrawals. A component's own proposer, or an Admin, delivers a new version of it under the same
label; the page draws the new version and the old one stays in the record. A replacement keeps the
owner of the component it replaces. A generated page's photograph masthead keeps its photograph's
subject clear and draws the craft's name once. Rules 6 and 20 read the sentences the page draws, as
rule 24 does. A preview of a page of about forty figures draws within its limit.

Date: 2026-11-28. Status: accepted (the lead's lane brief `ux-1126/bundle-order`, after the Opus
agent's round 4 for Sanganeri Hand Block Printing, hold `8e95098f-36c0-48d4-ac0d-23b4b9a3f783`,
accepted 8 of its 15 parts; the coordinator's item of the same day on replacements that lost their
owner). It amends [decision 0193](0193-components-withdrawn-replaced-or-borrowed-and-pages-held-for-one-confirmation.md)
(replacing, and a bundle's withdrawals), [decision 0254](0254-a-preview-refuses-what-the-confirm-refuses-a-layout-names-only-what-exists-and-a-duplicate-shows-the-same-thing.md)
(what a bundle's layout is judged against), [decision 0195](0195-a-preview-drawn-seen-and-checked-before-it-is-proposed.md)
and [decision 0233](0233-room-for-a-whole-page-its-reading-tools-and-the-site-s-own-gaps.md) (the
renderer's 35 s bound), [decision 0183](0183-the-shared-template-draws-the-approved-page.md) (item 1,
the label card on the photograph) and [decision 0197](0197-a-colour-key-from-cited-colours-and-a-masthead-that-names-the-craft-once.md)
(item 6, the label's title hidden from screen readers). Migration `0127_bundle_order` (parent
`0126_long_sessions`). The contracts are `docs/contracts/open-work.md` (Withdrawn, replaced, borrowed
and held; Pages delivered whole; Drawn as a reader sees it; the checklist report),
`docs/contracts/page-layout.md`, `docs/contracts/monograph-renderer.md` and `docs/contracts/infra.md`,
with the component guide, the cookbook and the contributor skill.

| For | Read |
|---|---|
| Withdrawing, replacing and borrowed components | [decision 0193](0193-components-withdrawn-replaced-or-borrowed-and-pages-held-for-one-confirmation.md) |
| One set of part checks in the preview and the confirm | [decision 0254](0254-a-preview-refuses-what-the-confirm-refuses-a-layout-names-only-what-exists-and-a-duplicate-shows-the-same-thing.md) |
| An Admin's edit of published content, kept in the record | [decision 0194](0194-an-admin-removes-and-edits-published-content-over-mcp.md) |
| A borrowed component's held facts and place | [decision 0248](0248-what-the-fresh-agent-could-not-fix-on-sanganeri.md), [decision 0249](0249-a-category-draws-its-crafts-shared-figures-a-craft-its-own-place-s-and-the-checks-wait-for-the-api.md) |
| Rule 24 reading what the page draws | [decision 0252](0252-field-photographs-and-reaction-scenes-drawn-in-a-preview-and-on-the-page.md) |
| The renderer and its pass | [decision 0195](0195-a-preview-drawn-seen-and-checked-before-it-is-proposed.md) |
| Every decision, by group | [README.md](README.md) |

## Context

Each cause was read in the code and checked on production read-only before anything changed: the
hold's stored result, the component rows, the live document (version 123) and the renderer's own
timings on the box.

1. **The bundle tripped over itself (verified).** The hold's result: its six components each
   `replaces` an earlier Sanganeri label and were registered at once; its layout, built on version
   4, was refused with "The layout of Sanganeri-Hand-Block-Printing is at version 10, not 4"; its
   six withdrawals of the replaced labels were refused with "No registered component has the label
   …"; its seventh withdrawal and its section were accepted. `propose_page` ran each replacement's
   registration through `component_lifecycle.retire_replaced`, which superseded the old piece and
   wrote the next version of every layout naming it (`swap_in_layouts`), six versions on the bundle's
   own page, before the bundle's layout part compared its base version with the page's. A
   withdrawal then looked for a registered label the bundle had already superseded.
2. **A component could not be improved under its own label (verified).** A delivery under a
   registered label was refused at two places: `component_proposals._check_labels` refuses a label
   any live proposal holds (`WAITING`), and the original approved proposal stays live, so the
   partial unique index `ComponentProposal_label_live_key` would refuse it too; a draft naming its
   own label in `replaces` is refused by `REPLACES_ITSELF`. Decision 0193 kept a retired label in the
   record so that it never names something else; it gave no reason to refuse the same component's
   next version, and an Admin's edit of published content (decision 0194) already changes a piece in
   place with the old kept in the audit.
3. **The masthead covered its photograph and named the craft twice (verified in the CSS).** From
   1024 px the kit rule `.bx-mb .kv-open-photo .kv-open-label` (position absolute, bottom -44px,
   width min(390px, 56%)) laid the specimen label over the photograph's lower left; on a phone a
   negative top margin pulled it over the photograph's foot. `LabelCard` drew the name again as
   `p.lc-title`, hidden from screen readers but visible beside the `h1`. Kutch Ajrakh's authored
   masthead sets its name once.
4. **Rules 6 and 20 read only the prose (verified).** On the live document the fact `0b36a8d4` is on
   no top-level sentence: the published CHEMISTRY section's sentence citing it is drawn by the
   figures that show it (the print-and-dip figure, the colours card, the alizarin player, the printing
   table and the made ladder), as decision 0252 found for rule 24. `_signature` and `_mechanisms`
   read `ReadPage.sentences`, the top-level `p` units outside components, so rule 6 said "on no
   sentence"; harda is named in 2 prose sentences and 29 drawn ones.
5. **The preview timed out (measured on the box).** The renderer logged 27.6 to 34.5 s for this page's
   draws and TIMEOUT for the rest. The same render run step by step on the box at the service's CPU
   quota on the agent's latest preview (43 components, 9 photographs, a 116,170 px phone page)
   took 34.7 and 41.1 s: each width's load 4.9 to 10.6 s (the preview's HTML takes 3 to 4 s to arrive
   from the site), the settle scroll 9.6 to 9.9 s at 390 px and 7.1 to 7.8 s at 1440 px (one stop
   every 0.9 screen, 153 and 104 stops, about 65 ms each), and the eleven chapter pictures 2.7 s. The
   scroll exists to mount the blocks the page loads near the screen, and the web mounts them within
   200% of a screen (`nearBlock.NEAR_MARGIN`). With two screens a stop the same render took 27.8 s,
   and three screens 27.9 s, every component drawn and no problem missed at either width.
6. **Replacements lost their owner (verified).** Six of the round's replacements (the alizarin,
   syahi, indigo and stage players, the printing table and the dabu figure) have no `craftId`: the
   agent keyed them by a CRAFT subject, not `craft_slug`, and `checked_proposal` took the owner from
   `craft_slug` alone, while the components they replaced are Sanganeri's own. An owner-less
   component is borrowed on every page. All eight facts of the syahi player are held by the page; it
   is left out of `list_components` and the page because its units say "Harda's tannin settles on the
   cotton" and "Harda treatment", which the district register reads as Harda district, Madhya Pradesh,
   so its place binding (decision 0249) is not held by a Rajasthan craft. A page's own component skips
   that binding.

## Decision

1. **A bundle applies as one change.** A replacement the bundle registers at once leaves the
   bundle's own page out of its layout swap (`register_component(own_page=…)`, `swap_in_layouts(skip=…)`);
   every other page that places the old label is swapped as before. After the components, the bundle
   reads its page's layout version, the one it started from since no earlier part writes a layout
   (`page_bundle_order.BundleOrder`), and writes that page's layout once with every old label swapped
   for its new one (`component_layout_swaps.swap_page`). Its layout part has its old labels swapped the same way, and
   a layout built on the version the bundle started from is judged against the version the bundle
   just wrote; one built on any other version is refused as stale, as before. A withdrawal of a label
   the same bundle replaced answers `ACCEPTED`, status `REPLACED`, naming the label that stands in its
   place. The preview does the same without writing: the replaced component is dropped, its label
   swapped in the layout it draws, and the withdrawal shown as replaced (`PageAdditions.replaced`),
   for a replacement the account registers at once (`component_proposals.registers_at_once`).
2. **A component improves under its own label.** A delivered proposal whose label is a registered
   component's is its next version (`component_versions.version_target`) when its proposer is the
   component's proposer (of the proposal it draws, or of the first one) or an Admin; anyone else,
   a steward included, is refused, and a version keeps the component's kind, replaces nothing else,
   and needs a delivered component (a curated one is improved by a replacement). The proposal is
   stored with `versionOf` (the piece) and the component's owner, waits for review or is approved at
   once by the usual rule, and one version waits at a time. Registering it updates the piece in place
   (payload, facts, sources, title, description and fields; the label, owner, subjects, unlinks and
   layouts stay), and the page draws the new version at its next refresh. The old one is kept in the
   record: its proposal row with its spec and units, and an audited `component.versioned` whose
   `before` holds the content it replaced. `REPLACES_ITSELF` now says how a version is delivered.
3. **A replacement keeps its owner.** Without a `craft_slug`, a replacement takes the owner of the
   component it replaces; a label under `shared/` stays shared (`SHARED_LABEL_PREFIX`, the rule
   `monograph_load` already used); the replacement of a shared component in a craft page's bundle
   takes that page (`component_versions.proposal_owner`). Migration `0127_bundle_order` gives each
   registered replacement that has no owner, replaces an owned component and is labelled under that
   craft's page the owner of what it replaced, on the piece and on its proposal (`OWNER_REPAIR`), so
   the six Sanganeri replacements are drawn as the page's own; none needs proposing again.
4. **A photograph masthead shows its photograph.** The generated masthead's specimen label lies on
   paper under the photograph at every width, holding the kicker, the GI and the place, beside the
   caption from 1024 px (`MastheadPlateView`, `kv-open-paper` in `documentPage.css`); the `h1` alone
   draws the craft's name. The kit CSS and Kutch Ajrakh's shell are unchanged. The owner's words here
   override the design skill's label laid over the photograph.
5. **Rules 6 and 20 read what the page draws.** Rule 6 finds the signature fact in every cited
   sentence the page draws (`ReadPage.told`: the prose, a figure's cited units that end as sentences,
   a structure block's cited sentences) and counts a figure once; rule 20 counts each mechanism's
   distinct drawn sentences (`ReadPage.told_once`). A label without a sentence still counts for
   neither. Rule 18 still counts the prose.
6. **A preview of a page this size draws within its limit.** The drawing checks' settle scroll stops
   every two screens (`SCROLL.views`), inside the web's near margin, so every near block is mounted in
   half the stops. A render may take 50 s (`RENDER_SECONDS`) and the API waits 60 s: a page this size
   measured 27.8 s at best, and the site's HTML alone varied by 6 s between two loads, so 35 s left no
   room; an MCP call streams its progress every 15 s, so a longer wait reaches the agent. The renderer
   logs the time at each width.

## Consequences

- Sanganeri's six replacements take their owner from the migration: the syahi player is drawn at
  layout v11's chemistry order 7 and listed for the craft. The six withdrawals that were refused need
  nothing more: the replaced components are superseded and off every page.
- A non-reviewer's bundle with a replacement and a layout still waits as two proposals: approving the
  replacement swaps the page's layout, so the waiting layout proposal turns stale and is rejected to
  be built again. Left open.
- A version is reviewed as any proposal is; the review queue shows it under its label with no mark
  that it is a new version. Left open.
- A shared or borrowed component naming Harda (or another material that shares a district's name)
  is still bound to that district; the place binding reads names, not senses. Left open.
- Tests: `backend/tests/db/test_bundle_order_db.py` (a bundle's replacement, layout and withdrawal
  applied whole with one swap version, and a layout built before another write still refused; a
  replacement keeping its owner, a shared label staying shared and a bundle's page taking a shared
  one; the owner repair on rows), `backend/tests/db/test_component_versions_db.py` (a proposer's
  version waits, is drawn when approved and keeps the old in the record; another account's and a
  steward's same label refused; an Admin's drawn at once; a version of another kind or replacing
  another refused; a bundle's version keeping the layout), `backend/tests/test_bundle_order_migration.py`,
  `backend/tests/research/test_page_report_told.py` (rules 6 and 20 both ways),
  `frontend/e2e/drawing-settle-unit.spec.ts` (every near block reached in at most half the stops,
  and blocks mounted only on screen passed over), `frontend/e2e/monograph-generated-unit.spec.ts` and
  `frontend/e2e/colour-key-unit.spec.ts` (at 360 and 1440 px the label clear of the photograph and the
  name drawn once, and the old placement and a second name found by the same measure; the
  screen-reader test changed to the new markup), and `backend/tests/pages/test_page_renders.py` (the
  API's wait, changed to 60 s).

## How this record is kept true

It is not edited after acceptance except to mark it superseded: a later choice is a new record that
names this one, and the table above links the two both ways. It records the choice as taken on
2026-11-28; what the code does today is in [ARCHITECTURE.md](../ARCHITECTURE.md) and the
[contracts](../contracts/README.md). Its rules are tested by the tests named in Consequences.

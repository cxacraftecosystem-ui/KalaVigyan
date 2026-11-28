# Open work

The tasks KalaVigyan lists as open work, how they are reserved and completed, component proposals,
whole pages delivered, previewed and drafted, and the method the MCP server serves with them:
decision 0101's Knowledge API and MCP server, item 15 "Open work" and "The method travels with the
server", and item 16's component proposals. Engineers changing open work, the MCP work, page and
source tools, its prompts or the served skill read it, and a contributor's agent reads the same text
as `kalavigyan://contracts/open-work.md`. The endpoint, framing and read tools are in
`docs/contracts/knowledge-api.md`; `propose_facts`, a layout's proposal and `propose_structure` are
in `knowledge-writes.md`.

| For | Read |
|---|---|
| Why open work, the served method and component proposals are this way | [decision 0101](../decisions/0101-knowledge-architecture-for-every-craft.md), items 15 and 16; [0110](../decisions/0110-contributor-supplied-sources.md); [0111](../decisions/0111-fewer-mcp-tools.md); [0113](../decisions/0113-questions-become-work.md); [0117](../decisions/0117-pages-in-other-languages.md) |
| The endpoint, its framing, the read tools and the source tools' limits | [knowledge-api.md](knowledge-api.md) |
| `propose_facts`, a layout's proposal, `propose_structure`, trust tiers and the hourly limits | [knowledge-writes.md](knowledge-writes.md) |
| A delivered component's spec and its checks | [component-specs-general.md](component-specs-general.md) |
| The field coverage the tasks count | [coverage.md](coverage.md) |
| Held, failing and rotting facts, and the night that heals them | [nightly-upkeep.md](nightly-upkeep.md) |
| A page's translations, as they are served and reviewed | [monograph-document.md](monograph-document.md), Pages in other languages |
| Where component and layout proposals are decided | [review-queue.md](review-queue.md) |

```mermaid
%%{init: {"theme":"base","fontFamily":"Inter, ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial, sans-serif","themeVariables":{"fontSize":"15px","primaryColor":"#F2E9FE","primaryTextColor":"#1E1B2E","primaryBorderColor":"#9148D2","lineColor":"#AA69E9","textColor":"#857F9E","transitionColor":"#AA69E9","transitionLabelColor":"#857F9E","stateLabelColor":"#1E1B2E","stateBkg":"#F2E9FE","compositeBackground":"#F9F5FF","compositeTitleBackground":"#F2E9FE"}}}%%
stateDiagram-v2
  [*] --> Open: computed on every call
  Open --> Reserved: reserve_tasks claims it
  Reserved --> Reserved: claimed again, renewed
  Reserved --> COMPLETED: its proposal passes
  Reserved --> RELEASED: given back, or refused
  Reserved --> EXPIRED: two hours pass
  RELEASED --> Open
  EXPIRED --> Open
  COMPLETED --> [*]
```

## Where the code is

| Part | Where |
|---|---|
| Task contract, keys, filters, reservation constants | `research/open_work.py` |
| Task rules: per subject, review queues, priority, order, selection | `research/open_work_tasks.py` |
| Task wording (what is needed, acceptance) | `research/open_work_texts.py` |
| Source link rule (dead, unarchived) | `research/open_work_links.py` |
| Healing work: held, failing and rotting facts per subject, and their wording | `services/open_work_healing.py`, `services/open_work_healing_texts.py`, over `services/claim_holds.py` and `services/upkeep_links.py` |
| `propose_source` | `research/source_proposals.py`, `services/source_proposals.py`, `api/mcp_source_tools.py` (`SOURCE_TOOLS`) |
| Component proposal contract and the close-match rule | `research/component_proposals.py` |
| Subjects and filters | `services/open_work_subjects.py`; the family rule is `data/curation_scopes.is_family` |
| Facts and sections per field (the field coverage) | `services/coverage.py` (`coverage.md`) |
| Counts per subject (one source, sources differ, links, demand) | `services/open_work_counts.py` |
| Component kinds per craft | `services/open_work_components.py`, over the library's one applies-to query (`services/component_library.applies_to`, with `registered_pieces`) |
| The family flagships: the backlog, the task, its proposal check; the kinds a family page draws | `research/open_work_flagship_backlog.py` (from the interactives skill's `references/flagships.md`, kept equal by a test), `research/open_work_flagships.py`; `services/open_work_flagships.py` |
| Picture tasks (`MISSING_PICTURE`) | `services/open_work_pictures.py`; their keys `research/image_contributions_tasks.py` |
| Picture checks (`CHECK_PICTURES`, decision 0222) | contract, keys and the trust rule `research/picture_checks.py`; the links waiting, disputed and served counted `services/picture_check_links.py`; the batch `services/picture_check_batches.py`; verdicts `services/picture_check_records.py`; the task `services/open_work_picture_checks.py`; the queue and an Admin's ruling `services/review_queue_picture_checks.py`; the tool `api/mcp_check_tools.py`; table `PictureCheck` with `MediaRefClaim.id` and `refusedAt` (`models/media_refs.py`, migration `0119_picture_checks`) |
| The nightly refresh of field work | `services/open_work_refresh.py` |
| Pages in the monograph form | `services/open_work_pages.py`; the folder is `data/monograph_files.MONOGRAPHS_DIR` |
| Pages built before the UX round (`UPGRADE_PAGE`, decision 0245) | the cutoff and the lines `research/page_upgrades.py`; the raise `services/page_upgrades.py` (nightly upkeep step 5e); the open rows `services/open_work_upgrades.py`; the wording `research/open_work_texts.upgrade_wording`; table `PageUpgrade` (`models/page_upgrades.py`, migration `0124_leftovers`) |
| Listing, standings, review queues, live reservations | `services/open_work.py` |
| Questions readers asked: verdicts, privacy, keys, wording | `research/open_work_gaps.py`, `research/open_work_gap_privacy.py`, `research/open_work_gap_keys.py`, `research/open_work_gap_tasks.py` |
| Recording each answer's verdict; the nightly grouping, acceptance and closing; the tasks | `services/answer_gaps.py` (from `SqlAnswerStore.finish`); `services/answer_gap_refresh.py` over `answer_gap_groups.py` and `answer_gap_checks.py`; `services/open_work_gaps.py`; tables `AnswerVerdict` and `AnswerGap` (`models/answer_gaps.py`, migration `0055_answer_gaps`) |
| Claim, claim several, release, complete | `services/task_reservations.py` |
| My tasks (held, completed, outcomes) | `services/contribution_queue_tasks.py`, contract `research/my_tasks.py` |
| Stewardship | `services/stewardship.py`, contract `research/stewardship.py`, table `CraftSteward` (`models/contributions.py`, migration `0048_contribution_queue`) |
| A component proposal | `services/component_proposals.py` (`checked_proposal`, the checks, and `stored_proposal`); what a component shows `research/component_showing.py`, the library's showings `services/component_library.library_showings` and `showing_components`; the delivered spec `component_proposals_spec.py`, registration `component_proposals_register.py` (`component-specs-general.md`) |
| Withdrawing, replacing and taking a component off a page | `services/component_lifecycle.py` (`take_off_pages`, `withdraw_registered`, `retire_replaced`), `component_retirers.py` (who may), `component_withdrawals.py` (at once or asked, and the bundle's page), `component_layout_swaps.py`, a component's next version and a replacement's owner `component_versions.py` (decision 0256); tables `KnowledgePieceUnlink` and `PageHold` (`models/component_lifecycle.py`, migration `0103_component_lifecycle`) |
| Borrowed components and the facts a page holds | `services/borrowed_placements.py`, `services/page_held_facts.py`, `services/component_places_held.held_by_place`; the preview's links and withdrawals `services/page_preview_lifecycle.py` |
| A page held for one confirmation | `research/page_holds.py`, `services/page_holds.py`, `services/trust_tiers.publishes_at_once`; routes `api/routes/page_holds.py` |
| `propose_page` and `preview_page` | `research/page_proposals.py` (the bundle and its reports), the one set of part checks both run `services/page_part_checks.py` (`PART_CHECKS`) with the layout's `services/page_layout_checks.py`, `services/page_proposals.py` with `page_proposals_parts.py` and the bundle's order `page_bundle_order.py`, `services/page_preview.py` with `page_preview_parts.py`, `page_preview_additions.py` and `page_preview_links.py` |
| Tables | `models/open_work.py` (`TaskReservation`, `ComponentProposal`), migration `0038_open_work`; the delivered spec's columns and `models/page_previews.py` (`PagePreview`), migration `0049_delivered_components` |
| MCP tools | `api/mcp_work_tools.py` (`WORK_TOOLS`: `list_open_work`, `my_work`, `reserve_tasks`, `steward_craft`) and `api/mcp_page_tools.py` (`PAGE_TOOLS`: `edit_draft`, `preview_page`, `propose_page`, with `mcp_page_arguments.py` and `mcp_page_texts.py`) and `api/mcp_compose_tools.py` (`COMPOSE_TOOLS`: `compose_component`, its service `services/compose_components.py` with `compose_reads.py` and a module a kind), registered in `api/mcp_tools.py`; each names its group in `_meta["kalavigyan/group"]` |
| MCP prompts and resources | `api/mcp_prompts.py`, `api/mcp_resources.py`, dispatched in `api/mcp_tools.py` |
| Guide pages and the page each step hands over (decision 0203) | `data/guide_pages.py` (the cut), `api/mcp_guides.py` (the guides, their pages, the bar, the contents and the resource template), `api/mcp_guide_steps.py` (the page at each step and the design pages' read token) |
| Source tools (`search_sources`, `read_source`, `lookup`) | `api/mcp_lookup_tools.py` (`LOOKUP_TOOLS`), `services/source_lookup*.py`, limits `core/rate_limit.LOOKUP_LIMITS` (`knowledge-api.md`, Source tools) |
| The contract resources and the index | `data/contributor/contracts/<name>.md`, copies of `docs/contracts/<name>.md`; `data/contributor/index.md`, written from the registry by `tools/mcp_index_build.py` (`api/mcp_index.index_text`: every tool, prompt and resource by its title); read by `data/skill_library.py` |
| HTTP routes | `api/routes/open_work.py`; `api/routes/page_proposals.py` (bundles and previews, `api/page_proposal_deps.py`) |
| The contributor skill | `data/contributor/SKILL.md`, served at `frontend/public/skills/kalavigyan-contributor/SKILL.md` |
| The references, the datasets skill and the interactives skill | `data/contributor/references/<name>.md`, `data/contributor/kalavigyan-datasets/SKILL.md` (from `.claude/skills/kalavigyan-datasets`) and `data/contributor/kalavigyan-interactives/` (from `.claude/skills/kalavigyan-interactives`; both listed in `skill_library.SKILL_FILES`, the one registry of served skills), read by `data/skill_library.py`, served at `frontend/public/skills/references/`, `frontend/public/skills/kalavigyan-datasets/` and `frontend/public/skills/kalavigyan-interactives/` |
| The design tokens resource | `data/design/tokens.json`, written by `tools/design_tokens.py` beside the design skill's `references/tokens.json` |

## Subjects

Every `ACTIVE` craft, and every category. A craft is a **family** when it is a catch-all or is
practised in `All India` only (the rule of `data/curation_scopes`); otherwise it is a **craft**.

## Tasks

`OpenTask {key, kind, priority, subject {kind, slug, name, pageUrl} | null, field, need, needed,
acceptance, count, factIds[], sourceIds[], prompt, reservedUntil}`. `factIds` and `sourceIds` carry
at most 20 ids; `count` is the whole number.

| Kind | When | Key | `count` | Prompt |
|---|---|---|---|---|
| `MISSING_FIELD` | a field holds no cited facts and no section | `MISSING_FIELD:<subject>:<slug>:<FIELD>` | facts wanted | `research_field` |
| `THIN_FIELD` | a field holds facts or a section but fewer facts than the target | `THIN_FIELD:...:<FIELD>` | facts still wanted | `research_field` |
| `SECTION` | a field meets its facts target, but its published section is missing or shorter than the target; done by a section part of `propose_page` (Pages delivered whole, below), hidden from others while one waits for review, and completed when it is approved | `SECTION:...:<FIELD>` | facts held | `write_section` |
| `MISSING_COMPONENT` | a craft or family has no registered component of a need's kinds | `MISSING_COMPONENT:...:<need>` | 0 | `propose_component` |
| `FLAGSHIP` | one of the nine family pages draws no `reaction_player`, `dip_player`, `stage_player` or `experiment_lab` (The family flagships, below) | `FLAGSHIP:category:<slug>` | the backlog's facts | `deliver_page` |
| `PAGE_FORM` | the page is not in the monograph form | `PAGE_FORM:<subject>:<slug>` | 0 | none |
| `PAGE_LAYOUT` | in the monograph form without a layout | `PAGE_LAYOUT:<subject>:<slug>` | 0 | none |
| `UPGRADE_PAGE` | a contributor built the page before the UX round of 2026-11-26 reached the site, and it has not been rebuilt since (Pages built before the UX round, below) | `UPGRADE_PAGE:<subject>:<slug>` | the lines it names | `deliver_page` |
| `SECOND_SOURCE` | facts cited by one source only, per primary field | `SECOND_SOURCE:...[:<FIELD>]` | facts | `research_field` |
| `SOURCES_DIFFER` | facts marked sources differ, per primary field | `SOURCES_DIFFER:...[:<FIELD>]` | facts | `research_field` |
| `DEAD_SOURCE` | cited sources with no archive whose last fetch answered 404 or 410 | `DEAD_SOURCE:<subject>:<slug>` | sources | `research_field` |
| `UNARCHIVED_SOURCE` | cited sources with a link and no archive, not dead | `UNARCHIVED_SOURCE:<subject>:<slug>` | sources | `research_field` |
| `RESOURCE_FACT` | facts held from the page because none of their quotes is found any more, per primary field | `RESOURCE_FACT:...[:<FIELD>]` | facts | none (`propose_source`) |
| `CORROBORATE_FACT` | shown facts with a quote that failed and another that holds, per primary field | `CORROBORATE_FACT:...[:<FIELD>]` | facts | none (`propose_source`) |
| `FIND_ANOTHER_SOURCE` | shown facts resting only on rotten sources (`nightly-upkeep.md`, 1a); `factIds` the facts, `sourceIds` the sources | `FIND_ANOTHER_SOURCE:<subject>:<slug>` | facts | none (`propose_source`) |
| `REVIEW` | a review queue holds items, shown to its reviewers only | `REVIEW:<QUEUE>` | items waiting | none |
| `MISSING_PICTURE` | a craft that is not curated has no picture waiting or approved for its masthead, its GI record (a GI craft), one of its stages or one of its materials; the target is `slot-masthead`, `slot-record`, `stage-<id>` or `material-<id>` (`image-contributions.md`) | `MISSING_PICTURE:craft:<slug>:<target>` | 1 | `give_picture` |
| `CHECK_PICTURES` | searched pictures linked to shown facts by their words alone wait for a person's look (Picture checks, below); one task for the whole site, `HIGH`, listed when no page is asked for, never reserved with `reserve_tasks` | `CHECK_PICTURES` | links waiting | none (`check_pictures`) |
| `TRANSLATE` | a page with a monograph has passages not yet translated into a language it is offered in (Pages in other languages, below) | `TRANSLATE:<subject>:<slug>:<language>` | passages to translate | none (`preview_page`, `propose_page`) |
| `ANSWER_GAP` | readers asked about a craft or family and the answer was thin or found no cited evidence (Questions readers asked, below) | `ANSWER_GAP:<subject>:<slug>:gap-<32 hex>` | readers who asked in the last 90 days | `research_field` |

`<subject>` is `craft`, `family` or `category`. A fact with no primary field gives a key without
the field part.

**Targets** are the curation targets (`curation/limits.py`, the contract's Coverage table): a field
wants `DISCIPLINE_CLAIMS_MIN` (3) facts and a section of `SECTION_SENTENCES_MIN` (3) sentences;
every one of the 16 fields is a core field of every craft, family and category (owner, 2026-11-20:
a missing field is research, not a hole), so each field without cited facts is a `MISSING_FIELD`
task and each under 3 a `THIN_FIELD` task; quotes are 25 to 300 characters.

### What is counted

| What | How it is counted |
|---|---|
| Facts and sections per field | the field coverage (`coverage.md`): cited claims shown on the page, a craft's those about its open concepts, a category's those its dossier links (`CuratedCategoryClaim`), under the primary field and each secondary field, with the communities' claims counted for `SOCIETY` and the GI record's for `POLICY`; the `PUBLISHED` `ArticleSection` per field and its sentence count |
| One source | distinct `ClaimSource.sourceId` equal to 1 |
| Sources differ | `Claim.sourcesDiffer` |
| A source with a link, archived | a stored snapshot (`Source.snapshotKey`) or a curated `externalIds.archivedUrl` |
| A source with a link, dead | the latest `WebFetch` of the link answering 404 or 410 |
| Held facts | every cited quote `FAIL` (`services/claim_holds.held_claim`); left out of every count above, the field coverage among them: a held fact is research, not a fact the page shows. They are counted for `RESOURCE_FACT` |
| Failing facts | a `FAIL` quote, not held; counted for `CORROBORATE_FACT` |
| Rotten sources | `SourceUpkeep.failures` at least 3, no archive of any kind; counted for `FIND_ANOTHER_SOURCE`, over the facts that cite nothing else |
| Components | registered pieces (a label, not hidden, not superseded) of the craft, linked to it, or keyed to its concepts (its own, its stages', its materials'), its materials' compounds or its districts, as the library search reaches them; the needs and the kinds that meet them are below |
| Monograph form | a folder `data/monographs/<slug>` with `content.json`; a layout is a non-empty `layout` in it. Only `Kutch-Ajrakh` is in the form |

| Need | Kinds |
|---|---|
| `what-if` | `what_if`, `experiment_lab` |
| `molecules` | `molecule_3d` |
| `map` | `map_layer`, `region_story`, `timeline_map`, `supply_map`, `map_sequence` |
| `reaction-player` | `reaction_player`, `indigo_vat`, `mordant_bath`, `lost_wax`, `firing`, `dip_player` |
| `pictures` | `images`, `picture_plate`, `specimen_plate` |

A category has no `MISSING_COMPONENT` tasks: the registry keys components to crafts, concepts,
places and compounds, never to a category. A family page has its `FLAGSHIP` task instead.

Review queues and who sees them; queues are listed only without a subject filter:

| Queue | Holds | Seen by |
|---|---|---|
| `FACTS` | claims `PROPOSED` or `IN_REVIEW`, and every shown held claim | `MARK_CLAIM_LEVEL`, Professor and above |
| `TESTIMONY` | pending artisans' testimony | `REVIEW_TESTIMONY` |
| `IMAGES` | pending pictures | `REVIEW_CONTRIBUTIONS`, Admin and above |
| `COMPONENTS` | pending component proposals | `REVIEW_CONTRIBUTIONS` |
| `LAYOUTS` | pending page layout proposals | `REVIEW_CONTRIBUTIONS` |
| `STRUCTURE` | pending page structure proposals | `MARK_CLAIM_LEVEL`, Professor and above |
| `LAYERS` | pending map layer proposals (`propose_dataset` with its `layer`) | `REVIEW_CONTRIBUTIONS` |
| `STAGES` | process stages answers found, waiting to be placed in their craft's process | `MARK_CLAIM_LEVEL`, Professor and above |

### Priority and order

Priority is set per subject:

| Priority | Subjects |
|---|---|
| `HIGH` | on the owner's first list (`kalavigyan-craft-pages` skill, "Order": Bidriware, Blue Pottery of Jaipur, Kutch Bandhani, Machilipatnam Kalamkari, Madhubani, Orissa Pattachitra, Bastar Dhokra, Channapatna), or 25 or more stored answers about the craft. Every review queue is `HIGH` |
| `MEDIUM` | GI-registered (`Craft.giStatus` `GI`), curated (a `CuratedCraft` or `CuratedCategory` row), or 5 or more stored answers |
| `LOW` | every other craft and family, and every category; a family page's `FLAGSHIP` task is `HIGH` all the same, since every craft of the family borrows the flagship |

- Order (the subject's prominence): priority; then the owner's list order; GI before not; curated
  before not; then reader demand, most first; crafts, families, categories; name. Within a subject:
  healing first (re-source, corroborate, find another source; fields in vocabulary order), then
  the questions readers asked (their own priority, most askers first), then fields in vocabulary
  order, components, the flagship, page, the upgrade of a page built before the UX round,
  corroboration, links. A page that lost a fact is the first
  repair of its subject. Review queues lead the `HIGH` tasks, and picture and translation tasks
  follow the subjects' other tasks of their priority.
- **The nightly upkeep** (`services/open_work_refresh.refresh_field_work`, the `fieldWork` part of
  its report) counts every open `MISSING_FIELD` and `THIN_FIELD` task by kind and priority and ends,
  as `COMPLETED`, each live reservation of a field task that is no longer open (its field was filled
  by an import or another way). Tasks themselves are computed on every call, so they are never
  stale.

### Filters

| Filter | Takes |
|---|---|
| `craftSlug` | one craft; a family's slug is refused |
| `familySlug` | the family's page and the crafts sharing its sub-category |
| `categorySlug` | the category's page and its crafts and families |
| `field`, `kind`, `priority` | one value each |
| `limit` | 1 to 200, default 50 |

At most one of `craftSlug`, `familySlug` and `categorySlug` is given. `OpenWork {schemaVersion 1,
filters, total, reservationMinutes, tasks[]}`: `total` counts every matching task before the limit.

A task reserved by another account is left out until its reservation ends; the caller's own carry
`reservedUntil`. A `MISSING_COMPONENT` or `FLAGSHIP` task is closed while a `PENDING` or `APPROVED`
proposal names its key.

### The family flagships

Each of the nine family pages (the atlas's categories) has one flagship interactive, chosen in the
interactives skill's backlog (`kalavigyan://skills/kalavigyan-interactives/references/flagships.md`).
`research/open_work_flagship_backlog.FLAGSHIPS` holds it in code: per category slug, the family,
the mechanism, the anchor craft, the facts of its states (the candidates' rows left out) and what it
still lacks (the backlog's Missing line); a test keeps the two equal.

| State | When |
|---|---|
| **Open** | while the family page draws no registered component of kind `reaction_player`, `dip_player`, `stage_player` or `experiment_lab`: none rests on (`claimIds`) or is keyed to the concepts of the page's facts (its `CuratedCategoryClaim` claims and those its `PUBLISHED` sections cite), and none is named in its latest layout. `count` is the backlog's facts for it and `factIds` those facts; `needed` names the mechanism, the anchor and what is still lacking |
| **Completed** | by a component proposal naming it as `task_key`: of one of those kinds, delivered with its spec, and keyed to the anchor craft (a `CRAFT` subject or its `craft_slug`), sent in a bundle for the category page. Any other proposal naming it is refused with the reason |

## Pages built before the UX round (decision 0245)

A page a contributor built before the UX round of 2026-11-26 reached the site gets the renderer's
improvements but not what the round's tools make possible, so it is offered as one `UPGRADE_PAGE`
task that a contributor's AI can pick up and rebuild.

| What | Rule |
|---|---|
| Built before the round | a craft, family or category page other than Kutch Ajrakh whose latest approved `LayoutProposal` (a contributor's page, any origin) wrote its `PageLayout` before `research/page_upgrades.UPGRADE_CUTOFF`, 2026-11-26 11:21 India time (main took the round, decisions 0227 to 0234, at commit 7f841c1c). A page whose layout only the site wrote, or never approved, is not one |
| Raised once | the nightly upkeep (`nightly-upkeep.md`, step 5e) stores one `PageUpgrade` row per such page, `{subjectKind, subjectSlug, layoutVersion, lines[], raisedAt}`, unique per page and inserted with `ON CONFLICT DO NOTHING`, so a page is never raised twice; a page with no stored document waits for a later night |
| The lines | read from the page's live document by `research/page_upgrades.upgrade_lines`, in this order: rule 29's opportunities exactly as the preview words them (`page_report_drawable.opportunities` with the craft's held reactions and stages); a places map on the site's base (decision 0232) when the page holds sentences of places (`GEOGRAPHY`) and draws no `map_layer`, or for each `map_layer` whose spec names none of `frame`, `emphasis`, `routes`, `rings`, `districts`, `sequence`; a figure, a `coded_figure` among them (decision 0231), for each chapter of three cited paragraphs or more (`PROSE_RUN_MIN`) that draws no figure and that no earlier line names, since Kutch Ajrakh draws a figure in every chapter of cited prose (its market chapter, nine paragraphs beside three figures, the most prose per figure). Each line names its chapter and up to six of its facts |
| The task | `needed` names the page, its lines (or, with none, asks for the page to be read against the design critique, `design-critique/1`) and the page playbook (`kalavigyan://skills/references/playbook.md`, guide page `playbook/1`); `acceptance`: the page rebuilt in a draft, previewed with `preview_page` and proposed whole with `propose_page`; `count` the lines; priority the subject's; listed with the page tasks |
| Dropped | once an approved layout newer than the row's `layoutVersion` is written: the page is rebuilt. A layout written another way (a component swapped in place, the site's own backfill) is not a rebuild and keeps the task. While a layout proposal made at or after `raisedAt` waits for review, the task is closed, so a rebuild in review is not picked up twice; it opens again if that proposal is rejected |

## Questions readers asked (decision 0113)

What readers ask and KalaVigyan answers poorly becomes work. Nothing here calls a model.

**Each answer's verdict.** When an answer is finished (`SqlAnswerStore.finish`), each of its
sections is read for its field: its cited sentences at a fact level (`VERIFIED`, `REVIEWED` or
`PROVISIONAL`, each text once), whether its retrieval scored low, and the facts it cited. Retrieval
scores low when the section ran research and no stored fact was found, or when the stored pack was
reranked (decision 0125) and its best fact's relevance score is below `ANSWERING_RELEVANCE` (0.5:
no stored fact answers the question), or, when no fact carries a relevance score (no reranker, or
the rerank failed), its best stored fact's fused score is at most 1/61 (one over `RRF_K` + 1: the
most a fact found by one ranking alone can score, so nothing matched the question's words or
names) (`services/answer_gaps.retrieval_low`); a section reused from stored pieces is not judged on
retrieval. The store adds the cited facts holding a quote whose last check is `FAIL`.

| Verdict | When |
|---|---|
| `UNANSWERED` | no field holds a cited sentence (`NO_CITED_EVIDENCE`; every field is lacking) |
| `THIN` | a field lacks: `MISSING_FIELD` (no cited sentence), `FEW_SENTENCES` (1 or 2), `LOW_RETRIEVAL`, `FAILED_QUOTE` (it cited such a fact) |
| `ANSWERED` | no field lacks |

`AnswerVerdict {answerId (unique, cascading with the answer), craftId, verdict, fields[] (the
answer's fields, vocabulary order), lacking[], lacks[], sentences, gapId, embedding, embeddingModel,
createdAt}`. A question refused before research keeps no answer row and so no verdict; a question
about no craft keeps a verdict and never a task.

**The nightly step** (`services/answer_gap_refresh.refresh_answer_gaps`, `answerGaps` in the upkeep
report `{questions, dropped, embedded, embeddingError, joined, opened, answered, lapsed, open,
reservationsClosed}`), after the field work:

```mermaid
%%{init: {"theme":"base","fontFamily":"Inter, ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial, sans-serif","themeVariables":{"fontSize":"15px","primaryColor":"#F2E9FE","primaryTextColor":"#1E1B2E","primaryBorderColor":"#9148D2","secondaryColor":"#FAEECD","secondaryTextColor":"#1E1B2E","secondaryBorderColor":"#CD9200","tertiaryColor":"#F3F1FA","tertiaryTextColor":"#1E1B2E","tertiaryBorderColor":"#A7A3BC","mainBkg":"#F2E9FE","nodeBorder":"#9148D2","nodeTextColor":"#1E1B2E","lineColor":"#AA69E9","textColor":"#857F9E","edgeLabelBackground":"#F9F5FF","clusterBkg":"#F9F5FF","clusterBorder":"#D6B6FB","titleColor":"#762CB1"}}}%%
flowchart LR
  V["Thin and unanswered<br/>verdicts, 90 days"] --> A["Anonymised<br/>or dropped"]
  A --> E["Embedded<br/>once"]
  E --> J{"An open group<br/>within 0.15?"}
  J -->|yes| G["Joined"]
  J -->|no| N["A new group"]
  G --> C["Recounted<br/>and ranked"]
  N --> C
  C --> K{"Every field<br/>2 or more?"}
  K -->|yes| ANS["ANSWERED"]
  K -->|no| T["ANSWER_GAP<br/>task"]
  classDef accent fill:#762CB1,stroke:#5F1C93,color:#FFFFFF
  class T accent
```

1. Takes at most 500 `THIN` and `UNANSWERED` verdicts about a craft, asked within 90 days and in no
   group, oldest first, and anonymises each question (Privacy, below); a dropped question stays out.
2. Embeds each anonymised question once (`query_text`, stamped with the current embedding model)
   when its verdict holds no current vector, and an open group's question whose vector is stale; a
   failed embedding is reported as `embeddingError` and the night goes on with the stored vectors.
3. Joins each question to the nearest open group of its craft when their cosine distance is at most
   0.15, or opens a group with it; a group's question is its first asker's, anonymised.
4. Recounts every open group from its members asked within 90 days: `askers` (distinct accounts; an
   answer without an account counts once), the latest asked, `fields` (the union of the members'
   lacking fields) and `lacks`. A group no one asked within 90 days is `LAPSED`.
5. Sets its priority: `HIGH` when 5 or more asked and the latest within 30 days; `MEDIUM` when 5 or
   more asked earlier, or 2 or more with the latest within 30 days; `LOW` otherwise.
6. Checks its acceptance with one count per field, no model and no ranking
   (`services/answer_gap_checks`, decision 0122): the claims of the craft's scope (with its family
   science and the crafts merged into it, `retrieval.md`), shown in mode `HYBRID` at a fact level and
   filed under the field as their field or a secondary field (a claim with no field counts for no
   field), that match the question. A question in an English script matches by its rare words: its
   Latin terms of 3 or more characters less the craft's name and slug words (a plural `s` aside) and
   common words (`COMMON_WORDS`: the quote matcher's stop words and question words such as why, how,
   use, made); a claim matches when its English text-search vector holds 2 of them, or the only one
   (`terms_needed`). A question in another script, or one left with no rare word, matches by
   meaning: a claim whose current-model vector has a cosine similarity of at least 0.6 to the
   group's stored vector (`ANSWER_MIN_SIMILARITY`, the craft finder's semantic floor). When every
   field counts 2 or more, the group is `ANSWERED`.
7. Ends each live `ANSWER_GAP` reservation of a group no longer open: `COMPLETED` when it was
   answered, `EXPIRED` otherwise.

`AnswerGap {id, craftId, question (anonymised), language, fields[], lacks[], askers, firstAskedAt,
lastAskedAt, priority, state OPEN | ANSWERED | LAPSED, closedAt (exactly when not open), embedding,
embeddingModel}`.

**The task.** Each open group with askers is a task of its craft or family, listed after the
subject's healing tasks with its own priority: `field` the first of its fields, `count` the askers,
prompt `research_field`, `needed` `Readers asked "<question>" (<n> readers in the last 90 days, the
latest on <date>); the answer <what it lacked>. Cited facts under <fields> would answer it.`, and the
acceptance above. A fact proposed for it names its key as `task_key` when the fact is filed under one
of the gap's fields (`knowledge-writes.md`); the reservation ends `COMPLETED` once the fact passes the
gates, and the question closes itself at the nightly check.
The site lists it with the fact tasks ("Where help is wanted" on `/contributions/facts`).

**Privacy.** A task never says who asked: no account, no answer, only how many. The question is
anonymised by rules (`research/open_work_gap_privacy.anonymised`):

- Dropped whole when it asks for someone's contact (a phone, mobile, WhatsApp or contact number or
  details of or for someone, an email or address of someone, a home address, how to contact or reach
  someone), or names someone and asks about them (who is, tell me about, biography, life of, how
  old, married, lives or stays, his or her age, family, income, caste, religion, health or home);
  and when fewer than 3 words are left.
- Removed: emails (`[email]`), links (`[link]`), handles (`[name]`), phone numbers of 10 digits, or 8
  after a `+` (`[phone]`), PIN codes, house numbers and street addresses (`[address]`), the asker's
  own name after "my name is", "I am", "myself", "call me" or "मेरा नाम", a name after an honorific
  (Mr, Mrs, Ms, Miss, Dr, Shri, Sri, Smt, Kumari, Prof, Ustad, Pandit, Begum, Madam; श्री, श्रीमती,
  डॉ, कुमारी, सुश्री, उस्ताद), and two or more capitalised words in a row (a sentence's first word
  aside) unless every word is in a craft, category, family, state or district name (`[name]`).

Then, in the nightly step only, never at request time, the questions the rules kept are screened for
names (decision 0159, `services/question_names.screen_names` over `research/question_names`): the
cheapest model route (`AiTask.UNDERSTAND`) reads up to 40 questions a call, as data, and lists every
person's name each holds, a lone first name included, and whether it asks about a person. A question
about a person is dropped; each name it lists is masked (`[name]`) where the rules' text still holds
it; a name the question does not hold drops the question, since it cannot be checked. A question the
screen could not read (a failed call, a malformed reply, a key missing from it) opens no work that night
and waits, unchanged, for the next (`held` and `namesError` in the night's `answerGaps` report).

The answers stay private as before; both tables have row level security and no grants to the
public roles.

## Pages in other languages (decision 0117)

Code: `research/translation_passages.py` (a passage's texts, its hash, `TaskPassage`),
`research/translation_regions.py` (the languages a page is offered in and their priority),
`research/open_work_translation_keys.py` (`TRANSLATE`), `services/page_text_index.py` (the
passages of each page's English document, `PageTextUnit`) and `services/open_work_translations.py`
(the tasks); the translations themselves are `monograph-document.md`'s.

- **Which languages.** A craft's or family's home state (`Craft.stateOfOrigin`) gives its
  regional language among the thirteen answer languages (`STATE_LANGUAGES`, below); every page is
  also offered in Hindi, and a category in Hindi alone. A state outside the table (All India, Goa,
  the north-east but Assam and Tripura) offers Hindi alone.

  | Home state | Language |
  |---|---|
  | Gujarat | `gu` |
  | Maharashtra | `mr` |
  | West Bengal and Tripura | `bn` |
  | Assam | `as` |
  | Tamil Nadu and Puducherry | `ta` |
  | Kerala | `ml` |
  | Karnataka | `kn` |
  | Andhra Pradesh and Telangana | `te` |
  | Odisha | `or` |
  | Punjab | `pa` |
  | Jammu and Kashmir | `ur` |
  | the Hindi-speaking states | `hi` |

- **One task per page and language** with passages left, `TRANSLATE:<subject>:<slug>:<language>`.
  Its count is the passages of the page's English document (every text unit with a letter outside
  a fixed mark, the masthead title aside) that have no live translation (served or waiting) for
  their current hash. Its priority is the page's (`subject_priority`, the most read and owner's
  crafts first) in its home language and one step lower in Hindi when Hindi is not its home
  language.
- **The passages** come from `PageTextUnit`, refreshed whenever the page's English document is
  served or read for translation and its tag changed, so listing open work never builds a
  document. A listed task carries none; the task `reserve_tasks`, `my_work` and claims return
  carries up to 20 (`TASK_ITEMS_MAX`) of its open passages as `passages`, each `{key,
  sourceHash, english, texts, fixed, cited}`.
- **Taken and closed** by a page bundle's `translation` part naming the task as `task_key`
  (`preview_page` first, then `propose_page`; the site's form posts the same bundle). A part naming
  another task is refused whole. A live reservation ends `COMPLETED` once a part leaves no passage
  of the page without a live translation; until then it stays held, so the work can go on over
  several bundles.

## Picture checks (decision 0222)

A picture an answer finds by search is linked to a fact by its words (decisions 0034, 0207, 0211,
0215); nobody looks at it. `check_pictures` hands the looking to a contributor's AI client, which
sees images, at no model call or token on any answer, and every verdict is kept for every later
answer and page.

- **What waits.** A link (`MediaRefClaim`, now with its own `id`) of a searched picture (not a
  curator's pick, a field photo or a contributor's picture: `served_pictures.CHOSEN_PICTURE_PROVIDERS`
  and `FieldImage` are left out) at relevance `TEXT`, not refused, to a fact readers see, whose
  picture the site's own picture fetch reads (`sources/images/picture_files.PICTURE_HOSTS`, with
  Commons thumbnails on `thumb.wikimedia.org` read from `upload.wikimedia.org`). A picture from any
  other host (most SearXNG pictures) is not offered.
- **The batch.** `check_pictures {take}` (1 to 10, default 5) takes the links this account has not
  checked and no other account holds, those it already holds first, then the most served (the
  answers that cite the link's fact), fetches each at 330 px within 8 seconds a picture, and reserves
  each one it could read as a task of its own, `CHECK_PICTURES:<link id>`, for 2 hours, counted
  against the account's tier like any task (Reservations, below). A picture that cannot be fetched is
  left out and never reserved, never sent as a link. Each item gives the link id, the fact and its
  craft, the picture's title, caption (alt text), credit and page, how many answers cite the fact,
  and the reservation's end; the picture itself is image content after the result.
- **A verdict.** `check_pictures {verdicts[{link_id, verdict shows | does_not_show, reason}]}` (at
  most 10, a reason of 12 to 300 characters saying what the picture shows) is recorded before any
  batch is taken. One account checks a link once (a partial unique index on `PictureCheck(linkId,
  userId)` where not `ruling`); a link another account holds, or one an Admin decided, is refused;
  each verdict counts against the account's 60 `picture checks` an hour (`core/rate_limit`). The
  verdict ends the account's reservation of the link (`COMPLETED`).
- **Trust, both ways** (`research/picture_checks.checked_state`, from every verdict of the link in
  order). A `does_not_show` stops the link being served at once (`MediaRefClaim.refusedAt`); the
  picture and its other links are untouched. A `shows` marks the link `VISION` only from an account
  whose contributions publish at once (`trust_tiers.publishes_at_once` with the agent switch, kept
  as `PictureCheck.trusted`) or with a second agreeing `shows` from another account; otherwise it
  waits. A link holding both a `shows` and a `does_not_show` stays hidden and waits in the review
  queue's `PICTURE_CHECKS` kind for an Admin (`review-queue.md`). An Admin's approve or reject is a
  `ruling` verdict that decides the link and closes it to further checks; the latest ruling holds.
- **Served.** `served_pictures.served_picture` drops a refused link, so answers, the zoom story and
  uncurated craft pages stop showing it beside that fact; in an answer's pictures a picture a person
  saw (`VISION`) or chose (a curator's pick, a field photo) comes before one chosen by its words
  alone. The craft page stamp counts refusals and `VISION` links, so a stored
  page is rebuilt, and a verdict that hides or marks a link refreshes the pages of its fact.
- **Kept.** `PictureCheck {id, linkId, userId (set null when the account goes), verdict, reason,
  ruling, trusted, createdAt}`: every verdict, never edited or deleted; an Admin's ruling also writes
  `review.picture_check_approved` or `review.picture_check_rejected` to the audit log.
- **Left.** Pictures found for a new answer are unchecked until a client checks them; a stored
  answer keeps the pictures it was given.

## Reservations (`TaskReservation`)

- A claim reserves an open task for 2 hours; claiming it again renews it from now. The key must
  name a task open now (computed for its subject) and not closed by a proposal; a review queue is
  never reserved. How many live reservations one account holds at once is set by its trust tier
  (`knowledge-writes.md`, Trust tiers: `NEW` 5, `ESTABLISHED` 10, `PROVEN` 20; Professors and above
  20); the refusal names the tier. The reservation length (2 hours) and renewal are unchanged.
- MCP `reserve_tasks {claim?, release?}` (decision 0111, in place of `claim_task`, `claim_tasks` and
  `release_task`) first gives back each key of `release`, then claims up to 10 keys of `claim`, each
  in its own savepoint (`task_reservations.claim_tasks`): a key taken, closed or over the cap, or a
  release of a task the caller does not hold, is refused with its reason and the rest go on
  (`ReservedTasks {schemaVersion 1, held[TaskHold], released[TaskHold], refused[{taskKey, problem}],
  tier, holding, holdingMax, message, notices[]}`). The site's routes keep one key a call.
- A live reservation of another account refuses the claim with its end. An expired one is ended
  (`EXPIRED`, at its expiry) by the next claim, and the task returns to the list by itself.
- A release ends the caller's own reservation (`RELEASED`, or `EXPIRED` once past its time).
- One live reservation per key: a partial unique index on `taskKey` where `endedAt` is null.
  `userId` is kept for the reservation only and never shown to another account.

A proposal that names a task ends the proposer's reservation:

| The proposal | The task it names | Its reservation |
|---|---|---|
| A component proposal | its `task_key` | `COMPLETED` |
| A proposed fact (MCP `propose_facts`, a fact part of `propose_page`, or `POST /api/knowledge/facts`) | a field, corroboration or question task, as its `taskKey` | `COMPLETED` once the fact passes the gates (published or waiting for review); given back (`RELEASED`) when the fact is refused, so the task returns to the list (`knowledge-writes.md`). The `research_field` prompt asks the agent to pass it |
| A `propose_source` | a `RESOURCE_FACT`, `CORROBORATE_FACT`, `FIND_ANOTHER_SOURCE`, `SECOND_SOURCE` or `DEAD_SOURCE` task | `COMPLETED` when its quotes pass, given back when they refuse; the task must be open and list the fact (or one of its sources, for `DEAD_SOURCE`), or list more than it shows (`knowledge-writes.md`, Source proposals) |
| A `propose_structure` (or `POST /api/knowledge/structure`) | a field or corroboration task of its page and field | `COMPLETED` once its checks pass, given back when they refuse (`knowledge-writes.md`, Structure proposals) |

## Component proposals (`ComponentProposal`)

| Argument | Holds |
|---|---|
| `label` | `<craft-or-shared>/<field>/<name>`, the registry's pattern |
| `title` | the component's title |
| `description` | 40 to 600 characters, written for a model |
| `kind` | a piece kind |
| `field`, `fields[]` | its field and fields |
| `craft_slug?` | the owning craft; none for a shared component, except that a replacement without it keeps the owner of what it replaces (Withdrawn, replaced, borrowed and held, below) |
| `subjects[{kind, key}]` | 1 to 20: a craft by slug, a concept or compound by id, a place by `lgd:<code>` or `basin:<id>` |
| `considered_labels[]` | registered labels only |
| `extends?` with `extension` | `SUBJECT_LINK` keeps the extended label; `VARIANT` takes a new one |
| `replaces?` | a registered component it takes the place of (Withdrawn, replaced, borrowed and held, below); a label of its own, never with `SUBJECT_LINK`; a delivery under a registered label without `replaces` is that component's next version (below) |
| `task_key?` | the task it completes (the checks, below) |
| `spec` | the delivery: the kind's spec data, any of the 25 contributable kinds, authored or declared (a `timeline_map` declared only) |
| `units` | the delivery's units, `{u0001: {text, claimIds}}` |

The delivery, `spec` and `units`, is required on MCP except for a `SUBJECT_LINK`, which carries none
(`component-specs-general.md`).

- Checks, failing with a sentence the agent can act on: a `task_key` names a `MISSING_COMPONENT`
  task whose need the proposal's kind meets and whose craft the proposal is keyed to, or a
  `FLAGSHIP` task the delivered proposal meets (The family flagships, above), so a proposal never
  closes another task; every considered or extended label is registered; every subject exists
  (a concept must be open); no live proposal holds the label (a subject link excepted, and a
  concurrent duplicate is refused by the partial unique index on `label`), or, for a component's
  next version, no other version of it waits (`ComponentProposal_label_version_waiting_key`).
- **The library search**: `component_library.library_components` on the title and description, and
  for the owning craft and each craft subject with the proposal's kind, plus the registered piece
  holding the same label and, for a delivered proposal, every registered piece of its kind that
  cites one of its facts or draws from its dataset (`component_library.showing_components`).
- **A close match** is the same label (never the component a new version improves), or a component
  that shows the same thing (decision 0254,
  `research/component_showing.py`). What a component shows is its data, the dataset it draws from
  (`spec.dataset.code`) and the cells of it it draws (each point's, place's or row's `cell`, whose
  column is the variable and its unit), and the facts its units cite (a registered piece's
  `claimIds`). Two components of one kind show the same thing when both draw from one dataset and
  share 80 % of the cells they draw or more (both drawing none counts as sharing them), or, when
  either draws from none, when 80 % or more of their facts are shared (shared over all). A place,
  concept or compound both are keyed to is never a match on its own, and the words of a delivered
  proposal are not compared: two figures of one district that show different things both pass.
  A proposal without a spec shows nothing yet, so its words are compared: the same kind with titles
  sharing half their content words or more, or a title and description sharing 60 % of their
  content words or more (words of three letters or more, common words dropped, overlap as shared
  over all). The extended or replaced component is never its own match.
- A close match returns `{outcome REFUSED, matches[{component, reasons[]}], waysOn[2]}` and stores
  nothing. The two ways on: place the existing component by its label, or propose an extension (a
  new subject link or a variant). Never a copy.
- A delivery is then checked (`component-specs-general.md`, The checks): the spec against its
  kind's model, its units against the spec, every cited fact stored and shown, every number a unit
  states in its facts. A refusal names every problem in one sentence and stores nothing.
- Otherwise it is stored: `PENDING` for review by an Admin, or `APPROVED` at once when the account
  is a Professor, Admin or Master Admin (decision 0101 item 12, the role read from the signed-in
  account). The proposer is kept in `proposerId` for moderation only and never shown (item 13).
- **Approval registers it** (no builder step): a delivered component becomes a `KnowledgePiece` of
  the library that every page it applies to draws from its spec, and a `SUBJECT_LINK` keys the
  registered component to its new subjects; approved at once means registered at once. A proposal
  without a spec (the site's form) is approved for a builder as before.
- A label kept by a withdrawn, hidden or replaced component (`KnowledgePiece_label_key` holds every
  label) is refused at once with that reason; the new one takes a label of its own.

## Withdrawn, replaced, borrowed and held (decision 0193)

- **Who may retire a component.** At once, its own proposer (the `ComponentProposal` its piece's
  `payload.proposalId` names) or an Admin (`REVIEW_CONTRIBUTIONS`, `component_retirers.may_retire`).
  A live steward of its owning craft (`component_retirers.stewards_piece`), since anyone may adopt a
  craft, only asks: its withdrawal of a component it did not propose, or of a curated one, is staged
  for an Admin to confirm, and its replacement waits for review (decision 0212). Anyone else is
  refused (`Refused`, `not_yours`). `component_withdrawals.retirement_waits` is the one rule every
  path asks.
- **Withdrawing** takes a registered component off every page that places it and keeps it in the
  record: the piece is hidden (`hiddenAt`, `hiddenById`), a proposer's own approved proposal moves to
  `WITHDRAWN`, and `component.removed` is audited with the label, the reason and the proposal. On the
  site it is Withdraw on Your components (`contribution-screens.md`); over MCP it is a bundle's or a
  draft's `withdrawals[{label, reason?}]` part (Pages delivered whole, below). The pages it applied to
  are refreshed (`component_lifecycle.piece_owners`). A withdrawal names a component of the bundle's
  own page: one its page draws (`component_library_applies.applies_on`) for a craft or a family, one
  whose withdrawal refreshes the category's page for a category; any other is refused, naming the
  page.
- **A steward's withdrawal is asked for.** For a steward it stores a one-item `StagedReview`
  (`staged_reviews.stage_request`: `COMPONENTS remove` off every page, the steward as proposer,
  `clientName` `propose_page over MCP` or `the site's page proposal`, expiring in 3 days) that an
  Admin confirms on the Review page (`review-queue.md`, Staged over MCP), and the part answers
  `ACCEPTED`, `status STAGED`, no id, the component still on its pages. It needs a reason of 12 to
  500 characters, checked when the draft takes it and in the preview too; the same request already
  waiting is refused. Nothing changes until the Admin confirms, and nothing changes when the batch
  expires.
- **Replacing** is a new proposal naming the old label in `replaces`; the proposer must be one who may
  retire the old one, and the old one is never the new one's close match. A steward's replacement is
  stored `PENDING` for an Admin's review even from a Professor. When the new one is
  registered (an Admin's approval, or at once for a reviewer's own), the same change supersedes the
  old piece (`supersededById`) and writes each page layout naming it again with the new label in its
  place (`component_layout_swaps`, a new version each, `PAGE_LAYOUT_WRITTEN`), audited
  `component.replaced`. An old one gone meanwhile leaves nothing to retire. A replacement without a
  `craft_slug` keeps the owner of the component it replaces; a label under `shared/` stays shared,
  and the replacement of a shared component in a craft page's bundle takes that page
  (`component_versions.proposal_owner`, decision 0256). Registered at once inside a page's bundle,
  a replacement leaves that page's layout to the bundle (Pages delivered whole, below).
- **A new version** of a registered component is delivered under its own label, without `replaces`,
  by the component's proposer (of the proposal it draws, or of its first) or an Admin; anyone
  else, a steward included, is refused, naming who may (`component_versions.version_target`). It
  keeps the component's kind, replaces nothing else and needs a delivered component (a curated
  one is improved by a replacement); it is stored with `versionOf` and the component's owner,
  approved at once or reviewed by the usual rule, one waiting at a time. Registering it updates the
  piece in place (its payload, facts, sources, title, description and fields; its label, owner,
  subjects, unlinks and layout places stay), so every page that draws it draws the new version at
  its next refresh. The old version stays in the record: its proposal with its spec and units,
  and an audited `component.versioned` whose `before` holds the content it replaced (decision 0256).
- **Taken off one page.** An Admin's staged removal (`review-queue.md`, Staged over MCP) takes a
  component off every page as a withdrawal does, or off the one page it names: a
  `KnowledgePieceUnlink` row (the piece and a craft or a category) that `applies_to` and a category
  page's pieces leave out, so every other page keeps drawing it; the same `take_off_pages` runs both
  and audits `component.removed` with the page. The row is a term of its page's stamp (the craft's,
  or the category's document terms), so the page's stored copy is rebuilt without the component,
  and the removal drops the kept versions of that one page, as a withdrawal drops those of every
  page it names whose copies place the component (decisions 0213 and 0219).
- **A borrowed component that cannot pass** is refused before it is proposed. Placing one means a
  `SUBJECT_LINK` part extending it, or a layout entry naming a library label that is not one of the
  bundle's own new components. A component is borrowed when another craft owns it or it is shared
  (on a category's page, every component is). It is refused when its units' facts
  (`KnowledgePiece.claimIds`) include any the page does not hold (`page_held_facts.held_claims`: a
  craft's claim scope with its family's science, merged crafts and linked shared concepts, and the
  facts its published sections cite; a category's curated facts, family science, sections and the
  facts of the crafts on its shelves, decision 0249), with one sentence naming every such fact and
  the way on: build the page's own component of that kind on its own facts. A shared component keyed
  to a place (`KnowledgePieceSubject.placeKey`) whose place binding meets a craft's own districts or
  states is held by that craft's page whatever it cites (`component_places_held.held_by_place`).
  `edit_draft` refuses the addition, and `preview_page` and `propose_page` refuse that part
  (`borrowed_placements.borrowed_problem`); the published page draws a borrowed component by the
  same rule (`monograph_generated_parts.held_rows`). One whose facts the page holds is placed as
  before, and the preview now draws a held link (the registered component, where the page will draw
  it).
- **A whole page waits for one confirmation** when the account's proposals reach readers at once
  (`trust_tiers.publishes_at_once`: the very placement a fact of this account would get from the
  agent switch, so a Professor or above, a `PROVEN` account, or an `ESTABLISHED` one under `AUTO`).
  `propose_page` over MCP with a draft or a bundle of more than one part then proposes nothing: it
  stores a `PageHold` (the bundle, the draft and its version, the client, the draft's live preview,
  the account's latest live design critique of the page as `critique`, decision 0245, `WAITING` for 3
  days, one waiting hold per account and page) and answers
  `PageProposalResult {accepted 0, refused 0, parts [], held {id, confirmUrl, expiresAt}}` with a
  `nextStep` to give the person the link `<site>/contributions/pages/<id>`. Placements that cannot
  pass are refused first and nothing is held. Signed in to the same account, the person reads it
  (`GET /api/knowledge/pages/held/{id}`, `PageHoldView`, whose `critique` the page draws as the
  agent's design critique under the hold's parts, `components/review/AgentCritique.tsx`) and presses
  Confirm once (`POST .../decision {decision CONFIRM}`): the bundle runs then, exactly as
  `propose_page` runs it with the agent's origin, the hold's critique goes onto the layout it
  proposes (`page_critique.carry_critique`; the preview it came from may have expired by then), the
  hold keeps the result, and the draft, unchanged since, is marked submitted;
  `DISCARD` proposes nothing. Audited `page.held`, `page.hold_confirmed` and `page.hold_discarded`.
  Facts, single parts and an account whose parts wait for review are proposed at once as before.

## MCP

| Tool | Group | Scope | Hints | Returns |
|---|---|---|---|---|
| `list_open_work` | work | read | read-only | `OpenWork` |
| `my_work` | work | contribute | read-only (records what a steward has seen) | `MyWork {schemaVersion 1, tier, holding, holdingMax, reservationMinutes, claimed[{taskKey, reservedUntil, task (OpenTask, or null once closed)}], completed[{taskKey, ending COMPLETED, endedAt}] (the last 30 days, at most 50), outcomes[ProposalTicket] (the latest 20), reviews[{proposalId, subject, action, scope, chapter?, label?, note, decidedAt, outcomes}] (the latest 10 decisions on its page proposals of the last 30 days, each with the reviewer's note and each part's outcome, `review-queue.md`, Page proposals; decision 0236), crafts[StewardPackage], craftsMax, message}` |
| `reserve_tasks` | work | contribute | writes | `ReservedTasks` (Reservations, above) |
| `check_pictures` | pictures | contribute | writes, open-world (the pictures it fetches) | `ChecksReply {schemaVersion 1, recorded[{linkId, state SEEN \| WAITING \| HIDDEN \| IN_REVIEW, refused}], pictures[{position, linkId, factId, fact, craft, title, caption, credit, pageUrl, served, reservedUntil}], skipped, holding, holdingMax, message}` with each picture as image content (Picture checks, above) |
| `steward_craft` | work | contribute | writes | `StewardReply {schemaVersion 1, craftSlug, adopted, message, package: StewardPackage or null}` |
| `get_proposal` | work | contribute | read-only | `FollowedProposal`: a fact's `ProposalTicket` or a section's `SectionTicket`, by `kind` (`knowledge-writes.md`, Section proposals; decision 0251) |
| `propose_source` | proposing | contribute | writes | `SourceProposalReply {schemaVersion, outcome, claimId, quotesAdded, held, gates, message}` |
| `edit_draft` | pages | contribute | writes | `DraftView` (below) with `notices` and, when the call adds components, `guide` (`HandedGuide`, Guide pages below) |
| `preview_page` | pages | contribute | read-only (a preview, never a proposal; the dispatch keeps the preview it records) | `PagePreviewResult {schemaVersion, subject, pageUrl, previewUrl, expiresAt, chapters[], components, sources, parts[], message}` with `draftId`, `report` (`PageReport`, below), `nextStep` (the playbook's step 9: fix each failed rule, read the pictures against the designer's rubric and preview again with the notes as `critique`, then propose, with the server's notes when `read_pictures` asked for them; decisions 0230 and 0237), `notices` and, when a rule fails, `guide` (the checklist page of each failed rule), and the rendered pictures as image content (the first screen at 390 and 1440 px and each chapter, Drawn as a reader sees it, below); `_meta.ui` names `ui://kalavigyan/page-preview.html` |
| `propose_page` | pages | contribute | writes | `PageProposalResult {schemaVersion, subject, pageUrl, accepted, refused, parts[], message, held?}` with `draftId`, `nextStep` and `notices`; a component part's report carries its close `matches` and `waysOn`; `held {id, confirmUrl, expiresAt}` when the page waits for one confirmation |
| `compose_component` | pages | contribute | read-only, open-world (PubChem's conformer, kept in the bucket) | `ComposeReply {craft, kind (null when none was named), composed, components[{proposal, cites}], missing[], leftOut[], message, nextStep, notices, guide}` (`guide`: the storyboard's pages), each component in the snake_case `edit_draft`'s add takes (decision 0198); with no kind, every kind at once, `missing` and `leftOut` each prefixed with its kind (decision 0229) |
| `supply_source` | sources | contribute | writes | `SuppliedSourceReply` with `draftId` and `notices` (`knowledge-writes.md`, Supplied sources) |
| `search_sources` | sources | contribute (read for pictures alone) | read-only, open-world | `SourceSearch` (`knowledge-api.md`, Source tools) |
| `read_source` | sources | contribute | read-only, open-world | `SourceReading` |
| `lookup` | sources | read | read-only, open-world | `LookupReply` |

The page, draft and source tools need an account of Researcher or above (`PROPOSE_KNOWLEDGE`), but
`lookup` and a pictures-only search, which anyone may call.

- A write tool's changes are committed by the dispatch when it succeeds and rolled back when it
  refuses (`InvalidInput` or `Refused`, both a tool result with `isError`); a read-only tool that
  records its own bookkeeping (`Tool.records`: `my_work` the steward's last look, `preview_page` the
  preview row and a draft's last preview) is committed the same way.
- **Merged in decision 0111.** `my_work` is `my_tasks` and `my_crafts` in one view (a Student holds
  only its tasks); `reserve_tasks` is `claim_task`, `claim_tasks` and `release_task`; `steward_craft
  {craft_slug, action adopt | drop}` is `adopt_craft` and `drop_craft`; `edit_draft` is
  `create_draft`, `add_to_draft`, `remove_from_draft` and `get_draft`; `preview_page` and
  `propose_page` take a `bundle` or a `draft_id` and are `preview_draft` and `submit_draft` too, and
  `propose_page` with one part alone is `propose_component` and `propose_layout`. Every allowance,
  check and message of the old tools is kept.
- **A craft's own interactive** (decision 0198). `compose_component {craft, kind, about? {stage |
  reaction | material | compound}}` reads the craft's curated page, the facts it owns that readers
  see as facts, its stage names and the materials each uses, the balance the server checked for each
  reaction, the compounds of its materials and the depicted colours recorded for them, and builds
  `reaction_player` (two reactions or more, in the order of their stages, an equation only where
  the server balanced one), `dip_player` (two bath stages or more with their colour after, each in
  the depicted colour recorded with the fact that states it or of the dye, mordant or resist that
  gives it, a colour no token depicts outlined and named in words), `molecule_3d` (up to two
  compounds of its materials, from PubChem's 3D conformer through `ConformerCache`, of the elements
  the design colours, decision 0202)
  or `experiment_lab` with a `choice_toggle` for each of two or three materials with a stated
  alternative. Every unit cites only those facts. With too little it composes nothing and
  `missing` names each fact or structure item to propose; what it composed without is `leftOut`.
  The result is placed with `edit_draft`'s add as it is; nothing is stored. With no `kind` (and no
  `about`) one call composes every kind of the registry, `COMPOSED_KINDS` with `COMPOSERS` in
  `services/compose_components.py` (`compose_every_kind`), so a kind added there joins it at once; a
  kind the server cannot make here (no media store or PubChem for a molecule) is missing with the
  reason, never an error. It is a shortcut beside the figures a contributor writes, never the path a
  page must take (decision 0229).
- Review queues reach `list_open_work` only on a connection holding the review scope, and then by
  the account's role.
- `initialize` declares `tools`, `prompts` (`listChanged` false) and `resources` (`subscribe` and
  `listChanged` false).
- The server's `instructions` say where to start (a page's brief, `get_page` with `parts: ["brief"]`,
  then `get_facts` with `ids` for the facts to cite, as playbook step 1 does, decision 0240), name
  the tools in the order of the work, say that the tools hand the guide over page by page as the
  agent works and that `get_page` with `guide` reads any other page (`contents/1` lists them), and
  name the groups, the index and, once for every tool, the data note (`api/mcp_protocol.py`,
  decision 0203).

### Protocol 2026-07-28: skills, tasks, questions and files (decision 0235)

A client that speaks protocol 2026-07-28 (`knowledge-api.md`, The 2026-07-28 protocol) reaches four
things more; a client on the 2025-11-25 handshake reaches everything above exactly as before.

- **Skills** (`io.modelcontextprotocol/skills`, `api/mcp_skills.py`). `skills/list` gives five
  skills, each `{uri, frontmatter, resources[{uri, digest sha256:<hex>, size}]}` computed from the
  bytes served, and `skills/get {uri}` one of them (an unknown uri is `-32602`):
  `skill://kalavigyan-contributor/SKILL.md` with the eight references as `references/<name>.md`
  (the playbook and the cookbook among them), `skill://kalavigyan-design/SKILL.md` with
  `references/SYSTEM.md`, `skill://kalavigyan-interactives/SKILL.md` with its two references,
  `skill://kalavigyan-datasets/SKILL.md`, and `skill://kalavigyan-ajrakh/SKILL.md` (frontmatter, the
  bar and the list of chapters) with each worked chapter as `chapters/<chapter>.md`. Each file is
  read with `resources/read` at its `skill://` uri and is the very text of its resource or guide
  (one source: the same function reads both). A skill's frontmatter is plain `key: value` lines a
  YAML reader reads the same, its name its folder and its description at most 1,024 characters; the
  contributor's and Ajrakh's tell an agent to load them whenever someone asks to build or deepen a
  page, propose facts or deliver a figure.
- **Tasks** (`io.modelcontextprotocol/tasks`, `api/mcp_tasks.py`). `ask`, `search_sources`,
  `read_source`, `edit_draft`, `preview_page`, `propose_page`, `compose_component` and
  `give_pictures` (`mcp_tools.LONG_RUNNING`) answer a signed-in client that declares the extension
  with a task: `{resultType task, taskId, status working, statusMessage, createdAt, lastUpdatedAt,
  ttlMs 5400000, pollIntervalMs 2000}`. `tasks/get {taskId}` gives it again with `result` (the tool's
  own result, a refusal included as `isError`) once `completed`, or `error -32603` once `failed`;
  `tasks/update` is acknowledged (no task asks anything once it runs); `tasks/cancel` cancels it.
  Only the account that started a task reads it; an account holds at most 32 unexpired tasks and the
  server 2,000, past which the call is answered whole. A task is kept in the database (`McpTask`,
  `services/mcp_task_store.py`, decision 0241), so any process reads it and a deploy does not lose
  it: a task that finished before a restart is read as it ended, and one still running when its
  process stopped is `failed` with `error -32603` and the message "The server restarted or stopped
  while this task ran, so it never finished; call the tool again." (at once when the process stops
  in order, or once its heartbeat, written every 30 seconds, has been silent for 2 minutes).
  `tasks/get` answers `-32602` for a task that is not the account's or has expired, and the nightly
  upkeep deletes expired ones. A client without the extension gets the answer itself.
- **Questions to the person** (form elicitation, `api/mcp_questions.py`). Through an
  `input_required` result and a signed `requestState` (`api/mcp_state.py`), and only to a client that
  declares form elicitation, three tools ask what is the person's to decide, and nothing else:
  `edit_draft` with neither `subject` nor `draft_id` asks which craft (by name, matched as
  `find_crafts` does) and what they want to contribute (a whole page, facts, figures, pictures or a
  source only they can open), and its reply's first notice names the choice; `propose_page` sending a
  whole page asks to send it now, showing the page, its parts and the draft's private preview link
  with its expiry (or that it has none); `supply_source` with no passages, text, upload or file asks
  for the source's words and where they stand. A decline sends nothing and opens nothing. A client
  without form elicitation is answered as before (`edit_draft` names the page "one of them",
  `supply_source` takes its words "one way"). One admin tool asks after it runs (decision 0243):
  `stage_reviews`, once it has stored a batch, asks the Admin whose AI staged it to confirm all, some
  or none of it, saying what each item will do; only the person's answer in the form confirms, and
  what is left waits on the Review page (`review-queue.md`, Confirmed in the person's client).
- **Files** (`io.modelcontextprotocol/files`, the experimental extension, `api/mcp_files.py`), on
  while `MCP_FILE_UPLOADS_ENABLED` is true. To a client that declares `upload`, `tools/list` adds
  `supply_source.file` (a PDF or text file, 20 MB), `give_pictures.files` (one photograph for each
  picture that sets `upload true`, in order, 10 MB each, with the call's `declaration` and
  `confirmation`) and `propose_dataset.file` (the CSV, `.xlsx` workbook or GeoJSON whose `sha256` the
  record gives, 5 MB); other clients see today's arguments. The first call checks everything the
  bytes are not needed for, makes the same single-use slot as `upload` does and answers
  `upload_required` with the slot's url on the API origin (`PUT`, `Content-Type:
  application/octet-stream`, `credentials omit`) and its expiry, 75 minutes for each slot of a call
  that sends several photographs and 30 minutes for a single file (decision 0241), and a
  `requestState` that ends 30 minutes after the last slot. The bytes are scanned for malware before
  anything reads them, then pass the slot's own checks (size, type, the PDF's text, the picture's
  screens and declaration, the table and its SHA-256); a found signature is refused by name and a
  scanner that does not answer refuses the upload, leaving the slot open. The retry with the same
  arguments and that `requestState` answers the tool's result once the record is filled, or a
  refusal saying the file has not arrived. A file from a client that did not declare `upload` is
  `-32021`; bytes inside the call, an empty file, a repeated id, a type or size the tool does not
  take are refusals naming the reason.

### Prompts

`prompts/list` and `prompts/get` (`api/mcp_prompts.py`, steps in `api/mcp_prompt_steps.py`) give
seven prompts. The method sections of the contributor skill are Proposals and their progress, Finding
and reading sources and Never:

| Prompt | Arguments | Sections of the contributor skill | References, whole (`Prompt.references`) |
|---|---|---|---|
| `research_field` | `craft_slug`, `field` | the method's three | sources, quotes, fields and the page checklist |
| `write_section` | `craft_slug`, `field` | the method's three and Writing a section | the same four |
| `propose_component` | `craft_slug`, `need?` | the method's three, Components and Pages | the four and components |
| `deliver_page` (round 7) | `subject_kind`, `slug` | the method's three, Structure and sources, Components, Pages and Pictures | the four and components |
| `give_picture` (round 7), the prompt of `MISSING_PICTURE` tasks | `craft_slug` | Pictures, Finding and reading sources and Never | none |
| `deliver_dataset` (round 7) | `craft_slug`, `kind?` (one of the declared kinds but `drawing`) | the method's three, Components and Pages | the four, components and datasets |
| `curate_page` (decision 0110) | `subject_kind?`, `slug?` | Never only (decision 0203) | none whole but the one-page playbook: the page playbook and the Kutch Ajrakh bar as guide pages (`Prompt.guide`, decision 0230) |

- Each of the first six returns one user message: the task, the steps naming the tools in order
  (`list_open_work`, `reserve_tasks`, `get_facts` and `get_page`, `list_components` first for a
  component, the source steps (`search_sources`, then `lookup`, `read_source` for the text the gates
  will read and with `quotes` on every quote, with the agent's own search where they find nothing;
  `write_section`, `propose_component` and `deliver_dataset` name the same tools in their own steps,
  `write_section` ending on `preview_page` with a bundle holding the field's section and
  `propose_page` with it (decision 0250),
  and `give_picture` ends on `search_sources` with kinds pictures for open pictures given by their
  `page_url` with `give_pictures`),
  `propose_facts` with idempotency keys and the claimed task as `task_key`, then `get_proposal` or
  `my_work` for the outcome; a component or page is built finished and seen with `preview_page`
  before `propose_page`; a picture is given with `give_pictures` only after the person confirms the
  declaration in their own words), the sections and the references above. A wrong prompt or
  argument is `-32602`.
- `curate_page {subject_kind?, slug?}` (decision 0110, `api/mcp_prompt_curate.py`) walks the whole
  job of one page in order: pick the page (`my_work`, `list_open_work`, `steward_craft`) or read the
  named one (`get_page`, `list_open_work`), claim its tasks, derive its lists (`get_page`,
  `get_facts`) and open the draft with them (`edit_draft`), research with the agent's own reach and
  the sources tools (`search_sources`, its pictures too, and `lookup`), read and check every quote
  (`read_source`, `supply_source` for a source only the agent can read, `read_source`'s quotes and
  archive), `propose_facts` in batches, then structure, components and dataset figures and the
  layout in `edit_draft`'s add, pictures with `give_pictures` and `edit_draft`, `preview_page` with
  the draft and fix against the report until no fixable failure is left, `propose_page` with the
  draft once, follow with `get_proposal`, `my_work` and `edit_draft` by its id, and what to do when
  each gate refuses. Since decision 0203 it carries no skill section but Never and no reference
  whole: under "The guide, page by page" it says which tool hands which page and carries the page
  playbook (`playbook/1`, decision 0230) and the Kutch Ajrakh bar (`bar/1`), each headed by where
  it sits; its components step designs the page's own figures, Ajrakh read for the thinking.

### Resources

`resources/list` and `resources/read` give these; an unknown uri is `-32002` (`-32602` on protocol
2026-07-28).

| Resource | Uri | Type |
|---|---|---|
| The index (round 7: every tool, prompt and resource with one line each) | `kalavigyan://index.md` | `text/markdown` |
| The contributor skill | `kalavigyan://skills/kalavigyan-contributor/SKILL.md` | `text/markdown` |
| The datasets skill | `kalavigyan://skills/kalavigyan-datasets/SKILL.md` | `text/markdown` |
| The interactives skill and its two references (`skill_library.SKILL_FILES`) | `kalavigyan://skills/kalavigyan-interactives/SKILL.md`, `.../references/flagships.md` and `.../references/storyboard.md` | `text/markdown` |
| The nine references | `kalavigyan://skills/references/<name>.md` (`playbook`, `cookbook`, `page-checklist`, `design-critique`, `sources`, `quotes`, `fields`, `components`, `datasets`) | `text/markdown` |
| The design skill and the whole design system (decision 0230), each the same text as `.claude/skills/kalavigyan-design` | `kalavigyan://skills/kalavigyan-design/SKILL.md` and `.../references/SYSTEM.md` | `text/markdown` |
| The five contracts a contributor's client follows (round 7), each the same text as `docs/contracts/<name>.md` | `kalavigyan://contracts/<name>.md` (`knowledge-writes`, `open-work`, `component-specs-general`, `image-contributions`, `mcp-ask-and-upload`) | `text/markdown` |
| The design tokens | `kalavigyan://design/tokens.json` | `application/json` |
| The answer kit and view | `kalavigyan://design/answer-kit.md` and `ui://kalavigyan/answer.html` | `text/markdown`; `text/html;profile=mcp-app` |
| The page preview view | `ui://kalavigyan/page-preview.html` | `text/html;profile=mcp-app` |
| The page review view, for `review_queue` (Admins; `review-queue.md`, Page proposals) | `ui://kalavigyan/page-review.html` | `text/html;profile=mcp-app` |
| Each kind's spec schema (decision 0111) | `kalavigyan://components/{kind}.schema.json` | `application/schema+json` |
| A page of a guide (decision 0203), from the template only | `kalavigyan://guides/{topic}/{page}` | `text/markdown` |

- The page preview view is `data/design/page-preview-view.html` through `data/page_preview_view.py`:
  one self-contained page, `default-src 'none'` and its one script allowed by hash, the four themes'
  colours and the status colours inlined from `tokens.json`, every text set as text, `https` links
  opened through `ui/open-link`; it draws a `preview_page` result: the private link, the rules failed
  first with their evidence, what the craft's facts could show, the agent's design critique (or the
  ask for one) and the server's read when asked, coverage by field, figures, sources by grade,
  pictures by licence, one quiet line of the page's counts beside Kutch Ajrakh's and each part's
  outcome. Each card starts as one line (the page's name, its counts passed, failed and yours to
  judge, the count of design notes to judge when there is a critique or a read, Open the private
  preview and Show the full preview) and minimises back to it, Escape included, telling the host
  its height at every change (decisions 0229 and 0237).
- `resources/templates/list` gives `kalavigyan://components/{kind}.schema.json`, and every kind a
  contributor may deliver is also listed as its own resource (`api/mcp_component_schemas.py`): the
  JSON schema of the kind's spec, the model the server checks a delivered spec with. It gives
  `kalavigyan://guides/{topic}/{page}` second (Guide pages, below); the pages are read from the
  template and not listed one by one.

### Guide pages (decision 0203)

A client such as Claude.ai shows its model the instructions, the tool descriptions and the tools'
results, never a resource the model did not choose to open, so the guide travels in the results and
the instructions. The tool descriptions only describe (decision 0247): they name no guide page, no
other tool and no order of calls, so a page's place in the playbook is the playbook's and the
results' `nextStep`, never a description's.

- **The guides.** Every `text/markdown` resource but the index (the contributor skill, the datasets
  and interactives skills and their references, the design skill and SYSTEM.md, the eight
  references, the five contracts, the answer kit and the drawing guide) is a guide named by its file
  in lower case (`playbook`, `cookbook`, `page-checklist`, `components`, `storyboard`, `drawing`,
  `open-work`, `kalavigyan-contributor`, `kalavigyan-design`, `system`), beside those made by the
  server: `bar`, Kutch Ajrakh's pictures, figures, interactives and maps chapter by chapter with its
  link and the worked chapters' addresses; `contents`, every page of every other guide with the
  sections it holds (`api/mcp_guides.py`); one worked guide for each of Ajrakh's chapters,
  `ajrakh-<chapter>` (decision 0230, `research/bar_references.py`), read from its live document:
  the chapter in order (each text unit by id and tag, each component by label and kind), then each
  component's kind, field, anchor, title, description, place (its entry, the sentence before and
  after), units and spec, texts past 160 characters, lists past 3 items and drawings below 2 levels
  cut where `…` stands; and `kit-stylesheet` and `kit-script`, the kit's `monograph.css` and
  `monograph.js` as the server holds them, each in one fence.
- **The pages.** A guide is cut into numbered pages of at most 6,000 bytes (`data/guide_pages.paged`):
  a page holds whole `## ` sections while they fit, a section longer than a page is cut at its
  blank lines, a paragraph longer than a page at its lines, and a line at a character, never a
  heading inside a fence. The pages joined are the guide byte for byte; the guide stays its rules'
  one home. A page is `{address, title, page, pages, sections, next, whole, text}` (`GuideSheet`):
  its address `<topic>/<n>`, the sections it holds (one it continues as "(continued)"), the next
  page's address and the whole guide's uri. Read as `kalavigyan://guides/<topic>/<n>`, its text opens
  on one line naming where it sits ("> The page checklist, page 1 of 3 (page-checklist/1): ... Next:
  page-checklist/2. Whole: ..."); an unknown topic or page is `-32002`.
- **Any page through a tool.** `get_page {guide: "<topic>/<n>"}` returns that page alone, an unknown
  one a tool error naming the pages there are.
- **The page at the step.** A result carries `guide` (`HandedGuide {pages (one or two), next, rules?,
  readToken?, how}`), the pages for what the agent is doing, at most two, and `next`, the first page
  it holds back or the page after one it gave: `get_page` with no subject or with a page's coverage,
  and the `curate_page` prompt, the playbook (`playbook/1`) and the bar (decision 0230); `edit_draft`
  adding components,
  each kind's design rules (`KIND_RULES`: a declared kind "The declared kinds", `timeline_map` "A map
  of places", the swatches "Depicted materials", `drawing` "The design rules for a contributed
  figure", `diagram` "The figure kit", a player the interactives skill's "What a state may show",
  any other kind its cookbook entry, the section `` `<kind>` `` of `cookbook`, and "Units and citations"
  for a kind the cookbook lacks), and for `drawing` and `diagram` also the contract's "The
  figure kit (decision 0199)"; `preview_page`, the checklist page of every rule the report fails,
  with `rules[{rule, page}]`; `give_pictures`, the pages of rules 2, 3, 7 and 14 with their `rules`;
  `compose_component`, the storyboard.
- **Read before building.** A draft's first `edit_draft` that adds components (the draft holds none
  yet), and a `preview_page` of a bundle with components, are answered with a tool error that
  changes nothing and carries the design pages (the pages holding components' "The design rules for
  a contributed figure" and "The figure kit", at most two) and a `read_token`. The same call sent
  again with `read_token` goes on. A session's reading is known by that token and kept by the
  session that holds it: the token is `kvread-` and the first 16 hex digits of the SHA-256 of the
  design pages' addresses and texts, so only a session handed those pages as they read now can send
  it, and the server keeps nothing; a changed design page changes the token and is handed over
  again. Any result that hands every design page carries the token too. A draft that already holds
  components is not held back again; each later add still hands its kinds' pages.

## HTTP

| Route | Who | Answer |
|---|---|---|
| `GET /api/knowledge/open-work?craftSlug&familySlug&categorySlug&field&kind&priority&limit` | anyone, counted against the public read limit when signed out; a signed-in reviewer also sees the review queues | `OpenWork`; wrong filters 422 |
| `POST /api/knowledge/open-work/claim` and `/release`, body `{taskKey}` | `PROPOSE_KNOWLEDGE` (Researcher and above) | a reservation conflict or the held maximum 409, a key that is not open 422 |
| `POST /api/knowledge/open-work/claims`, body `{taskKeys}` (1 to 10) | `PROPOSE_KNOWLEDGE` | `TaskClaims` |
| `GET /api/knowledge/open-work/mine` | `PROPOSE_KNOWLEDGE` | `MyTasks` |
| `GET /api/knowledge/stewardship` | `PROPOSE_KNOWLEDGE` | `MyCrafts` |
| `PUT /api/knowledge/stewardship/{slug}` | `PROPOSE_KNOWLEDGE` | adopt, `StewardPackage` |
| `DELETE /api/knowledge/stewardship/{slug}` | `PROPOSE_KNOWLEDGE` | drop, `Stewardship` |

For stewardship, more than 10 crafts is 409, and a craft not stewarded or not known 422.

## Stewardship (round 7)

A contributor adopts crafts and families (`steward_craft {craft_slug, action adopt}`, at most
`STEWARD_CRAFTS_MAX` = 10 live at once) and drops them (`action drop`). A steward sees each craft's
open work as one package (in `my_work`, and in the reply to an adoption), the tasks
`list_open_work` gives for the craft (a family with its crafts) to that account, at most 200:

| `StewardPackage` | Holds |
|---|---|
| `craft` | the `TaskSubject` |
| `adoptedAt` | when it was adopted |
| `seenAt` | the steward's last look, null before the first |
| `stewards` | how many accounts steward it; never who |
| `newTasks[OpenTask]` | open now and not open at the last look: the craft's new gaps, first |
| `tasks[OpenTask]` | the rest |
| `total` | every matching task, before the limit |

Each look records the keys it showed (`CraftSteward.seenTaskKeys`, `seenAt`), so the next look's new
gaps are those opened since; at adoption every gap is new. Stewardship never reserves a task and
never blocks anyone: other accounts list, claim and complete the craft's tasks as before, and a craft
has any number of stewards. Table `CraftSteward` (`userId`, `craftId`, `adoptedAt`, `droppedAt`,
`seenTaskKeys`, `seenAt`; one live row per account and craft by a partial unique index).

## Pages delivered whole (`propose_page`)

```mermaid
%%{init: {"theme":"base","fontFamily":"Inter, ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial, sans-serif","themeVariables":{"fontSize":"15px","primaryColor":"#F2E9FE","primaryTextColor":"#1E1B2E","primaryBorderColor":"#9148D2","secondaryColor":"#FAEECD","secondaryTextColor":"#1E1B2E","secondaryBorderColor":"#CD9200","tertiaryColor":"#F3F1FA","tertiaryTextColor":"#1E1B2E","tertiaryBorderColor":"#A7A3BC","mainBkg":"#F2E9FE","nodeBorder":"#9148D2","nodeTextColor":"#1E1B2E","lineColor":"#AA69E9","textColor":"#857F9E","edgeLabelBackground":"#F9F5FF","clusterBkg":"#F9F5FF","clusterBorder":"#D6B6FB","titleColor":"#762CB1"}}}%%
flowchart LR
  D["Draft<br/>edit_draft"] --> P["preview_page<br/>link and report"]
  B["Bundle<br/>one call"] --> P
  P -->|fix and preview again| D
  P --> S["propose_page<br/>parts in order"]
  S --> A["ACCEPTED<br/>stored"]
  S --> R["REFUSED<br/>only itself rolled back"]
  classDef accent fill:#762CB1,stroke:#5F1C93,color:#FFFFFF
  class P accent
```

One bundle builds one page, `PageBundle {schemaVersion 1, subject, facts[], structure[],
components[], layout?, pictures[], translation?, withdrawals[], sections[], note?}`, holding at least
one part:

| Part | Holds | At most |
|---|---|---|
| `subject` | `{kind craft, family or category, slug}` | one |
| `facts[]` | each a `FactProposal` | 20 |
| `structure[]` | each a `propose_structure` proposal | 20 |
| `components[]` | `{proposal, cites}` | 10 |
| `layout?` | `{baseVersion, entries, note?}` | one |
| `pictures[]` | `{stageId?, claimIds, declaration?}` | 10 |
| `translation?` | a page's passages in one language (Pages in other languages, above; `monograph-document.md`) | one |
| `withdrawals[]` | `{label, reason?}`, each a registered component of the page that the account may retire or, as its craft's steward, ask to have retired, once each | 10 |
| `sections[]` | `{field, sentences [{text, claimIds}], note?}`, a field's written section, its sentences in order, each citing the stored facts it rests on (`knowledge-writes.md`, Section proposals; decision 0250), once a field | 16 |
| `note?` | a note | one |

Over MCP it is `propose_page`'s and `preview_page`'s `bundle`, in snake_case, and a draft's parts make
one too. One part alone is a bundle: a component by itself (in place of the retired
`propose_component`) or a layout by itself (in place of `propose_layout`). Over MCP every component
of a bundle or draft is delivered finished: a spec, except for a `SUBJECT_LINK`. A component's
`cites` names, per unit, the bundle's facts it rests on besides its `claimIds`, as `fact:0`, `fact:1`
and on (the facts' places in `facts`); a picture's `claimIds` may name them the same way. A reference
beyond the bundle's facts, or to a unit the component lacks, is an argument error.

Parts run in order (facts, structure, components, layout, pictures), each in its own savepoint.
Each part first passes the one set of part checks (`services/page_part_checks.PART_CHECKS`, one
check a part kind, decision 0254) that `preview_page` runs on the same part, and is then
checked exactly as its own tool checks it: a fact through the gates (`knowledge-writes.md`), a
structure item through its checks, a component through the delivery checks and the library search,
the layout against the page's current version (stored for review, or written at once by an
Admin), and a picture by starting its upload (the link and slot of `give_pictures`'s `upload:
true`, `mcp_picture_tools.start_picture`, reported in the part's `upload`); a translation's passages
are checked next, each reported on its own, then withdrawals, each taking its component off every
page (`status WITHDRAWN`, its piece's id) or, for a steward, asking an Admin to (`status STAGED`),
and counting as a component proposal (one of a label the bundle itself replaced answers
`ACCEPTED`, `status REPLACED`, naming the component in its place), and sections last, each through its checks and its judge,
stored refused, waiting for review or written at once (`status REFUSED`, `PENDING` or `APPROVED`, its
proposal's id) and counting as a structure item. A `SUBJECT_LINK` or
a layout placing a borrowed component that cannot pass is refused (Withdrawn, replaced, borrowed and
held, above), and so is a layout placing a label that no registered component, no live component
proposal, no component of this bundle that was accepted and nothing the page draws holds
(`services/page_layout_checks.layout_problem`, a picture's label aside): a component the bundle
failed to make is never written into the page's layout, and the layout is refused with the labels
named and the tools that make them. A bundle applies as one change, judged against the page as it
leaves it (`services/page_bundle_order.BundleOrder`, decision 0256): a replacement it registers at
once swaps every other page's layout and leaves its own page's to the bundle, which, after its
components, reads that page's layout version (the one it started from, since no earlier part
writes a layout) and writes that page's layout once
with every replaced label swapped for its replacement (`component_layout_swaps.swap_page`); its
layout part has the same labels swapped, and one built on the version the bundle started from is
judged against the version the bundle just wrote, while one built on any other version is refused
as stale. A whole page from an account that publishes at once is held instead of run. Each
part of a bundle of more than one part counts against its kind's hour sized for one whole page
(`api/proposal_limits.PAGE_PART_LIMITS`: 200 facts, 100 structure items, 200 components and
withdrawals, each kind's bucket shared with single proposals; decision 0233), and the bundle also
against the page bundles; a bundle of one part counts against that part's kind alone, as its
retired tool did. A part is also refused when it names
another page (a fact's or structure item's subject), when a category's bundle carries structure or
pictures, when a component is keyed to another craft (`craft_slug` or a `CRAFT` subject), or when it
cites a bundle fact that was refused. A page whose account's latest live preview of it failed its
drawing checks (rule 28, below) is refused whole before any part runs, naming the problems; a later
preview that does not fail them lifts it, and so does one whose pictures could not be made
(`services/page_renders.refuse_a_failed_drawing`, run by `services/page_proposals.propose_page` and
`services/page_holds.hold_page`). A refused part rolls back only itself: the others stand, and
one report lists every part `{part, index, outcome ACCEPTED or REFUSED, status, id, message,
upload?, matches?, waysOn?}` with the counts; a component refused for a close match carries the
matches and the two ways on. A component citing a bundle fact that waits for review is stored, and
its approval waits until that fact is shown. HTTP: `POST /api/knowledge/pages` (`PROPOSE_KNOWLEDGE`,
the contribution terms accepted), 422 for an argument or subject error.

## Previews before submitting (`preview_page`)

`preview_page` takes the same bundle and assembles the document it would produce, without
proposing anything: the page's generated document (`page-layout.md`) built from the stored page
plus the bundle (`PageAdditions` into `monograph_generated.generated_parts`):

| Part | In the preview |
|---|---|
| A fact, and a structure item that states a fact | one more sentence at the end of its field's section, citing its proposed sources (unstored sources, numbered after the page's), once its page and task checks pass, and for a structure item its owner, target and stated checks; a conflict is listed only |
| A component | drawn from its delivered spec where the page will draw it once registered, once the confirm's own checks pass: the page it is keyed to, a borrowed link, its task, every considered or extended label registered, its subjects, the library search for one that shows the same thing (refused with the matches and the two ways on) and the delivery checks; a `SUBJECT_LINK` whose facts the page holds is drawn as the registered component (listed when another craft owns it, since only that craft's page draws it) |
| A withdrawal | the component is left off the page, checked as `propose_page` would check who may retire it, its reason and an Admin's request already waiting; one of a label the bundle replaces at once is shown as replaced |
| A section | drawn in place of its field's published section, the bundle's facts in that field after it, once its first four checks pass (`knowledge-writes.md`, Section proposals); refused with the confirm's own words otherwise; its judge reads it when it is proposed |
| The layout | replaces the page's own as its next version, the labels the bundle replaces swapped for their replacements, refused when its base version is stale, when it places a label nothing holds (the components of the bundle the preview refused among them) or a borrowed one that cannot pass |
| Pictures | a given one is drawn in place; a new one is listed, once its upload slot passes `give_pictures`'s checks: they are drawn once uploaded and approved |

The preview and the confirm run the same functions on the same part, so a part the confirm would
refuse is refused here with the same reason. The only checks left to the confirm need what a
preview does not do (decision 0254): a model call (a fact's later gates, NOVELTY among them, and a
section's FAITHFUL judge) or a live read of every source (the QUOTES and SOURCE gates of a fact and
a structure item; `read_source` with `quotes` runs the same reader and matcher beforehand), and what
only the confirm can know (an hour's limit spent, a label taken by a concurrent proposal, a fact
this bundle proposes that a picture's slot or a component registered at once needs shown). With no
layout in the bundle, a published layout that places labels nothing holds is reported as a `LISTED`
layout part naming them and the tools that fix them, and the page is drawn without them, as the
site draws it. Each part reports `SHOWN`, `LISTED` or `REFUSED`. A page with authored content (Kutch Ajrakh) is not
previewed, and a page that would still hold too few published fields to be a monograph (3 for a
craft, 1 for a family or category) is refused with how to grow it.

The document is kept as a `PagePreview` row (`userId`, subject, `document`, `expiresAt` 24 hours
on; an account keeps at most 20 live previews and expired ones are deleted when it previews again)
and reached through a private link, `<site>/preview/<token>`. The token is
`<preview id hex>.<expiry epoch>.<HMAC-SHA256>`, signed for the account with a key derived from the
JWT secret (`page_preview_links.preview_key`); `GET /api/knowledge/pages/previews/{token}` returns
the document only to that signed-in account before it expires (404 otherwise, never saying which),
with `Cache-Control: private, no-store` and `X-Robots-Tag: noindex, nofollow`. HTTP: `POST
/api/knowledge/pages/preview` (`PROPOSE_KNOWLEDGE`). The web route `/preview/<token>`
(`app/(reading)/preview/[token]`) reads it with the reader's session and draws it with
`MonographPage` exactly as the site draws its pages, `noindex`; signed out it sends the reader to
sign in and back, and any other answer is the not-found page.

### Drawn as a reader sees it (decision 0195)

Over MCP, once the report is made, `preview_page` commits the preview and asks the renderer
(`kv-renderer`, `RENDERER_URL`, `POST /render` with `RenderRequest {previewUrl, renderPass, plan}`,
`research/page_render.py`) to draw the private link. The pass is a token of the preview's shape,
`<preview id hex>.<expiry epoch>.<HMAC-SHA256>`, signed for the account with a key of its own
(`page_preview_links.render_key`) and alive two minutes; the renderer sends it as the
`x-kv-render-pass` header on every request to the site and on nothing else. The session routes
stay as they are; the pass opens two routes of its own. The web route reads the document with it in
place of a session from `GET /api/knowledge/pages/previews/{token}/drawn` (`serverFetch.renderPassFetch`,
`page_preview_links.pass_document`), and the site's proxy sends a picture request that carries the
pass, `/api/knowledge/pages/pictures/{id}` as the document names it, to `GET
/api/knowledge/pages/drawn-pictures/{id}` (`apiProxy.upstreamPath`), which serves only a picture that
preview shows (`page_preview_pictures.pass_picture_file`). A field photograph's request with the pass,
`/api/field-voices/images/{id}` as the document names it, goes to `GET
/api/knowledge/pages/drawn-field-photos/{id}`, which streams the photograph's shown copy (its crop where
a reviewer cropped it) only while the preview places it and the site still shows it
(`page_preview_pictures.pass_field_photo`, `field_photo_scope.served_photo`, decision 0252): the public
route answers a reader with a link to the media bucket, a host the renderer never opens. All three
answer 404 to a pass of another preview, an expired one or the preview's own link, and 422 without a
pass.

The renderer opens the link at 390 by 844 px (as a phone) and at 1440 by 900 px, in light with
motion reduced, lets every picture load and runs `backend/app/data/design/drawing-checks.js` on each
component the document lists (`RenderPlan`: its label, its role from its kind, picture, chart, map,
interactive or figure, and whether the layout places it; the masthead picture; the chapters), the
same copy Monograph parity runs on live pages. It returns `RenderResult {problems[{width, label,
problem}], images[{name, caption, width, height, data}], blocked[], seconds}`: the first screen at
both widths (the desktop's at half size) and each chapter at 1440 px from its top, 1600 px at most,
at two fifths size, JPEG, at most 1 MB in all, kept in that order (`kept_images`). `blocked` names
what the browser was kept from. A renderer that is down, busy for 5 s, slower than 50 s or that
cannot open the link answers `RenderUnmade {reason UNREACHABLE | BUSY | TIMEOUT | REFUSED | BROWSER |
ELSEWHERE, message}` and the report is given all the same. The verdict is kept on the preview
(`PagePreview.drawing` CHECKED, FAILED or UNMADE, `drawingProblems`).

## The checklist report (decision 0110)

Over MCP, `preview_page`, of a bundle or a draft, reads back the stored preview document
(`services/page_report.preview_report`) and reports it against the page checklist
(`research/page_report.py`, the rules in `research/page_report_rules.py`); a preview whose document
cannot be read back carries `report: null`. The rule titles are read from the checklist reference
(`services/page_report.checklist_titles`), its one copy. Rule 28 is judged until the page is drawn,
then decided by the render (`research/page_report_drawing.with_drawing`), and the counts are recounted.

`PageReport {schemaVersion 1, passed, failed, judged, rules[{rule, title, verdict PASS | FAIL | JUDGE,
evidence[] (at most 12 lines)}] (all 29, in order), sentences, ledeSentences, fields[{field, chapter,
sentences, figures, held, standing DENSE | THIN | ABSENT}] (the sixteen, in vocabulary order),
figures[{number, label, kind, title, field, chapter, cited}] (every component but pictures, numbered in
reading order), figureKinds, sources, sourcesByGrade (A to D, or UNGRADED for a source the gates grade
when it is proposed), suppliedSources, pictures[{label, chapter, caption, credit, licence}],
picturesByLicence, message, drawing?, bar?, opportunities[]}`. `drawing` is the render's `DrawingReport {state
CHECKED | FAILED | UNMADE, widths[], problems[], images[{name, caption, width, height, bytes}],
blocked[], reason?}`; `bar` is `BarCounts {barSlug Kutch-Ajrakh, page, bar, chapters[{chapter, page,
bar}], note}`, each count `{pictures, figures, interactives, maps}` (a figure is any component but a
picture plate; interactives and maps are figures too), the bar read from Kutch Ajrakh's content with
its authored chapters under the generated page's names (`research/page_counts.py`); guidance only,
never a verdict. `opportunities` are what the craft's own facts could show that the page leaves in
words, each `{shows REACTION | STAGES | PLACES_AND_DATES | QUANTITIES, chapter, what, facts[], ways[]}`
(`research/page_report_drawable.py`, decision 0229): a reaction the server balanced (`HeldReaction.balanced`)
that no figure drawing a reaction cites; two stages or more whose facts no player or drawing cites;
two dated sentences or more and a sentence of places with no map that moves through them
(`timeline_map`, `map_sequence`); two sentences or more of one field stating a quantity with a unit
and no chart, table, tiles or drawing of that field. The craft's reactions and stages are read
through `services/page_report_held.held_shapes` (a craft's page only); `ways` names the figure a
contributor writes and, where the registry has a composer for it, `compose_component` with that kind
as a shortcut. A sentence is a placed `p` unit with facts outside a component; a field's told
sentences, for rules 23 and 24 and the report's `fields`, also count the distinct cited sentences its
figures draw (a cited unit inside a component that ends as a sentence, a `related_crafts` component's
left out) and the cited sentences of its `answer_block` structure blocks (`ReadPage.told_by_field`); rule 6
finds the signature fact in those same drawn sentences, a figure counted once, and rule 20 counts each
mechanism's distinct drawn sentences (`ReadPage.told_once`, decision 0256); the lede
is the sentences of the opening; a picture is a `picture_plate`.

The report also carries `critique?` and `designRead?` (decision 0237), neither of which changes a
verdict, a count or the message. `critique` is `DesignCritique {verdict (at most 400 characters),
notes[{chapter, where, problem, fix}] (at most 24)}` (`research/design_critique.py`): the agent's
own notes on the pictures of its previous preview, read against the designer's rubric
(`design-critique/1`), given as `preview_page`'s `critique` and kept on the new preview
(`PagePreview.critique`, `services/page_critique.critiqued`). `propose_page` copies the latest
live critique for the page to the layout part it proposes (`LayoutProposal.critique`,
`attach_critique`), so the reviewer of the layout reads it. `designRead` is `DesignRead {state READ |
SKIPPED, verdict?, notes[], chapters[], reason?, provider?, model?, costUsd, capUsd, cached}`
(`research/design_read.py`): the server's own read of the pictures, only when `preview_page` is given
`read_pictures: true`, for a client that receives tool results as text. It runs on the first judge
route whose model reads pictures (`providers/design_vision.py` over `providers/vision_calls.py`),
by the same rubric with the design skill's sections 1 to 3 and Kutch Ajrakh's chapters as set; a
drawing that failed its checks but drew its pictures is read, so a client that cannot see them learns
what broke (decision 0248); it is SKIPPED with its reason when no picture came back, when its estimate passes the
cap of $0.50 a preview (`DESIGN_READ_CAP_USD`), when the budget refuses it or the call fails, and a
read of the same pictures (`pictures_key`, a SHA-256 over every picture's name and bytes) is taken
from `DesignReadCache` for 30 days at no cost.

| Rule | Checked |
|---|---|
| 1 | no page or component title ends with a question mark; the lede holds at most 3 sentences |
| 2 | a craft's or family's masthead holds a picture (a category's is judged) |
| 3 | at most one picture in the masthead |
| 4 | every number a sentence states is in a quote it cites (`quotes.unsupported_figures`) |
| 6 | the signature fact (the draft's lists: `fact:N` matched by its statement, or a stored fact's id) is on exactly one sentence; judged without lists |
| 7 | no picture file is drawn twice |
| 9 | every figure cites through its units, its spec's sources or its borrowed fragment |
| 10 | no text shows a progress state ("writing section", "n of m scenes", "70 % done") |
| 14 | every picture carries its credit |
| 15 | every figure holds text or cites |
| 17 | every chart is a declared `chart` (drawn from zero by the site); an authored chart is judged |
| 18 | judged, with the number of sentences using each ambiguous term of the lists |
| 20 | each mechanism of the lists is named in 2 or more sentences; judged without lists |
| 21 | each reaction of the bundle's structure with every formula has the same elements on both sides; judged without one |
| 23 | every sentence sits in its field's chapter, and every field holding facts has a sentence, in its prose or a figure |
| 24 | every field on the page has 3 or more distinct cited sentences, in its prose, inside its figures or in a structure block (decision 0252) |
| 25 | no sentence is told twice, and no figure's unit of 40 characters or more repeats one; each line names the units told twice, or the figure, its unit and the sentence it repeats |
| 26 | no text admits a gap ("not yet", "coming soon", "no data") and no field heading stands without a sentence; a fact that reads as a gap is named with its unit, its fact id and the fix (`propose_facts` for a fact stating what its source finds, and an Admin's `stage_reviews` retraction), the page's own unit with `edit_draft` |
| 5 | judged, with the counts the masthead draws: the sources of the page's own sentences and, apart, those only a `related_crafts` component's sentences cite (`research/page_report_sources.py`) |
| 28 | the render's problems at either width fail it, each as `<width> px, <label>: <problem>`; a render with none passes it; pictures that could not be made leave it judged with the reason, never passed |
| 29 | judged, with each opportunity's chapter, what, facts and ways; passed when there is none; never failed, and `propose_page` never refuses on it |
| 8, 11, 12, 13, 16, 19, 22 | judged, each with what to look at |

## Drafts (decision 0110)

A draft is a page bundle built over many calls (`research/page_drafts.py`, `services/page_drafts.py`,
`api/mcp_page_tools.py`, `api/mcp_page_arguments.py`, `models/studio.py`). One MCP tool edits it,
`edit_draft {subject? | draft_id?, add?, remove?, lists?}` (decision 0111, in place of
`create_draft`, `add_to_draft`, `remove_from_draft` and `get_draft`), and `preview_page` and
`propose_page` take its `draft_id`.

- With `subject {kind, slug}`, the first edit opens one draft per account and page (the subject found
  as `preview_page` finds it), and every later one works on the open one; an account holds at most
  10 open drafts (`DRAFTS_OPEN_MAX`), and its drafts past their expiry are deleted when it opens one.
  With `draft_id` instead it works on that draft.
- `add {facts?, structure?, components?, layout?, pictures?, supplied_sources?, withdrawals?, sections?,
  note?}` and `lists` append parts (a layout, lists or note replaces the draft's, a withdrawal of a
  label the draft holds replaces it, and so does a section of a field the draft holds) and refuse an add past one call's bound (20 facts, 20 structure items,
  10 components, 10 pictures, 10 withdrawals, `*_PER_CALL_MAX`, the bound of a bundle sent whole in
  one call too), a draft past the room of a whole page (200 facts, 100 structure items, 100
  components, 40 pictures, 100 withdrawals, 16 sections; decision 0233), 40 supplied sources, 4,000,000 bytes of
  JSON (`DRAFT_BYTES_MAX`), a `fact:N` beyond its facts, a supplied source of another account, a
  component without its spec (but a `SUBJECT_LINK`), a withdrawal of a component the account may not
  retire, or a placed borrowed component that cannot pass. `lists {mechanisms (up to 12),
  ambiguous_terms (up to 12), signature (fact:N or a fact id)}`.
- `remove [{part, index}]` (up to 20): `part` one of `fact`, `structure`, `component`, `layout`,
  `picture`, `supplied_source`, `withdrawal`, `section`; the removals run before the additions, other parts first and facts
  last, each kind from the highest index down, so every index is the one the draft listed; removing
  `fact:i` refuses while a component, picture or the signature names it, and renumbers every later
  `fact:N`.
- An edit with nothing to change returns the draft whole (`draft`), and with a `draft_id` a
  submitted one too, until it expires.
- `preview_page {draft_id}` previews the draft's bundle (`PAGE_PREVIEWS`) and reports it with its
  lists; the draft keeps the link and the report's counts.
- `propose_page {draft_id}` proposes the draft's bundle with the bundle's checks
  (`page_proposal_deps.page_proposed`, origin `AGENT`, `PAGE_PROPOSALS` and each part's own allowance)
  and keeps the result; the draft is then `SUBMITTED` and no longer changes.
- Each change bumps `version`, moves `expiresAt` to 14 days on (`DRAFT_LIFETIME`) and drops the last
  preview. Another account's draft, or an expired one, is "no open draft of yours".

`DraftView {schemaVersion 1, draftId, subject, state OPEN | SUBMITTED, version, updatedAt, expiresAt,
bytes, bytesMax, counts and limits {facts, structure, components, layout, pictures, suppliedSources},
parts[{part, index, summary}], lists, preview {url, expiresAt, passed, failed, judged} | null, result
(PageProposalResult) | null, draft (the whole parts, from an edit with nothing to change) | null, message, nextStep}` and
`notices`.

Table `PageDraft` (migration `0052_drafts_and_supplied_sources`, row level security on, no grants to the
public roles): `userId` (cascading), `subjectKind`, `subjectSlug`, `state`, `parts` (JSONB), `bytes`,
`version`, `previewUrl`, `previewExpiresAt`, `report`, `result`, `submittedAt`, `expiresAt`; one open
draft per account and page by a partial unique index; `SUBMITTED` exactly with `submittedAt` and
`result`.

## The contributor skill

`data/contributor/SKILL.md` is the one copy that is written; `frontend/public/skills/
kalavigyan-contributor/SKILL.md` is served from the site, and `tests/mcp/test_contributor_kit.py`
holds the two byte for byte, the tier and allowance tables equal to the server's constants, and the
tokens resource equal to the design skill's `tokens.json`. After editing the skill, copy it to its
served place; the tokens are regenerated into both places by `tools/design_tokens.py`.

**One source per rule (round 7).** The rules every contributor follows, over MCP or in the
repository, are nine references in `data/contributor/references/` (the page playbook and the
component cookbook since decision 0230, the designer's critique since decision 0237): the page checklist (its 27
rules), what counts as a source (grades and licences), quotes and locators (with one fact per
sentence), the fields, authoring a component, and datasets. The contributor skill, the curation
skill (`.claude/skills/kalavigyan-craft-pages`) and the datasets skill
(`.claude/skills/kalavigyan-datasets`, its served copy `data/contributor/kalavigyan-datasets/
SKILL.md`) name them and restate none of them, and the interactives skill's files
(`.claude/skills/kalavigyan-interactives`, served from `data/contributor/kalavigyan-interactives/`)
restate none either; the prompts carry them whole. Copies: each reference at
`frontend/public/skills/references/`, the datasets skill at `frontend/public/skills/
kalavigyan-datasets/`, the interactives skill at `frontend/public/skills/kalavigyan-interactives/`,
and the checklist at `.claude/skills/kalavigyan-craft-pages/references/`.
`tests/mcp/test_skill_references.py` fails when a copy differs from its source, when a skill shares
a run of eight words or a heading with a reference, or when a skill stops naming a reference;
`tests/mcp/test_reference_limits.py` ties each number a reference states (quote lengths, fact
words, sources and quotes, the contributable kinds, the delivery limits, the map's frame and the layers'
tolerances, the bundle's facts, the gaps script's bar) to the constant the server or the build
applies. After editing a reference, copy it to its served places.

**Every tool taught (round 7).** `tests/mcp/test_contributor_kit.py` also fails when a tool of
`api/mcp_tools.TOOLS` is not named in the contributor skill, and holds the skill's source-tool
allowance table equal to `core/rate_limit.LOOKUP_LIMITS`; `tests/mcp/test_skill_references.py`
fails when the curation skill stops naming a source tool, when the index is not the one
`api/mcp_index.index_text` writes from the server's tools, prompts and resources (their titles, one line
each; run `tools/mcp_index_build.py` after adding one, decision 0159), or when a contract resource
differs from `docs/contracts`. After editing one of the five contracts, copy it to `data/contributor/contracts/`.

## Around open work

- Facts and structure proposals close their tasks (above); page layouts are proposed as a part of
  `propose_page` and wait in the `LAYOUTS` queue, page structure with `propose_structure` in the
  `STRUCTURE` queue (`knowledge-writes.md`).
- Component and layout proposals are decided on the review page, `/admin/review`
  (`review-queue.md`). An approved delivered component is registered in the library at once and
  drawn by every page it applies to; a proposal without a spec still waits for a builder; an
  approved layout is written at once.
- The nightly upkeep re-verifies quotes, archives sources at risk and counts dead links
  (`nightly-upkeep.md`), which feed the `DEAD_SOURCE` and `UNARCHIVED_SOURCE` tasks, and its verdicts
  and failure counts feed the three healing tasks; the site's contribution screens parse the kinds
  in `frontend/lib/ownProposalsContract.ts` (`TASK_KINDS`).
- Proposals are limited per account and hour (`knowledge-writes.md`, Proposal limits).

## How this document is kept true

| Claim | Kept true by |
|---|---|
| Task kinds, keys, targets, priority and order | `backend/tests/research/test_open_work.py`, `test_open_work_prominence.py`, `backend/tests/test_open_work_shared_rules.py`, `test_open_work_queries.py` and `backend/tests/db/test_open_work_db.py` |
| Healing tasks | `backend/tests/upkeep/test_healing_rules.py` and `test_healing_tasks.py` |
| The family flagships | `backend/tests/research/test_open_work_flagships.py` and `backend/tests/db/test_flagship_tasks_db.py` |
| Picture tasks | `backend/tests/db/test_open_work_pictures_db.py` and `test_my_tasks_db.py` |
| Picture checks | `backend/tests/images/test_picture_checks.py`, `backend/tests/mcp/test_check_pictures_tool.py` and `backend/tests/db/test_picture_checks_db.py` |
| Questions readers asked | `backend/tests/research/test_open_work_gaps.py`, `test_open_work_gap_tasks.py`, `test_open_work_gap_privacy.py`, `backend/tests/db/test_answer_gaps_db.py` and `test_gap_acceptance_db.py` |
| Translation tasks | `backend/tests/research/test_translation_regions.py` and `backend/tests/db/test_translation_work_db.py` |
| Reservations, claims and my work | `backend/tests/db/test_open_work_db.py`, `test_my_tasks_db.py`, `backend/tests/contribution_scale/test_mcp_task_tools.py` and `backend/tests/knowledge_writes/test_fact_task_key.py` |
| Stewardship | `backend/tests/db/test_stewardship_db.py` |
| Component proposals and their delivery | `backend/tests/research/test_component_proposals.py`, `backend/tests/db/test_component_proposals_db.py` and `test_delivered_components_db.py` |
| Bundles, previews and the checklist report | `backend/tests/research/test_page_proposals.py`, `test_page_report.py`, `backend/tests/db/test_page_bundles_db.py`, `backend/tests/pages/test_page_preview_links.py` and `backend/tests/mcp/test_page_preview_view.py` |
| The agent's critique and the server's read (decision 0237) | `backend/tests/pages/test_page_critique.py`, `test_page_design_read.py`, `backend/tests/research/test_design_read.py`, `backend/tests/images/test_design_vision.py`, `backend/tests/mcp/test_mcp_preview_critique.py`, `backend/tests/db/test_design_feedback_db.py`, `frontend/e2e/page-preview-card-unit.spec.ts` and `frontend/e2e/design-critique-unit.spec.ts` |
| The render, rule 28, the counts beside Kutch Ajrakh and the refusal after a failed drawing; rule 29's opportunities and the one-call composition (`test_page_report_drawable.py`, `backend/tests/pages/test_page_report_held.py`, `backend/tests/mcp/test_compose_tool.py`) and the card (`frontend/e2e/page-preview-card-unit.spec.ts`) | `backend/tests/research/test_page_render.py`, `test_page_report_drawing.py`, `test_page_counts.py`, `backend/tests/renderer/`, `backend/tests/pages/test_page_renders.py`, `backend/tests/db/test_render_review_db.py`, `frontend/e2e/parity/parity-drawing-unit.spec.ts` and `frontend/e2e/preview-render-pass-unit.spec.ts` |
| Drafts | `backend/tests/research/test_page_drafts.py`, `backend/tests/db/test_page_drafts_db.py` and `backend/tests/mcp/test_mcp_page_tools.py` |
| Withdrawn, replaced, borrowed and held | `backend/tests/research/test_component_lifecycle_rules.py`, `backend/tests/db/test_component_lifecycle_db.py`, `test_borrowed_and_held_pages_db.py`, `test_shared_figures_held_db.py` and `backend/tests/mcp/test_mcp_page_holds.py` |
| A craft's own interactive, composed and placed as `edit_draft` takes it | `backend/tests/compose/` and `backend/tests/mcp/test_compose_tool.py` |
| The HTTP routes | `backend/tests/test_open_work_routes.py` and `backend/tests/public/test_route_inventory.py` |
| The prompts and resources | `backend/tests/mcp/test_mcp_prompts_resources.py` and `test_mcp_prompt_curate.py` |
| Guide pages, the page each tool hands over, the read token and the instructions | `backend/tests/mcp/test_guide_pages.py` and `test_step_guidance.py` |
| The skills and references served | `backend/tests/mcp/test_contributor_kit.py`, `test_skill_references.py`, `test_reference_limits.py` and `test_interactives_skill.py` |
| Skills, tasks, questions and files on protocol 2026-07-28 | `backend/tests/mcp/test_mcp_skills.py`, `test_mcp_tasks.py`, `test_mcp_elicitation.py` and `test_mcp_file_uploads.py` |
| The copy a contributor's agent reads | `backend/tests/mcp/test_skill_references.py` holds `backend/app/data/contributor/contracts/open-work.md` byte for byte equal to this file |

The MCP section was last reviewed on 2026-11-21 (round 7: delivered components and pages, the
source tools, supplied sources, drafts and the checklist report, decision 0110; the 21 tools of
decision 0111), and every path, task kind and served skill here was checked against the code on
2026-11-22; withdrawals, replacements, borrowed placements and held pages were added on 2026-11-24
(decision 0193), and the guide pages handed over at each step the same day (decision 0203). Re-read it when a task kind, a prompt, a resource or a bundle part is added or changed;
copy it to `backend/app/data/contributor/contracts/` in the same change.

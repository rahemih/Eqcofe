# EQCOFE — Chat Handoff Protocol

**Purpose:** make conversation-to-conversation transfer safe without requiring the full history of previous chats.

## Canonical sources

1. **Technical source of truth:** `rahemih/Eqcofe` on `main`
2. **Current execution state:** `docs/12-current-state/CURRENT-STATE.md`
3. **Canonical roadmap:** `docs/12-current-state/MASTER-ROADMAP.md`
4. **Project management:** Linear project `EQCOFE`
5. **Verification evidence:** GitHub CI / tests / commits

Conversation history is supporting context only. It must not override current canonical GitHub evidence.

## Current handoff snapshot — 2026-11-29 (Stage70-J closure candidate)

- Canonical repository: `rahemih/Eqcofe` / protected `main`.
- Latest verified protected SHA: `0145aa4c89df7766950c2967d9a12301abfc741f`; [PR #438](https://github.com/rahemih/Eqcofe/pull/438) Stage70-I terminal merge + postmerge [run #46235846439](https://github.com/rahemih/Eqcofe/actions/runs/46235846439), exact-merge three CodeQL analyses [#46235870031](https://github.com/rahemih/Eqcofe/actions/runs/46235870031), and terminal LOCK:RELEASED #7252283427.
- **Last fully closed top-level Step: 69. Current active top-level Step: 70; 70-A through 70-I CANONICAL_COMPLETE.** The next and final Stage70 task is **70-J MEDIUM documentation/governance closure**, not yet canonical.
- Stage-final GitHub lineage: A #381, B #382, C #383, D #384, E #385, F #386, G #421, H #437 (subscopes #428/#426/#424/#436/#434), I #438. Detailed per-PR SHA/released-lock and guarded HIGH evidence: `docs/11-step-history/STEP-70-J-FINAL-CANONICAL-CLOSURE.md`.
- Frozen scope: 13 Inventory/Procurement Admin surfaces AD-D-06..18 and 2 POS surfaces AD-E-10/11, 16 supported production SSR destinations, Persian RTL and strict responsive/a11y browser acceptance. Design-only AD-E-09 POS store/register/shift/Pos-order remain NO_ACTION, not runtime routes.
- Security: Backend scopes/RBAC/Step-Up/idempotency stay authoritative; HIGH internal assurance is *owner-accepted risk*, not independent human security attestation. Do not bypass branch protection or merge manually.
- Linear `HOS-74` remains **In Progress** until exact Stage70-J protected merge/postmerge/CodeQL + terminal Lock and final status synchronization. The historical #387 candidate is closed unmerged and superseded by #421.
- **Step71 remains PLANNED / BLOCKED / NOT STARTED**; do not start it. Only after verified Stage70-J closure can a Step71 handoff become NEXT (planning only).
- EQCOFE automation remains off at owner's direction. No TinyFish or paid agent; use the direct connected GitHub connector. Graph/Graphify is retired.

## Phase A canonical closure snapshot

- Phase A — Steps 01–28: **CLOSED / FINAL GATE PASS**.
- Steps 01–28 current technical status: `COMPLETE / VERIFIED BY CURRENT CANONICAL BASELINE`.
- Historical attribution remains separate and intentionally limited: Steps 01–27 `UNVERIFIED`; Step 28 `PARTIAL`.
- Technical audit PR: `#144`; exact head `e3cdc336900be3a8d581d8ebfa28a8378bb052d1`; merge commit `ba42d752a0f2db12ccfe6eaee31034e7c8f58643`.
- PR #144 exact-head CI: Canonical CI `33950117727` PASS; Phase A Verification `33950117696` PASS.
- Post-merge Canonical CI on PR #144 merge: `33951504582` PASS.
- Main verification-trigger PR: `#152`; merge/current technical baseline `d6a1695bbb8c9fef6c70f83b4f8d5a131f112063`.
- Exact technical-baseline CI on `main`: Canonical CI `33951615151` PASS; Phase A Verification `33951615134` PASS.
- Closure evidence: `docs/11-step-history/PHASE-A-FINAL-CANONICAL-CLOSURE.md` plus the 28 independent historical-verification documents.
- Valid blocker: NONE.
- This closure proves current canonical behavior; it does not convert current verification into historical provenance.

## Historical handoff snapshot — 2026-10-24 (superseded by Stage70-J)

- Official repository / canonical branch: `rahemih/Eqcofe` / `main`.
- Canonical Step-69 closure baseline: `f9cede6b02f883396de59a2c93d7a48e94971766` (PR #378).
- Last completed step: **Step 69 — Pricing, FX & Excel Administration — CLOSED / FINAL CANONICAL PASS**.
- Active substep: **None. Step 69-I is CANONICAL_COMPLETE.**
- Step 69 stages A–H canonical PR lineage: #370, #371, #372, #373, #374, #375, #376, #377.
- Step 69-H exact merge-SHA Canonical CI #2109 / `40084844399`, Phase A #1608 / `40084844350`, Storefront Quality #1017 / `40084844346`, Prototype #1520 / `40084844365` and CodeQL #1256 / `40084844281` are PASS.
- Graph/Graphify is **RETIRED / OUT OF SCOPE**; historical graph language does not create a live gate.
- Linear Step69 issue: `HOS-73 — Step 69 — Pricing, FX & Excel Administration` is **Done**.
- Successor execution step: **Step 70 — Inventory, Procurement & POS Administration — AUTHORIZED / NEXT / NOT_STARTED** (`HOS-74`, Backlog until its separate start event).
- Step 70 authorization condition has been satisfied by PR #378 merge `f9cede6b02f883396de59a2c93d7a48e94971766`, exact-SHA CI/Phase A/CodeQL PASS and terminal Lock release `6383476124`; Step70 has not yet started.
- Technical source of truth remains GitHub `main` + CI + merged PR evidence; Linear mirrors management state.

### Step 69 canonical lineage

| Stage | PR | Merge SHA | Terminal Lock | State |
| --- | ---: | --- | ---: | --- |
| 69-A | #370 | `6bc57e87778a3819e0224b6c7e51636af0f0ff95` | `6235007699` | COMPLETE |
| 69-B | #371 | `3f0cca89f309931ba4ea3877468c6290c8b2a97e` | `6303877602` | COMPLETE |
| 69-C | #372 | `15f695a850c1bee124223c4c1dd4e1747cc856de` | `6308184802` | COMPLETE |
| 69-D | #373 | `8621831d688e55e0150c6928944d3dff2b385e11` | `6310005194` | COMPLETE |
| 69-E | #374 | `3f9e1157d28aa6d515e1591a5899fe5bc59a8274` | `6310990853` | COMPLETE |
| 69-F | #375 | `a2cfcb5a306110e84aa17fcbc17c7114da9ddf88` | `6312340369` | COMPLETE |
| 69-G | #376 | `4dae72e58486c35a5cca3a4966de824ecf275527` | `6382729692` | COMPLETE |
| 69-H | #377 | `1f1cd76f2336f868af89b5a2690ae63d3b2df702` | `6383297591` | COMPLETE |
| 69-I | #378 | `f9cede6b02f883396de59a2c93d7a48e94971766` | `6383476124` | COMPLETE |

PR #374 has a later duplicate release comment `6311811899`; `6310990853` is the first valid terminal release evidence retained for lineage.

### Frozen Step 69 authority boundary

- Backend remains authority for Admin authentication, RBAC, assigned scopes, Step-Up, concurrency and business validation;
- Base Price/history uses integer-Toman values and source-proven Profit Guard preview/mutation semantics;
- Pricing Rules preserve source-defined If-Match/version behavior and expose no invented delete route;
- Bulk Pricing supports only all/category/brand/product scope and source-proven change types, with authoritative affected count separate from visible rows;
- Bulk Apply retains Step-Up, expected affected count, stored guard/current-price checks and server-derived idempotency; no requester-binding or universal fresh-guard guarantee is claimed;
- FX rate/source/rule/impact workflows preserve separate rate-selection and price-apply commands, Step-Up/idempotency on sensitive paths and source-proven limitations;
- production FX-provider integration remains Step 77;
- Excel uploads remain untrusted and Backend owns workbook/ZIP/expanded-size/row/column/formula/macro/link validation;
- Excel Import/Recovery and Catalog/Pricing preview/apply use only source-proven operations; no generic Import history/status endpoint or combined atomic Catalog+Pricing apply is invented;
- mutation ambiguity fails closed without unsafe blind replay;
- Inventory, Procurement and POS remain outside Step69 and belong to Step70;
- integrated production SSR plus Chromium/Axe acceptance covers Persian RTL, accessibility, six responsive widths and network/storage security boundaries;
- Stage 69-H repaired a real pricing-preview color-contrast defect using the existing secondary-text token; its later locator repair changed test reliability only;
- Graph/Graphify remains retired.

## Historical Step 56 handoff snapshot (superseded)

- Official repository: `rahemih/Eqcofe`
- Canonical branch: `main`
- Verified Step-54 A1–A10 checkpoint merge: `d44e885c0ec29195929091887daf9f501ba4a65a`
- Checkpoint PR/CI: `#132` / `32858856685` — PASS
- Verified Step-54 A11 library merge: `7d64f814cdba1472470aee99eddce55e8e67f3f8`
- A11 PR/CI: `#134` / `33237646099` — PASS
- Verified Step-53 final closure merge: `a8230752504ccbce364384e53626bd218af730b0`
- Last fully closed step: **Step56 — Admin UX Architecture & Wireframes — FINAL GATE PASS**
- Verified Step-55 A foundation merge: `75b117582b2e6315091c0e99459ad14b9a4fea0c`
- Verified Step-55 B closure: PR `#138`; final head `956cde6ebbdb9694c9571030608a6f0e0809b506`; exact-head CI `33297193079` / verify `99218795810` — PASS; merge/main `a9a35422347273f35da85ba5e3711a7d9cd3b9a1`; post-merge CI `33297252729` / verify `99218944170` — PASS.
- Active step: **NONE — Step56 closed; Step57 NOT_STARTED**
- Active substep: **NONE**
- Last completed canonical substep: **Step56 / H — Full Admin Audit & Canonical Closure**
- Step-55 C closure: PR `#140`; final head `adb015b46a90ba8383d0cbf17a149050ebdc1cd0`; exact-head CI `33500791061` / verify `99833400342` — PASS; merge/main `1a45bc71809eeae7e9e0670715a30f2c3069ab32`; post-merge CI `33500900444` / verify `99833752685` — PASS.
- Step-55 D closure: PR `#142`; final head `eea113f25b6ec047c1e575cb87a0b016d96c5c8e`; exact-head CI `33505374371` / verify `99848049249` — PASS; merge/main `b5f2534e6893411462cec219e4b75fd6de5a377a`; post-merge CI `33505503842` / verify `99848460921` — PASS.
- Step-55 E closure: PR `#148`; final head `569f9e56121c163435f89413995ef2a868162a69`; exact-head CI `33595224368` / verify `100137201538` — PASS; merge/main `c6a0db9b6a731f3b9be2614c3a6230296c985419`; post-merge CI `33595332775` / verify `100137520705` — PASS.
- Step-55 F initial evidence: PR `#150`; implementation head `70f5eea102143971b4126f63b480f3120f1a4908`; Canonical CI `33596925507` / verify `100142144317` — PASS.
- Step-55 F final implementation evidence: final head `d85bf44c0f987fabedd843994124caa1576835ac`; CI `33597074463` / verify `100142576021` — PASS; merge/main `ae56fa4cb8a44168aeeb9d92ca7e19ddcf648b94`; post-merge CI `33602772166` / verify `100159960576` — PASS.
- Step-55 final state-sync: PR `#151`; initial head `8080d5cd0208ed0e13bcc740ccbb8340af972dca`; CI `33949134139` / verify `101260481097` — PASS; final evidence head and merge remain transport checks.
- Current action: **NONE — stop after Step56 final closure**
- Next approved action: **Step57 — High-Fidelity UI & Prototype Approval; NOT_STARTED and requires a later instruction**
- Step-51 closure PR: **#115 — MERGED**
- Step-51 closure Canonical CI: **32737751481 — PASS**
- Linear project: **EQCOFE**
- Linear current issue: **HOS-13 — Step 55 — Done after final state-sync post-merge CI**

### Step 56-A handoff boundary

PR #154 freezes 97 obligations and the full 532-operation source union. The foundation is complete; source gaps are not backend repairs. The four implementation evidence sets remain NO_ACTION until canonical reconciliation, with every obligation preserved for H design audit. Read the foundation contract, acceptance matrix and `step56-foundation/A/SOURCE-GAPS.md` before later design. Verify the exact PR head, merge and post-merge CI before treating this handoff as canonical. Zero admin page wireframes exist; B–H have not started. Linear was not mutated in this foundation task; GitHub/current-state evidence takes precedence over an older issue snapshot.

> Before every new-chat handoff, re-read GitHub `main`, CURRENT-STATE, MASTER-ROADMAP, and the current Linear issue. Do not trust the snapshot above if newer canonical evidence exists.

## Required startup procedure for every new EQCOFE execution chat

A new execution chat must do these steps before changing code:

1. Verify repository `rahemih/Eqcofe`.
2. Verify canonical branch `main`.
3. Read the latest `main` HEAD SHA and latest commit message.
4. Read `docs/12-current-state/CURRENT-STATE.md`.
5. Read `docs/12-current-state/MASTER-ROADMAP.md`.
6. Read this `CHAT-HANDOFF.md`.
7. Read the EQCOFE project and current Step/Issue in Linear.
8. Check whether the current Step/Substep has newer GitHub/CI evidence than Linear.
9. Resolve conflicts in favor of verified GitHub/CI implementation evidence.
10. Report a short `HANDOFF GATE` before implementation.

## HANDOFF GATE format

```text
EQCOFE HANDOFF GATE

Repository: rahemih/Eqcofe
Branch: main
HEAD: <sha>
Latest canonical commit: <message>
Last completed step: <step>
Active/next step: <step>
Active substep: <substep or NONE>
Linear issue: <id>
Build/CI: PASS / FAIL / UNKNOWN
Uncommitted or conflicting work: YES / NO / UNKNOWN
Blockers: <list or NONE>

HANDOFF GATE: PASS / BLOCKED
```

Implementation must not begin until `HANDOFF GATE = PASS`.

## Completion persistence rule

No important execution state may live only in ChatGPT conversation text.

At the end of each significant substep or step, persist applicable evidence to the canonical systems:

- Code / migrations / tests / API contracts → GitHub
- Completion evidence → GitHub commit / PR / CI
- Project status → Linear
- Current position → `CURRENT-STATE.md`
- Roadmap status only when required → `MASTER-ROADMAP.md`

A chat statement such as `A7 COMPLETE` is not sufficient by itself.

## Update rule for CURRENT-STATE

After a verified Step closure, `CURRENT-STATE.md` should clearly contain at least:

- Last Completed Step
- Active / Next Step
- Active Substep when applicable
- Current canonical HEAD or closure commit
- Latest verification / CI evidence
- Open blockers
- Next safe action

Avoid rewriting historical sections unless required. Use minimal documentation changes.

## Linear synchronization rule

Linear is the management control plane, not the technical source of truth.

- Step moves to `Done` only after GitHub/CI closure evidence exists.
- Next Step moves to `Todo` or `In Progress` according to actual execution.
- Blockers should be recorded when they affect execution or launch.
- GitHub links / commit evidence should be attached to important Step issues.

If Linear and GitHub disagree, verify GitHub first and then synchronize Linear.

## Safety rules

During handoff/recovery:

- Do not delete existing source files.
- Do not rename or move existing files without a verified requirement.
- Do not rewrite migrations merely to reconcile documentation.
- Do not force-push canonical history.
- Do not change business rules based only on an old chat.
- Do not restart already completed work without evidence of a defect or gap.
- Do not block normal development for documentation-only drift unless it creates a real safety issue.

## When an old conversation is needed

Previous chats (`Eqcofe`, `Eqcofe 1-1`, `Eqcofe 1-2`, `Eqcofe 1-3`, `Eqcofe 1-4`, ...) should only be revisited when:

- a product/business decision is absent from canonical docs,
- conflicting requirements cannot be resolved from GitHub/Linear,
- provenance of a historical decision is required,
- or the user explicitly asks for historical recovery.

Normal continuation should not require the full prior chat history.

## Goal

A new EQCOFE chat should be able to continue safely using:

`GitHub main + CURRENT-STATE + MASTER-ROADMAP + CHAT-HANDOFF + Linear + CI`

without requiring a manual paste of all previous conversations.

### Historical Step 56-B handoff

B is complete subject to final-head CI, merge and post-merge evidence in its Step History/PR. Seven obligations, 74 frames, 91 artifacts; C–H not started. Preserve all four NO_ACTION source gaps and the immutable A snapshot. Do not treat generic shell patterns as completed C–G domain designs.

### Historical Step 56-C handoff

C complete subject to exact-head CI, merge/post-merge evidence; 8 surfaces/46 operations/114 frames/133 artifacts. D–H NOT_STARTED. Preserve A source gaps and C source limitations, especially media and preview guarantees. Do not start D from this handoff alone.

### Historical Step 56-D handoff

D design complete, canonical after exact-head CI/merge/post-merge checks:21 surfaces/112 operations/624 frames/669 artifacts. E–H NOT_STARTED. Preserve source scope/freshness/import limitations and all A NO_ACTION evidence. Do not infer runtime readiness or start E from this handoff alone.

### Historical Step 56-E handoff

E design complete, canonical after exact-head CI/merge/post-merge:11 surfaces/74 operations/368 frames/393 artifacts;26 operations NO_ACTION. F–H NOT_STARTED. Preserve refund unknown-result, fulfillment and after-sales request/completion distinctions. No runtime readiness claim.

### Historical Step 56-F handoff

F design complete; canonical after exact-head CI/merge/post-merge.16 surfaces/100 operations/488 frames/523 artifacts;65 NO_ACTION. Preserve mixed-surface restrictions, article version boundaries and notification preview/retry semantics. G–H NOT_STARTED.

### Historical Step 56-G handoff

G design complete; canonical after exact-head Canonical CI/Phase A, merge and post-merge. actors=3, journeys=4, domains=9, permissions=33, surfaces=34, operations=185, blocked=94, supported=91, states=1571, views=434, frames=1004, artifacts=1075, sources=90. Preserve export/configuration/staff security boundaries and94 NO_ACTION. H NOT_STARTED.

### Historical Step 56 final handoff

Step56 CLOSED / FINAL GATE PASS; A–H complete, effective after H exact-head CI/merge/post-merge. actors=3, journeys=12, domains=28, surfaces=97, operations=532, blocked=186, supported=346, states=4472, views=1142, screenJourneyLinks=111, frames=2672, artifacts=2884.186 NO_ACTION and source gaps remain release-blocking. A–G snapshots immutable. Step57 NEXT / NOT_STARTED; no runtime/high-fidelity implementation started. Final evidence: `step56-final-audit.json`, `STEP-56-H-FINAL-AUDIT.md`, final history and PR/execution report.

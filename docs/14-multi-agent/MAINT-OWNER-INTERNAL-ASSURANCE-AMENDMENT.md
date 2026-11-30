# EQCOFE — post-Step70 exact-task internal security assurance amendment (HIGH / DRAFT)

**Proposal issue:** https://github.com/rahemih/Eqcofe/issues/445

**Canonical baseline:** `main@5f91657114f094a43725df621818bd91ee6c4270`.

**Status:** PROPOSED / NOT APPROVED / UNMERGED. Step70 A–J remains CLOSED and Step71 remains NOT_STARTED.

## Why it exists

The canonical internal security evidence validator permits owner-accepted lower-independence review for an exact whitelist only. Newly created HIGH maintenance PRs #440, #441, #442 and #444 are not permitted to claim such review. Historical Step70 authorizations do not transfer. A separate owner-led amendment is therefore proposed, modeled after narrowly governed PRs #428 and #436.

## Only five exact allowed task IDs

1. `EQCOFE-MAINT-OWNER-INTERNAL-ASSURANCE-ALLOWLIST-001`: this HIGH governance candidate itself, *not* an owner decision or permission to merge. Candidate-side allowlist entry is for deterministic validation and still needs an actual, later, independently-in-time PROJECT OWNER risk decision and later Human Gate.
2. `EQCOFE-STEP70-CI-MERGE-DISPATCH-STRING-001`: #440, protected merge workflow transport fix.
3. `EQCOFE-DEPS-ACTIONS-PNPM-002`: #441, pinned pnpm action upgrades.
4. `EQCOFE-DEPS-NESTJS-MINOR-PATCH-002`: #442, NestJS runtime framework dependency updates.
5. `EQCOFE-DEPS-RUNTIME-PATCH-002`: #444, runtime patch dependencies.

All tasks must independently opt in in their Task Contract with the exact `owner_internal_security_assurance` settings defined by the existing validator. **No wildcard, category, shared approval, future task or automatic opt-in.** MEDIUM #443 is outside this proposal and separately fails compatibility checks. Historical Step70 tasks and all Step71 work gain no authorization.

## Hard security controls that cannot change

- HIGH risk and risk_floor, exact Task/HEAD/base/artifact, Task Contract path scope and one active Scope Lock per overlapping write path.
- A bounded non-independent source and threat assessment; never call it independent `SECURITY:PASS`; require zero unresolved HIGH/CRITICAL, negative tests, and provider CodeQL aggregate plus all three analyzers.
- **Separate decisions in order:** `INTERNAL_SECURITY:ASSESSED` then explicit PROJECT OWNER `OWNER_RISK:ACCEPTED` acknowledging `NO_INDEPENDENT_HUMAN_SECURITY_REVIEW`, then a **later and distinct** owner `HUMAN:APPROVED`, each for the exact task/HEAD/artifact. The candidate's own allowlist entry cannot supply any of these decisions.
- Canonical CI `verify`, PostgreSQL `phase-a`, Step57 and Step58 if scoped, deterministic REVIEW:PASS, branch protection, official GitHub `workflow_dispatch` only, exact SHA postmerge verification and three CodeQL push-main checks, terminal `LOCK:RELEASED`.
- No modification to `scripts/multi-agent/merge-policy-controller.mjs`, GitHub workflows, branch protection, risk classification logic, credentials, API, database, business functionality or Step71.

## Security separation and failure model

Draft/owner intent is **not** a risk or Human Gate. Failure, delay, missing independent reviewer, unsupported CodeQL provider, stale approval, altered HEAD, mismatched Artifact or conflicting Scope Lock must block merge. The historical #399 governance issue is the existing internal-evidence protocol anchor; this new proposal #445 does not change its rules. No automation agent may be granted authority to sign on behalf of the owner.

## Required next gates

1. Verify six-path candidate diff, commit history and independent provider test results; complete exact-head Step57 and CodeQL checks.
2. Record a bounded actual internal security assessment, explicitly non-independent and with precise source-level residual risks.
3. Seek fresh **explicit owner approval of reduced independence for this exact HIGH governance amendment**, only after the assessment. This must be separate from later owner Human Gate.
4. Create and verify active exact-artifact lock, obtain later distinct Human Gate, rerun protected Merge Policy to final `REVIEW:PASS`.
5. Merge exclusively via protected official workflow when all prerequisites complete; verify merge SHA/postmerge checks and release lock; only then consider individual opt-ins on #440/#441/#442/#444 with full new tests, owner-risk decisions and separate Human Gate per PR.

**No production deployment, no Step71, no blanket security waiver.**

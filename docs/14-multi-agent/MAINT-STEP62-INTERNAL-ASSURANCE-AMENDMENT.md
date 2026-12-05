# EQCOFE — Step62-H exact-task HIGH internal assurance allowlist proposal

**Status:** DRAFT / OWNER PERMISSION TO PREPARE ONLY / NO SECURITY APPROVAL / NO MERGE.
**Canonical main:** `1192d57fe0361910784843a0a75ee7cd0eccb187`. **Target task:** `EQCOFE-MAINT-STEP62-TEST-SERVER-LIFECYCLE-001`.
**Governance amendment task:** `EQCOFE-MAINT-STEP62-INTERNAL-ASSURANCE-ALLOWLIST-001`.
**Evidence:** [old Step62 candidate #449](https://github.com/rahemih/Eqcofe/pull/449), [terminated lock release #7433121428](https://github.com/rahemih/Eqcofe/pull/449#issuecomment-7433121428), [still-open incident follow-up #448](https://github.com/rahemih/Eqcofe/issues/448).

## Exact change, no program-wide expansion

The existing fail-closed `owner-internal-security-assurance.mjs` list gains only two HIGH task IDs: `EQCOFE-MAINT-STEP62-INTERNAL-ASSURANCE-ALLOWLIST-001` (a separately gated governance candidate, **not an authorization**) and `EQCOFE-MAINT-STEP62-TEST-SERVER-LIFECYCLE-001` (the Step62-H test-only lifecycle correction). The program-wide allowed set, existing authority checks, Merge Policy controller, workflow permission, branch protection, production app, database, packages and frozen Step56/57 contracts remain untouched. No wildcard, lower-risk, inherited approval or Step71 scope.

## Lock conflict resolution and sequencing

The Step62-H maintenance PR #449 held `LOCK-EQCOFE-MAINT-STEP62-TEST-SERVER-LIFECYCLE-001-01` on the generated catalog. At the Project Owner's express request to resolve the conflict, #449 was closed **without merge**, preserving its exact source branch/HEAD, and its original owning-task Lock was explicitly `RELEASED` with `terminal_state=ABORTED`. This is not a successful implementation or test waiver: #448 stays OPEN. All old Task/HEAD/Artifact/gates for #449 are invalid for a future successor.

The governance candidate may acquire its **own** six-path Lock only after that terminal release has been verified. No overlapping #450/#451/#452 catalog writer may acquire a live Lock in the meantime. After the governance PR passes all protected gates and is merged into `main`, the Step62-H correction must be rebuilt from the preserved #449 branch into a **new Draft PR** on fresh main with a new Task Contract, catalog and exact non-overlapping Lock. All CI/CodeQL and security/owner decisions restart from new HEAD/Artifact. Other dependency upgrades remain separately serialized.

## Mandatory independent-in-time gates

A bounded non-independent `INTERNAL_SECURITY:ASSESSED` source/threat review (zero unresolved HIGH/CRITICAL, negative tests and actual CodeQL aggregate + three analyses) is not `SECURITY:PASS`. The Project Owner must later issue a **separate** `OWNER_RISK:ACCEPTED` decision that acknowledges `NO_INDEPENDENT_HUMAN_SECURITY_REVIEW` for this exact Artifact, and a distinct **later** `HUMAN:APPROVED`. Strict HIGH risk, Scope Lock, Canonical CI, PostgreSQL Phase A, Step57/Step58, current ruleset Branch Protection, deterministic `REVIEW:PASS`, and protected official `workflow_dispatch` merge are all required; verify merged SHA, postmerge CodeQL3 and terminal Lock release. No automated signature may replace the owner.

**This proposal only prepares the governance patch.** The current owner request does not accept security risk, approve Human Gate, authorize a direct merge, or enter Step71. Step70 remains CLOSED. Step71 NOT_STARTED.

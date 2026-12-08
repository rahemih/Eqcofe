# Step 71-B2 — read-only staff Orders API

Checkpoint only; does not close Step 71-B. Base: [terminal 71-B1](https://github.com/rahemih/Eqcofe/pull/466#issuecomment-7483301592).

- The four GETs require a staff session **and** `orders.view`. Existing system superadmins receive the permission; other staff roles require an explicit grant. Customer and checkout credentials never grant access. No change to public/customer Orders routes.
- List and order-status timeline use UUID cursor anchors and bounded pages (default 25, max 100). Anchors are looked up in the same collection; a timeline anchor must belong to the requested order. Timestamp plus UUID establishes a stable, deterministic ordering, newest-first for the list and oldest-first for the timeline.
- List returns order identity, recorded order/payment states, total and timestamps. Detail adds amount breakdown, not addresses, names, email, phone, catalog line data, customer/checkout/reservation IDs, pricing/notification snapshots or payment-provider data. Timeline is sourced only from the Orders status-history table; arbitrary history reason text is not exposed. The routes return `Cache-Control: no-store`.
- Allowed actions returns the recorded order state and an empty array in every state. There is no staff confirm, cancel, complete or pickup route in this patch. Customer cancellation is unaffected. No audit/event/outbox writes or payment, inventory, fulfillment, after-sales or UI behavior is introduced.
- Local tests cover actual Fastify/Nest routing and production session, actor and permission guards with deterministic fake session/DB I/O; no real user records used. SQL bindings, data minimization, cursor ownership, status/action boundaries and missing records are checked. Local tests do not substitute for the Phase A PostgreSQL migration and protected workflow.

Next: validate each mutation separately in 71-B3, then compare the remaining contract/runtime differences in 71-B4.

## Canonical evidence prerequisite resolved

The separately governed Step 56 historical/live evidence reconciliation was merged through protected PR #468 at `2789c9078f5626d544ec067b083369b52536420b` and terminal lock release was recorded. This successor retains the original five attested source files byte-for-byte, with a new canonical base and freshly generated catalog. The four staff-only GET routes remain a HIGH-risk candidate, not an approved deployment. The three staff write routes remain unavailable. Re-run all canonical, backend, Phase A, Step57 and CodeQL checks on this exact new HEAD; complete internal security assessment, separate owner risk acceptance and separately authenticated Human Gate before protected merge.

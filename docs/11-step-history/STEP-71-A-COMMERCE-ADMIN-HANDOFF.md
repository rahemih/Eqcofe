# EQCOFE — Step 71-A Commerce Administration Canonical Handoff

Status: `IN_PROGRESS / NOT_CANONICAL`; documentation only. Linear: [HOS-75](https://linear.app/hossein123/issue/HOS-75/step-71-orders-payments-fulfillment-and-after-sales-administration).
Canonical base: `a6933d5476ff4018987d71ddbaa79041a7244f52`. Step 70 A–J is closed by [terminal PR #439 evidence](https://github.com/rahemih/Eqcofe/pull/439#issuecomment-7252989884); the committed pre-terminal snapshot does not supersede that record.

## Frozen obligations and source authority

These eight Step56-E screens contain **55 design obligations**. All 55 match an assembled OpenAPI method/path. **48 also match a current staff controller route**; path-level matching is discovery only, not a claim of executable Admin UI or equivalent RBAC/schema behavior. AD-E-09–11 belong to Step70 and are not reopened.

| Surface | Domain | Designed / OpenAPI | Controller match | Source |
| --- | --- | ---: | ---: | --- |
| AD-E-01 | Orders | 7 | 0 | [orders.controller.ts](../../src/modules/orders/presentation/orders.controller.ts) |
| AD-E-02 | Payments | 4 | 4 | [payments.controller.ts](../../src/modules/payments/presentation/payments.controller.ts) |
| AD-E-03 | Refunds | 9 | 9 | [payments.controller.ts](../../src/modules/payments/presentation/payments.controller.ts) |
| AD-E-04 | Fulfillment | 6 | 6 | [fulfillment.controller.ts](../../src/modules/fulfillment/presentation/fulfillment.controller.ts) |
| AD-E-05 | Shipments | 7 | 7 | [fulfillment.controller.ts](../../src/modules/fulfillment/presentation/fulfillment.controller.ts) |
| AD-E-06 | Shipping methods | 3 | 3 | [shipping-admin.controller.ts](../../src/modules/cart/presentation/shipping-admin.controller.ts) |
| AD-E-07 | Returns | 9 | 9 | [returns.controller.ts](../../src/modules/returns/presentation/returns.controller.ts) |
| AD-E-08 | Warranty | 10 | 10 | [warranty.controller.ts](../../src/modules/warranty/presentation/warranty.controller.ts) |

Exact source files: [Step56-E design contract](../13-product-design/step56-commerce-operations-wireframes.json), [assembled OpenAPI](../../contracts/http/openapi.yaml), and [Admin router](../../apps/admin/app/routes.ts). Name/verb matches were checked against the pinned base; generated contracts, role/DTO alignment and runtime behavior are Stage 71-B work.

### Orders remain NO_ACTION

- `GET /admin/orders`
- `GET /admin/orders/{id}`
- `GET /admin/orders/{id}/allowed-actions`
- `GET /admin/orders/{id}/timeline`
- `POST /admin/orders/{id}/cancel`
- `POST /admin/orders/{id}/complete`
- `POST /admin/orders/{id}/confirm`

No Admin order list, detail or mutation is enabled. Customer and guest checkout tokens do not substitute for staff authority. No separate privileged pickup action was established from the frozen design or assembled contract; do not invent one. Record exception handling only where a source-backed state/action pair exists.

## Boundaries for implementation

- **Payments and refunds:** Provider reconciliation is not fulfillment. A creator cannot approve their refund. Distinguish failed retry from processing/unknown reconciliation; never infer settlement or auto-retry a financial command. Preserve staff permissions, Step-Up and idempotency per source.
- **Fulfillment and shipment:** Keep allocation, preparation, pick/unpick, ready, carrier handover and delivery distinct. No implied warehouse-wide grant or manual tracking override. Shipping-method PATCH keeps current If-Match, integer Toman and immutable code.
- **After-sales:** Preserve receipt/inspection/item-resolution rules and warranty lifecycle. A refund or replacement request does not prove a refund or replacement shipment completed. Avoid raw provider payloads, tokens and unrelated customer data.
- **UI:** Preserve Persian RTL, exact design states and six target widths; denied, empty and stale must be distinct. Do not promise executable actions lacking source, permission or contract evidence.
- Excluded from 71-A: runtime/UI/API/DB, provider activation, workflows, dependencies, product-design semantics, Step72 and Issue #458.

## Execution stages

| Stage | Goal | Initial risk |
| --- | --- | --- |
| 71-A | Documentation-only source discovery, scope freeze and canonical handoff | MEDIUM |
| 71-B | Reconcile proven Backend/OpenAPI/generated contract and permission gaps; preserve blocked orders until verified | HIGH |
| 71-C | Staff-only Admin read/permission/transport foundation and bounded read views | MEDIUM |
| 71-D | Order lifecycle plus fulfillment, shipments and tracking; use pickup only with separately verified authority | HIGH |
| 71-E | Payment reconciliation and refund lifecycle; no live provider activation | HIGH |
| 71-F | Returns and warranty lifecycle with bounded outcomes and review controls | HIGH |
| 71-G | Integrated Persian RTL, accessibility and state/error/authorization browser acceptance | MEDIUM |
| 71-H | Canonical verification, final lock release and Linear reconciliation; no Step72 start | MEDIUM |

Risk may escalate through the deterministic controller. Each eligible stage uses exact-head provider checks, deterministic REVIEW:PASS, exact-artifact Scope Lock and protected merge. HIGH requires its own applicable security and owner gates. For 71-A, require Canonical CI, PostgreSQL Phase A, Step57 and applicable CodeQL; Step58 only if triggered/applicable. After protected merge, verify the exact merge SHA, release the lock and reconcile HOS-75. 71-B remains blocked from mutation until 71-A is canonical.

# EQCOFE — Step 71-B1 Commerce Contract Authority Audit

Status: `IN_PROGRESS / HIGH / NOT_CANONICAL`; this is the first 71-B evidence checkpoint, not 71-B closure or a runtime implementation. [HOS-75](https://linear.app/hossein123/issue/HOS-75/step-71-orders-payments-fulfillment-and-after-sales-administration).

Pinned audit base: `9a97948be386315c83afdf16540d2b7dc705e686`. The 71-A predecessor landed at `54e4748458eb9a9f3d526f36fcb32bb873cfe76a` via [the official workflow](https://github.com/rahemih/Eqcofe/actions/runs/47748651003) and its [exact lock was released](https://github.com/rahemih/Eqcofe/pull/463#issuecomment-7471772462).

## Reconciliation matrix

Scope is Step56-E AD-E-01–08. All 55 distinct method/path pairs are present in assembled OpenAPI and generated TS operations. 48 have matching staff controller route declarations. The remaining seven are all Admin Orders; the contract does not confer runtime authority. A route match does not assert DTO equivalence, authorization behavior or production readiness.

| Surface | Operation | OpenAPI | Generated | Source controller declaration / disposition |
| --- | --- | --- | --- | --- |
| AD-E-01 | `GET /admin/orders` | yes | yes | **NO_ACTION** |
| AD-E-01 | `GET /admin/orders/{id}` | yes | yes | **NO_ACTION** |
| AD-E-01 | `GET /admin/orders/{id}/allowed-actions` | yes | yes | **NO_ACTION** |
| AD-E-01 | `GET /admin/orders/{id}/timeline` | yes | yes | **NO_ACTION** |
| AD-E-01 | `POST /admin/orders/{id}/cancel` | yes | yes | **NO_ACTION** |
| AD-E-01 | `POST /admin/orders/{id}/complete` | yes | yes | **NO_ACTION** |
| AD-E-01 | `POST /admin/orders/{id}/confirm` | yes | yes | **NO_ACTION** |
| AD-E-02 | `GET /admin/payments` | yes | yes | [payments.controller.ts](../../src/modules/payments/presentation/payments.controller.ts) |
| AD-E-02 | `GET /admin/payments/{id}` | yes | yes | [payments.controller.ts](../../src/modules/payments/presentation/payments.controller.ts) |
| AD-E-02 | `GET /admin/payments/{id}/attempts` | yes | yes | [payments.controller.ts](../../src/modules/payments/presentation/payments.controller.ts) |
| AD-E-02 | `POST /admin/payments/{id}/reconcile` | yes | yes | [payments.controller.ts](../../src/modules/payments/presentation/payments.controller.ts) |
| AD-E-03 | `GET /admin/refunds` | yes | yes | [payments.controller.ts](../../src/modules/payments/presentation/payments.controller.ts) |
| AD-E-03 | `GET /admin/refunds/{id}` | yes | yes | [payments.controller.ts](../../src/modules/payments/presentation/payments.controller.ts) |
| AD-E-03 | `POST /admin/refunds` | yes | yes | [payments.controller.ts](../../src/modules/payments/presentation/payments.controller.ts) |
| AD-E-03 | `POST /admin/refunds/{id}/approve` | yes | yes | [payments.controller.ts](../../src/modules/payments/presentation/payments.controller.ts) |
| AD-E-03 | `POST /admin/refunds/{id}/cancel` | yes | yes | [payments.controller.ts](../../src/modules/payments/presentation/payments.controller.ts) |
| AD-E-03 | `POST /admin/refunds/{id}/process` | yes | yes | [payments.controller.ts](../../src/modules/payments/presentation/payments.controller.ts) |
| AD-E-03 | `POST /admin/refunds/{id}/reconcile` | yes | yes | [payments.controller.ts](../../src/modules/payments/presentation/payments.controller.ts) |
| AD-E-03 | `POST /admin/refunds/{id}/reject` | yes | yes | [payments.controller.ts](../../src/modules/payments/presentation/payments.controller.ts) |
| AD-E-03 | `POST /admin/refunds/{id}/retry` | yes | yes | [payments.controller.ts](../../src/modules/payments/presentation/payments.controller.ts) |
| AD-E-04 | `GET /admin/fulfillment/orders` | yes | yes | [fulfillment.controller.ts](../../src/modules/fulfillment/presentation/fulfillment.controller.ts) |
| AD-E-04 | `GET /admin/fulfillment/orders/{order_id}` | yes | yes | [fulfillment.controller.ts](../../src/modules/fulfillment/presentation/fulfillment.controller.ts) |
| AD-E-04 | `POST /admin/fulfillment/allocations/{id}/pick` | yes | yes | [fulfillment.controller.ts](../../src/modules/fulfillment/presentation/fulfillment.controller.ts) |
| AD-E-04 | `POST /admin/fulfillment/allocations/{id}/unpick` | yes | yes | [fulfillment.controller.ts](../../src/modules/fulfillment/presentation/fulfillment.controller.ts) |
| AD-E-04 | `POST /admin/fulfillment/orders/{order_id}/allocate` | yes | yes | [fulfillment.controller.ts](../../src/modules/fulfillment/presentation/fulfillment.controller.ts) |
| AD-E-04 | `POST /admin/fulfillment/orders/{order_id}/start-preparation` | yes | yes | [fulfillment.controller.ts](../../src/modules/fulfillment/presentation/fulfillment.controller.ts) |
| AD-E-05 | `GET /admin/shipments` | yes | yes | [fulfillment.controller.ts](../../src/modules/fulfillment/presentation/fulfillment.controller.ts) |
| AD-E-05 | `GET /admin/shipments/{id}` | yes | yes | [fulfillment.controller.ts](../../src/modules/fulfillment/presentation/fulfillment.controller.ts) |
| AD-E-05 | `POST /admin/shipments` | yes | yes | [fulfillment.controller.ts](../../src/modules/fulfillment/presentation/fulfillment.controller.ts) |
| AD-E-05 | `POST /admin/shipments/{id}/cancel` | yes | yes | [fulfillment.controller.ts](../../src/modules/fulfillment/presentation/fulfillment.controller.ts) |
| AD-E-05 | `POST /admin/shipments/{id}/handover` | yes | yes | [fulfillment.controller.ts](../../src/modules/fulfillment/presentation/fulfillment.controller.ts) |
| AD-E-05 | `POST /admin/shipments/{id}/mark-ready` | yes | yes | [fulfillment.controller.ts](../../src/modules/fulfillment/presentation/fulfillment.controller.ts) |
| AD-E-05 | `POST /admin/shipments/{id}/refresh-tracking` | yes | yes | [fulfillment.controller.ts](../../src/modules/fulfillment/presentation/fulfillment.controller.ts) |
| AD-E-06 | `GET /admin/shipping-methods` | yes | yes | [shipping-admin.controller.ts](../../src/modules/cart/presentation/shipping-admin.controller.ts) |
| AD-E-06 | `PATCH /admin/shipping-methods/{id}` | yes | yes | [shipping-admin.controller.ts](../../src/modules/cart/presentation/shipping-admin.controller.ts) |
| AD-E-06 | `POST /admin/shipping-methods` | yes | yes | [shipping-admin.controller.ts](../../src/modules/cart/presentation/shipping-admin.controller.ts) |
| AD-E-07 | `GET /admin/returns` | yes | yes | [returns.controller.ts](../../src/modules/returns/presentation/returns.controller.ts) |
| AD-E-07 | `GET /admin/returns/{id}` | yes | yes | [returns.controller.ts](../../src/modules/returns/presentation/returns.controller.ts) |
| AD-E-07 | `GET /admin/returns/{id}/timeline` | yes | yes | [returns.controller.ts](../../src/modules/returns/presentation/returns.controller.ts) |
| AD-E-07 | `POST /admin/returns/{id}/approve` | yes | yes | [returns.controller.ts](../../src/modules/returns/presentation/returns.controller.ts) |
| AD-E-07 | `POST /admin/returns/{id}/receive` | yes | yes | [returns.controller.ts](../../src/modules/returns/presentation/returns.controller.ts) |
| AD-E-07 | `POST /admin/returns/{id}/reject` | yes | yes | [returns.controller.ts](../../src/modules/returns/presentation/returns.controller.ts) |
| AD-E-07 | `POST /admin/returns/{id}/resolve` | yes | yes | [returns.controller.ts](../../src/modules/returns/presentation/returns.controller.ts) |
| AD-E-07 | `POST /admin/returns/{id}/start-inspection` | yes | yes | [returns.controller.ts](../../src/modules/returns/presentation/returns.controller.ts) |
| AD-E-07 | `POST /admin/returns/{id}/start-review` | yes | yes | [returns.controller.ts](../../src/modules/returns/presentation/returns.controller.ts) |
| AD-E-08 | `GET /admin/warranty/claims` | yes | yes | [warranty.controller.ts](../../src/modules/warranty/presentation/warranty.controller.ts) |
| AD-E-08 | `GET /admin/warranty/claims/{id}` | yes | yes | [warranty.controller.ts](../../src/modules/warranty/presentation/warranty.controller.ts) |
| AD-E-08 | `GET /admin/warranty/claims/{id}/timeline` | yes | yes | [warranty.controller.ts](../../src/modules/warranty/presentation/warranty.controller.ts) |
| AD-E-08 | `POST /admin/warranty/claims/{id}/approve` | yes | yes | [warranty.controller.ts](../../src/modules/warranty/presentation/warranty.controller.ts) |
| AD-E-08 | `POST /admin/warranty/claims/{id}/close` | yes | yes | [warranty.controller.ts](../../src/modules/warranty/presentation/warranty.controller.ts) |
| AD-E-08 | `POST /admin/warranty/claims/{id}/receive` | yes | yes | [warranty.controller.ts](../../src/modules/warranty/presentation/warranty.controller.ts) |
| AD-E-08 | `POST /admin/warranty/claims/{id}/reject` | yes | yes | [warranty.controller.ts](../../src/modules/warranty/presentation/warranty.controller.ts) |
| AD-E-08 | `POST /admin/warranty/claims/{id}/resolve` | yes | yes | [warranty.controller.ts](../../src/modules/warranty/presentation/warranty.controller.ts) |
| AD-E-08 | `POST /admin/warranty/claims/{id}/start-repair` | yes | yes | [warranty.controller.ts](../../src/modules/warranty/presentation/warranty.controller.ts) |
| AD-E-08 | `POST /admin/warranty/claims/{id}/start-review` | yes | yes | [warranty.controller.ts](../../src/modules/warranty/presentation/warranty.controller.ts) |

## Decisions kept blocked

- **List, detail and timeline:** no staff Orders controller. For a future read-only slice, use an explicit staff permission, bounded list, source-owned status history, minimal response DTO and denial tests. Existing customer order lookups and checkout credentials cannot be reused as staff access.
- **Allowed actions:** an authoritative result must use the authenticated staff permission and current order state; until the command slices exist, no executable affordance is allowed.
- **Confirm:** the existing payment port corroborates payment and is not an Admin confirmation command. Do not equate manual confirmation with paid or call the payment port to invent that authority.
- **Cancel:** OpenAPI describes `orders.cancel` but this audit found no matching staff controller or seeded permission. Existing customer/guest cancellation is different. Resolve confirmed-order inventory/payment/refund semantics and permission before implementation.
- **Complete:** no staff complete command was found. Delivery is not automatic authority to mark a sale complete. Establish lifecycle and evidence first.
- **Pickup:** no separately named admin pickup method/path was found in the assembled contract. Do not infer a pickup mutation from shipment or shipping-method endpoints.

## Next slices and gates

1. B2: bind exact authority for the four read operations first (list/detail/timeline/allowed actions), including explicit role grants, UUID validation, pagination/redaction, OpenAPI/DTO agreement and deny/allow provider tests.
2. B3: resolve confirm/cancel/complete one command at a time, keeping unsupported commands unavailable. Validate state transition, ownership/role, audit, idempotency, events and consequential side effects before enabling anything; no changes in this PR.
3. B4: quantify remaining DTO, permission, Step-Up and idempotency differences for the 48 existing routes, and close 71-B only with explicit dispositions and exact provider evidence. 71-C is not authorized by this audit.

This PR changes only this history, the task contract and generated catalog. This artifact remains HIGH. Under the [canonical owner-assurance policy](https://github.com/rahemih/Eqcofe/pull/465), this exact version requires a documented internal assessment, separate owner risk acceptance and a later Human Gate. No locks or approvals are inherited. No runtime, OpenAPI, generated SDK, UI, database, workflows, Step72, or Issue #458 changes.

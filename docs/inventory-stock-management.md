# Inventory and stock management API

All paths below are relative to `/api/v1`. Every inventory and stock-management
endpoint requires a bearer token or the existing access-token cookie and the
`ADMIN` or `SUPER_ADMIN` role.

Run `npx prisma migrate deploy` to apply the new migration before using these
routes. The migration creates the `Main Warehouse` default location and copies
current variant stock and reorder levels into its inventory records.

## Inventory

| Method   | Path                            | Purpose                                                                                                  |
| -------- | ------------------------------- | -------------------------------------------------------------------------------------------------------- |
| `POST`   | `/inventory`                    | Create a zero-quantity inventory record for a variant and warehouse                                      |
| `GET`    | `/inventory`                    | List inventory; supports pagination, search, date range, warehouse/product/variant and low-stock filters |
| `GET`    | `/inventory/:id`                | Get one inventory record                                                                                 |
| `PATCH`  | `/inventory/:id`                | Change the reorder threshold; physical or reserved stock must use stock operations                       |
| `DELETE` | `/inventory/:id`                | Soft-delete an empty inventory record                                                                    |
| `GET`    | `/inventory/product/:productId` | Paginated inventory for a product                                                                        |
| `GET`    | `/inventory/variant/:variantId` | Paginated inventory for a variant                                                                        |
| `GET`    | `/inventory/summary`            | Physical, reserved, available, low-stock, and out-of-stock totals                                        |
| `GET`    | `/inventory/low-stock`          | Paginated inventory with positive available stock at/below its threshold                                 |
| `GET`    | `/inventory/out-of-stock`       | Paginated inventory with zero available stock                                                            |
| `GET`    | `/inventory/warehouses`         | List active warehouses                                                                                   |
| `POST`   | `/inventory/warehouses`         | Create a warehouse                                                                                       |
| `PATCH`  | `/inventory/warehouses/:id`     | Update a warehouse name or code                                                                          |
| `DELETE` | `/inventory/warehouses/:id`     | Soft-delete an unused non-default warehouse                                                              |

List routes accept `page` (default `1`), `limit` (default `10`, max `100`),
`sortBy`, `sortOrder`, `searchTerm`, `createdAtFrom`, and `createdAtTo`.
Inventory lists also accept `productId`, `variantId`, `warehouseId`, and
`lowStock`. `availableQuantity` is returned as
`quantityOnHand - quantityReserved`; it is not stored separately.

## Stock operations

| Method             | Path                                  | Purpose                                                             |
| ------------------ | ------------------------------------- | ------------------------------------------------------------------- |
| `POST/GET`         | `/stock/in`                           | Receive one or more variants; GET supports filters and pagination   |
| `GET/PATCH/DELETE` | `/stock/in/:id`                       | Read or edit document metadata; DELETE reverses stock when possible |
| `POST/GET`         | `/stock/out`                          | Remove available stock for a reason                                 |
| `GET/PATCH/DELETE` | `/stock/out/:id`                      | Read or edit metadata; DELETE reverses stock when possible          |
| `POST/GET`         | `/stock/adjustments`                  | Increase, decrease, or correct physical stock                       |
| `GET/PATCH/DELETE` | `/stock/adjustments/:id`              | Read/edit metadata or apply a reversal                              |
| `POST/GET`         | `/stock/transfers`                    | Create/list warehouse transfers                                     |
| `GET/PATCH/DELETE` | `/stock/transfers/:id`                | Read/edit metadata/cancel a non-completed transfer                  |
| `PATCH`            | `/stock/transfers/:id/status`         | Approve, dispatch, complete, or cancel a transfer                   |
| `POST/GET`         | `/stock/reservations`                 | Reserve stock with an order ID or idempotency key                   |
| `GET/DELETE`       | `/stock/reservations/:id`             | Read or release an active reservation                               |
| `PATCH`            | `/stock/reservations/:id/release`     | Release reserved quantities                                         |
| `PATCH`            | `/stock/reservations/:id/confirm`     | Deduct physical stock and reserved quantity                         |
| `GET`              | `/stock/movements`                    | Paginated, immutable stock movement history                         |
| `GET`              | `/stock/movements/:id`                | Read one immutable movement                                         |
| `GET`              | `/stock/product/:productId/movements` | Paginated movement history for a product                            |

Stock operation lists accept `page`, `limit`, `sortBy`, `sortOrder`,
`searchTerm`, `createdAtFrom`, `createdAtTo`, `status`, `warehouseId`, and
`variantId`. Movement lists additionally accept `movementType`, `productId`,
and `variantId`. All list limits are capped at `100`.

Stock-in, stock-out, and adjustment requests apply immediately. Their PATCH
routes only edit document metadata, never quantities. DELETE reverses stock in
the same transaction and marks the record cancelled; a reversal is rejected if
it would violate available/reserved stock. Transfer stock is deducted only on
`IN_TRANSIT` and received only on `COMPLETED`. The only valid forward statuses
are `PENDING -> APPROVED -> IN_TRANSIT -> COMPLETED`; pending/approved transfers
can be cancelled, and an in-transit cancellation restores the source once.
Completed transfers cannot be deleted.

Reservation `POST` is idempotent by `orderId` (or `idempotencyKey` when there is
no order). Repeating an order reservation returns its existing record. Confirm
and release operations are serialized and can only process an active
`RESERVED` record once. No order lifecycle service currently exists in this
repository, so the existing order workflow must call these reservation
endpoints when that integration is added.

Stock-in, stock-out, adjustment, and transfer creation accept an optional
`idempotencyKey`. Stock-in also uses its reference as a retry key when no key is
provided; order-related stock-out uses its `orderId`.

## Example requests

Receive stock:

```http
POST /api/v1/stock/in
Authorization: Bearer <access-token>
Content-Type: application/json
```

```json
{
  "warehouseId": "c0a80101-0000-4000-8000-000000000001",
  "supplier": "Acme Supply",
  "reference": "PO-2026-0042",
  "idempotencyKey": "purchase-0042",
  "items": [
    {
      "variantId": "c0a80101-0000-4000-8000-000000000002",
      "quantity": 25,
      "unitCost": 12.5
    }
  ]
}
```

Stock-out:

```json
{
  "reason": "DAMAGED",
  "note": "Damage found during inspection",
  "items": [
    {
      "variantId": "c0a80101-0000-4000-8000-000000000002",
      "quantity": 2
    }
  ]
}
```

Adjustment (for `CORRECTION`, `quantity` is the desired physical quantity):

```json
{
  "warehouseId": "c0a80101-0000-4000-8000-000000000001",
  "reason": "Cycle count on 2026-12-13",
  "idempotencyKey": "cycle-count-2026-12-13-variant-002",
  "items": [
    {
      "variantId": "c0a80101-0000-4000-8000-000000000002",
      "adjustmentType": "CORRECTION",
      "quantity": 20
    }
  ]
}
```

Transfer:

```json
{
  "sourceWarehouseId": "c0a80101-0000-4000-8000-000000000001",
  "destinationWarehouseId": "c0a80101-0000-4000-8000-000000000003",
  "reason": "Replenish branch",
  "idempotencyKey": "branch-replenishment-0042",
  "items": [
    {
      "variantId": "c0a80101-0000-4000-8000-000000000002",
      "quantity": 5
    }
  ]
}
```

Reserve order stock:

```json
{
  "orderId": "c0a80101-0000-4000-8000-000000000004",
  "items": [
    {
      "variantId": "c0a80101-0000-4000-8000-000000000002",
      "quantity": 2
    }
  ]
}
```

Successful responses use the existing envelope:

```json
{
  "success": true,
  "message": "Stock-in transaction completed.",
  "statusCode": 201,
  "data": {
    "id": "c0a80101-0000-4000-8000-000000000005",
    "type": "STOCK_IN",
    "status": "COMPLETED",
    "items": []
  }
}
```

## Postman scenarios

1. Sign in as an admin and save the access token in a collection variable.
2. `GET /inventory/warehouses`; use the default warehouse for stock-in.
3. `POST /stock/in` for a new variant; verify inventory on hand and the
   `STOCK_IN` movement.
4. `POST /stock/reservations` twice with the same `orderId`; verify the second
   response returns the existing reservation and reserved quantity is not
   doubled.
5. Confirm the reservation; verify on-hand and reserved quantities both fall,
   available quantity remains consistent, and an `ORDER_DEDUCTION` movement is
   recorded. Repeat confirm and verify no second deduction.
6. Attempt a stock-out larger than available quantity; expect `409 Conflict`
   and no movement.
7. Create two warehouses, create a transfer, approve, dispatch, and complete
   it. Verify source stock changes only at dispatch and destination stock only
   at completion. Repeat each status request and verify no duplicate movement.
8. Cancel a pending transfer and verify no stock changes. Cancel an in-transit
   transfer and verify the source is restored exactly once.
9. Create a correction adjustment; verify previous, adjusted, and resulting
   quantities. Delete it and verify a reversal movement and cancelled status.
10. Request `GET /stock/movements`; verify pagination/filtering and that there
    are no update/delete routes for movement history.
11. Try invalid UUIDs, negative/zero item quantities, a reserved quantity
    larger than stock, mismatched dates, unknown query parameters, and a
    non-admin token; expect validation or authorization errors.

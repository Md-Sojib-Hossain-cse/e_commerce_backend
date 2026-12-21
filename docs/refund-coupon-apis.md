# Refund, Coupon, and Coupon Usage APIs

All endpoints are under `/api/v1`. Requests and responses use JSON unless noted.
Paginated endpoints use `page` (default `1`) and `limit` (default `10`, maximum
`100`) and return:

```json
{
  "success": true,
  "message": "Records retrieved successfully.",
  "statusCode": 200,
  "data": [],
  "meta": { "total": 0, "page": 1, "limit": 10, "totalPages": 0 }
}
```

Errors use the existing global error response: `success`, `statusCode`,
`message`, and `name`, with `errors` for request validation details.

## Refunds

`CUSTOMER` means an authenticated customer can act only on their own order or
refund. `ADMIN` and `SUPER_ADMIN` are the only management roles.

| Method | Endpoint | Roles | Purpose |
| --- | --- | --- | --- |
| `POST` | `/refunds/order/:orderId` | CUSTOMER | Request a refund for an owned order |
| `GET` | `/refunds/my` | CUSTOMER | List the caller's refunds |
| `GET` | `/refunds` | ADMIN, SUPER_ADMIN | Search/filter all refunds |
| `GET` | `/refunds/:id` | CUSTOMER (owner), ADMIN, SUPER_ADMIN | Get one refund |
| `GET` | `/refunds/order/:orderId` | CUSTOMER (owner), ADMIN, SUPER_ADMIN | Get an order's refund |
| `GET` | `/refunds/user/:userId` | ADMIN, SUPER_ADMIN | List a user's refunds |
| `GET` | `/refunds/stats` | ADMIN, SUPER_ADMIN | Refund totals grouped by status |
| `PATCH` | `/refunds/:id` | CUSTOMER (owner) | Change description while pending |
| `PATCH` | `/refunds/:id/cancel` | CUSTOMER (owner) | Cancel a pending request |
| `PATCH` | `/refunds/:id/approve` | ADMIN, SUPER_ADMIN | Approve a pending request |
| `PATCH` | `/refunds/:id/reject` | ADMIN, SUPER_ADMIN | Reject a pending request |
| `PATCH` | `/refunds/:id/process` | ADMIN, SUPER_ADMIN | Move an approved refund to processing |
| `PATCH` | `/refunds/:id/fail` | ADMIN, SUPER_ADMIN | Mark a processing refund failed |

### Request examples

```http
POST /api/v1/refunds/order/550e8400-e29b-41d4-a716-446655440000
Authorization: Bearer <customer-token>
Content-Type: application/json
```

```json
{
  "amount": 49.95,
  "description": "Item arrived damaged"
}
```

`amount` is optional; when omitted, it defaults to the full recorded payment
amount. A request requires a paid order and can be created only once per order.
The response is the refund object (including its order and payment summaries)
with status `201`.

The customer may edit only the description while the refund is pending:

```json
{ "description": "Updated details", "unknown": "rejected by validation" }
```

To clear it, send `{ "description": null }`. Approve, reject, process, fail, and
cancel actions take no request body.

### Refund list and statistics query parameters

`GET /refunds`, `/refunds/my`, and `/refunds/user/:userId` accept:

```text
?page=2&limit=20&status=PENDING&orderId=<uuid>&userId=<uuid>
&searchTerm=R123&createdAtFrom=2026-12-01T00:00:00.000Z
&createdAtTo=2026-12-31T23:59:59.000Z
```

Valid `status` values are `PENDING`, `APPROVED`, `REJECTED`, `PROCESSING`,
`COMPLETED`, `FAILED`, and `CANCELLED`. The `userId` filter on admin lists
matches either the recorded requester or the order owner. `GET /refunds/stats`
accepts `createdAtFrom` and `createdAtTo`. Statistics contain `total`,
`completedAmount`, and `byStatus` entries with status, count, and amount.

The payment module's existing manager operation remains available:

| Method | Endpoint | Roles | Purpose |
| --- | --- | --- | --- |
| `PATCH` | `/payment/:paymentId/refund` | ADMIN, SUPER_ADMIN | Create a pending refund for a payment |
| `PATCH` | `/payment/refund/:refundId/status` | ADMIN, SUPER_ADMIN | Approve, reject, process, fail, or cancel |

The payment operation accepts `{"amount":49.95,"description":"Reason"}`.
Although `COMPLETED` remains a schema status, the status endpoint rejects it:
there is no payment-gateway refund integration or verified gateway callback in
this project. The APIs therefore never mark a refund or payment successfully
refunded without gateway confirmation.

## Coupons

| Method | Endpoint | Roles | Purpose |
| --- | --- | --- | --- |
| `POST` | `/coupons` | ADMIN, SUPER_ADMIN | Create a coupon |
| `GET` | `/coupons` | ADMIN, SUPER_ADMIN | Search/filter coupons |
| `GET` | `/coupons/active` | Public | List currently usable coupons |
| `GET` | `/coupons/expired` | ADMIN, SUPER_ADMIN | List expired coupons |
| `GET` | `/coupons/upcoming` | ADMIN, SUPER_ADMIN | List coupons with a future start date |
| `GET` | `/coupons/stats` | ADMIN, SUPER_ADMIN | Coupon and usage totals |
| `GET` | `/coupons/:id` | CUSTOMER, ADMIN, SUPER_ADMIN | Get a coupon by ID |
| `GET` | `/coupons/code/:code` | CUSTOMER, ADMIN, SUPER_ADMIN | Get a coupon by code |
| `POST` | `/coupons/validate` | CUSTOMER | Check eligibility and calculate discount |
| `PATCH` | `/coupons/:id` | ADMIN, SUPER_ADMIN | Update coupon fields |
| `PATCH` | `/coupons/:id/status` | ADMIN, SUPER_ADMIN | Change status |
| `DELETE` | `/coupons/:id` | ADMIN, SUPER_ADMIN | Soft-delete and deactivate |

### Create/update example

```json
{
  "code": "WELCOME10",
  "name": "Welcome discount",
  "description": "10% off a qualifying order",
  "type": "PERCENTAGE",
  "value": 10,
  "maxDiscount": 25,
  "minOrderAmount": 50,
  "usageLimit": 100,
  "usagePerUser": 1,
  "startsAt": "2026-12-20T00:00:00.000Z",
  "expiresAt": "2027-01-20T23:59:59.000Z",
  "firstOrderOnly": true,
  "status": "ACTIVE"
}
```

`type` is `PERCENTAGE` or `FIXED_AMOUNT`; `status` is `ACTIVE`, `INACTIVE`, or
`EXPIRES`. Values and optional monetary limits must be non-negative, and
`value`/`maxDiscount` must be positive. Percentage `value` cannot exceed 100.
Dates may be null; when both are supplied, `startsAt` cannot follow `expiresAt`.
Codes are trimmed, stored uppercase by this API, and checked case-insensitively
for duplicates.

`PATCH /coupons/:id/status` body:

```json
{ "status": "ACTIVE" }
```

`DELETE` is a soft delete; it sets `isDeleted=true` and deactivates the coupon.

### Coupon list and validation queries

Admin coupon list and active/expired/upcoming lists accept:

```text
?page=1&limit=10&status=ACTIVE&type=PERCENTAGE&searchTerm=WELCOME
```

Validation body:

```json
{ "code": "welcome10", "orderAmount": 120.00 }
```

A valid response's `data` contains `valid`, `couponId`, normalized `code`,
`type`, `value`, `orderAmount`, `discountAmount`, `discountedOrderAmount`, and
`remainingGlobalUses` (`null` for unlimited use). Invalid, inactive, upcoming,
expired, exhausted, below-minimum, or per-user-ineligible coupons return an
error rather than a success-shaped invalid response.

## Coupon usages

Coupon usage rows are created atomically by the existing order checkout
transaction. There is intentionally no public/admin create endpoint: allowing
arbitrary creation would permit usage rows unrelated to a successful order and
would desynchronize usage limits.

| Method | Endpoint | Roles | Purpose |
| --- | --- | --- | --- |
| `GET` | `/coupon-usages` | ADMIN, SUPER_ADMIN | Filtered usage report |
| `GET` | `/coupon-usages/my` | CUSTOMER | Caller’s own usage history |
| `GET` | `/coupon-usages/:id` | CUSTOMER (owner), ADMIN, SUPER_ADMIN | Get one usage |
| `GET` | `/coupon-usages/coupon/:couponId` | ADMIN, SUPER_ADMIN | Usage history by coupon |
| `GET` | `/coupon-usages/user/:userId` | ADMIN, SUPER_ADMIN | Usage history by user |
| `GET` | `/coupon-usages/order/:orderId` | CUSTOMER (owner), ADMIN, SUPER_ADMIN | Usage associated with an order |
| `GET` | `/coupon-usages/stats` | ADMIN, SUPER_ADMIN | Usage totals and per-coupon breakdown |
| `GET` | `/coupon-usages/coupon/:couponId/stats` | ADMIN, SUPER_ADMIN | Statistics for one coupon |
| `GET` | `/coupon-usages/coupon/:couponId/count` | ADMIN, SUPER_ADMIN | Total active usage count |
| `GET` | `/coupon-usages/my/coupon/:couponId/count` | CUSTOMER | Caller's usage count for one coupon |
| `GET` | `/coupon-usages/coupon/:couponId/user/:userId/count` | ADMIN, SUPER_ADMIN | One user's usage count for a coupon |

Usage list/history and statistics endpoints accept:

```text
?page=1&limit=20&couponId=<uuid>&userId=<uuid>&orderId=<uuid>
&couponCode=WELCOME&usedAtFrom=2026-12-01T00:00:00.000Z
&usedAtTo=2026-12-31T23:59:59.000Z
```

Usage list responses include the coupon, user, and order summaries. Statistics
contain `total`, `totalDiscount`, and a `byCoupon` breakdown. Count responses
contain `couponId`, optional `userId`, and `count`.

## Business rules and schema limitations

- Refund creation requires an existing order/payment, a `PAID` payment, a
  positive amount no greater than the original payment, and no existing refund.
  The unique order/payment fields mean only one refund record can ever exist
  for an order/payment, including after cancellation or soft deletion.
- Refund transitions are pending → approved/rejected/cancelled and approved →
  processing/cancelled. Processing may become failed. Completion is withheld
  until verified gateway integration is implemented.
- Customer refund access is tied to the authenticated user and order ownership.
  Guest orders have no authenticated requester flow.
- Coupon discount calculations use Prisma Decimal, honor percentage/fixed
  discounts, maximum discount, minimum order amount, global/per-user limits,
  first-order-only, and never exceed the eligible order amount. Checkout remains
  the authoritative validation and usage-recording path.
- Coupons have no product/category restriction fields, so no such restrictions
  are exposed. Guest checkout cannot enforce per-user or first-order-only
  limits; coupons with those restrictions require an authenticated customer.
- Soft-deleted coupon codes remain reserved by the database's unique `code`
  constraint and cannot be reused.
- The approved Prisma migration adds nullable `requestedBy` and makes
  `processedBy` nullable so a pending request is not recorded as already
  processed. Apply it in deployed environments before using the refund APIs.
- The model has no rejection-reason or reviewer-attribution field, and
  `processedBy` is not a foreign key. Add these audit fields and a gateway
  callback/idempotency mechanism only with approval.

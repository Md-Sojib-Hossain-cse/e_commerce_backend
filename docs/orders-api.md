# Orders, Order Items, and Order Addresses

The order APIs use the existing Prisma models. They do not add or modify
database models, enums, or migrations. Examples below omit the application's
global API prefix.

## Checkout behavior

1. Authenticate as a `CUSTOMER`. Checkout can use the whole cart or an
   explicit selection of variant IDs and quantities.
2. Call `POST /orders` with `source: "CART"` and either a saved `addressId` or
   a complete delivery-address snapshot. The `items` field is not allowed for
   this source.
3. Or call `POST /orders` with `source: "CHECKOUT"`, a non-empty `items` list,
   and either address form. Each variant can appear only once. The user ID,
   prices, totals, and product details are never accepted from the request.
4. In one Prisma transaction, checkout locks the customer's cart, reloads
   current variants and prices, validates an optional coupon, creates the
   order, item snapshots, address snapshot, and stock reservation.
5. CART checkout clears all cart items. CHECKOUT checkout removes only the
   purchased quantities from matching cart rows, leaving unrelated items and
   any remaining quantity in the cart.
6. Order customer name and email are copied from the authenticated profile;
   the profile phone is used when available, otherwise the delivery-address
   phone is used.
7. The reservation is recorded through the existing `StockOperations`,
   `StockOperationItems`, `Inventories`, and `StockManagements` workflow.
8. An admin confirms the order with `PATCH /orders/:id/confirm`. Moving it to
   `PROCESSING` consumes the reservation and creates the stock-deduction
   movement. Cancelling or failing a pending/confirmed order releases its
   reservation and reverses the coupon usage.

The selected checkout pricing policy currently sets `shippingCost` and
`taxAmount` to `0`; no shipping/tax rules or settings keys exist in the project.
Checkout creates initial `PENDING` Payment and Shipping records. Guest checkout
is supported, but it requires an inline address and never accepts `addressId`.
Guest orders can be looked up by submitting both order number and customer
email to `POST /orders/guest/lookup`. Online payment initiation only marks a
payment as `PROCESSING`; no gateway provider is configured in this project, so
an authorized administrator must verify externally initiated payments. COD
payments are marked `PAID` when delivery is completed. Refund requests remain
`PENDING` until an administrator records the external refund lifecycle.

Order item and address snapshots are read-only after placement. They have no
ordinary update or delete endpoints, preserving historical order and delivery
details.

Order numbers are generated as 15-character random identifiers and checked for
collisions under a transaction-scoped PostgreSQL advisory lock. The current
`Orders.orderNumber` field is not declared `@unique`; therefore direct database
writes outside this API are not protected by a database uniqueness constraint.

Cancellation and failure are permitted only before `PROCESSING`. After stock is
deducted, use the existing stock-management process for any physical return;
the order-status API does not automatically put returned goods back into stock.
An order can only be deleted if it is an empty, unprocessed pending record.
Orders created by checkout contain items and a reservation, so they cannot be
deleted; cancel them instead.

## Routes

The canonical routes are under `/orders`. Existing singular `/order` routes
remain available for compatibility. Customer reads are restricted to the
authenticated customer's own records; administrative reads require `ADMIN` or
`SUPER_ADMIN`.

### Orders

| Method | Path | Access | Purpose |
|---|---|---|---|
| `POST` | `/orders` | Customer | Place an order from the cart or selected variants |
| `POST` | `/orders/guest-checkout` | Public | Place a guest order with submitted items and address |
| `POST` | `/orders/guest/lookup` | Public | Look up a guest order using order number and customer email |
| `GET` | `/orders` | Customer/Admin | List own orders or all orders, by role |
| `GET` | `/orders/:id` | Customer/Admin | Get an owned order or an admin-visible order |
| `GET` | `/orders/number/:orderNumber` | Customer/Admin | Get by number with ownership checks |
| `GET` | `/orders/:orderId/items` | Customer/Admin | Read order item snapshots |
| `GET` | `/orders/:orderId/address` | Customer/Admin | Read delivery address snapshot |
| `PATCH` | `/orders/:id/cancel` | Customer/Admin | Cancel subject to status and ownership rules |
| `GET` | `/orders/my` | Customer | List the customer's own orders |
| `GET` | `/orders/my/:id` | Customer | Get own order by UUID |
| `GET` | `/orders/my/number/:orderNumber` | Customer | Get own order by order number |
| `PATCH` | `/orders/my/:id/cancel` | Customer | Cancel own pending/confirmed order |
| `PATCH` | `/orders/:id/update` | Admin | Update permitted contact/note fields |
| `PATCH` | `/orders/:id/status` | Admin | Apply a valid order-status transition |
| `PATCH` | `/orders/:id/confirm` | Admin | Confirm a pending order |
| `DELETE` | `/orders/:id` | Admin | Delete only an empty, unprocessed pending order |

### Shipping

| Method | Path | Access | Purpose |
|---|---|---|---|
| `GET` | `/shipping/track/:trackingNumber` | Public | Public tracking lookup |
| `GET` | `/shipping/my/order/:orderId` | Customer | Get owned shipment |
| `GET` | `/shipping` | Admin | Paginated shipment list |
| `GET` | `/shipping/order/:orderId` | Admin | Get shipment by order |
| `GET` | `/shipping/:id` | Admin | Get shipment by ID |
| `PATCH` | `/shipping/:id` | Admin | Update courier/tracking details |
| `PATCH` | `/shipping/:id/status` | Admin | Update shipment status and synchronize the order |

### Payments

| Method | Path | Access | Purpose |
|---|---|---|---|
| `GET` | `/payment/my/order/:orderId` | Customer | Get owned payment |
| `POST` | `/payment/initiate/:orderId` | Customer | Mark non-COD payment as processing; no gateway call is configured |
| `GET` | `/payment` | Admin | Paginated payment list |
| `GET` | `/payment/order/:orderId` | Admin | Get payment by order |
| `GET` | `/payment/:id` | Admin | Get payment by ID |
| `PATCH` | `/payment/:id/verify` | Admin | Set PAID, FAILED, or CANCELLED after verification |
| `PATCH` | `/payment/:id/refund` | Admin | Create a pending refund record |
| `PATCH` | `/payment/refund/:id/status` | Admin | Advance refund status; completed refunds update payment status |

Order-list query parameters: `page`, `limit` (maximum 100), `sortBy`,
`sortOrder`, `searchTerm`, `status`, `userId` (admin only), `createdAtFrom`,
and `createdAtTo`.

Allowed status transitions:

```text
PENDING -> CONFIRMED | CANCELLED | FAILED
CONFIRMED -> PROCESSING | CANCELLED | FAILED
PROCESSING -> READY_TO_SHIP
READY_TO_SHIP -> SHIPPED
SHIPPED -> OUT_FOR_DELIVERY
OUT_FOR_DELIVERY -> DELIVERED
DELIVERED -> RETURNED
```

### Order items

| Method | Path | Access | Purpose |
|---|---|---|---|
| `GET` | `/order-item/my/order/:orderId` | Customer | List items for own order |
| `GET` | `/order-item/my/:id` | Customer | Get item only if its order belongs to customer |
| `GET` | `/order-item` | Admin | Paginated/filterable item list |
| `GET` | `/order-item/order/:orderId` | Admin | List items for an order |
| `GET` | `/order-item/:id` | Admin | Get item by UUID |

Item-list query parameters: `page`, `limit`, `sortBy`, `sortOrder`,
`searchTerm`, `orderId`, `variantId`, `orderStatus`, `createdAtFrom`, and
`createdAtTo`.

### Order addresses

| Method | Path | Access | Purpose |
|---|---|---|---|
| `GET` | `/order-address/my/order/:orderId` | Customer | Get delivery snapshot for own order |
| `GET` | `/order-address` | Admin | Paginated/filterable address list |
| `GET` | `/order-address/order/:orderId` | Admin | Get address by order UUID |
| `GET` | `/order-address/:id` | Admin | Get address by UUID |
| `PATCH` | `/order-address/:id` | Customer/Admin | Update only while the order is pending or confirmed |

Address-list query parameters: `page`, `limit`, `sortBy`, `sortOrder`,
`searchTerm`, `orderId`, `city`, `district`, `country`, `createdAtFrom`, and
`createdAtTo`.

## Request examples

### Place a guest order

`POST /orders/guest-checkout`

```json
{
  "source": "CHECKOUT",
  "customerName": "Guest Customer",
  "customerEmail": "guest@example.com",
  "customerPhone": "+8801700000000",
  "paymentMethod": "CASH_ON",
  "shippingAddress": {
    "name": "Guest Customer",
    "phone": "+8801700000000",
    "addressLine": "12 Example Road",
    "city": "Dhaka",
    "district": "Dhaka",
    "postalCode": "1207",
    "country": "Bangladesh",
    "landmark": "Near the market"
  },
  "items": [
    {
      "variantId": "c0a80101-0000-4000-8000-000000000002",
      "quantity": 2
    }
  ]
}
```

### Look up a guest order

`POST /orders/guest/lookup`

```json
{
  "orderNumber": "O0123456789ABCD",
  "customerEmail": "guest@example.com"
}
```

### Place an order from the cart using a saved address

`POST /orders`

```json
{
  "source": "CART",
  "addressId": "c0a80101-0000-4000-8000-000000000001",
  "couponCode": "WELCOME10",
  "customerNote": "Please call before delivery."
}
```

The customer must own the saved address. Alternatively, submit a new address snapshot:

```json
{
  "source": "CART",
  "shippingAddress": {
    "name": "Ayesha Rahman",
    "phone": "+8801700000000",
    "addressLine": "12 Example Road",
    "city": "Dhaka",
    "district": "Dhaka",
    "postalCode": "1207",
    "country": "Bangladesh",
    "landmark": "Near the market",
    "deliveryInstructions": "Call on arrival."
  }
}
```

For selected-item checkout, send:

```json
{
  "source": "CHECKOUT",
  "addressId": "c0a80101-0000-4000-8000-000000000001",
  "items": [
    {
      "variantId": "c0a80101-0000-4000-8000-000000000002",
      "quantity": 2
    }
  ]
}
```

`source: "CHECKOUT"` requires 1–100 unique variant IDs. `source: "CART"`
rejects an `items` field. Prices, discounts, totals, product details, and user
identity always come from authenticated/database records.

### Update permitted order fields (admin)

`PATCH /orders/:id/update`

```json
{
  "customerPhone": "+8801700000000",
  "adminNote": "Customer confirmed delivery instructions."
}
```

### Confirm or progress an order (admin)

```http
PATCH /orders/:id/confirm
```

```http
PATCH /orders/:id/status
Content-Type: application/json
```

```json
{
  "status": "PROCESSING"
}
```

## Postman verification scenarios

1. Sign in as a customer; add an active in-stock variant to `/cart-item`.
2. Place an order with a saved address. Confirm the response includes order
   totals, item snapshots, address snapshot, and a `RESERVED` stock operation.
3. Confirm the cart is empty after success. Submit checkout again and verify it
   does not create another order from the cleared cart.
4. Attempt checkout with a quantity greater than available stock; verify
   `409 Conflict` and that no order, reservation, coupon usage, or cart change
   is committed.
5. Attempt to access another customer's order, item, or address; verify the
   API responds as not found rather than disclosing ownership.
6. Cancel a pending/confirmed order; verify reserved quantity is released, a
   `RESERVATION_RELEASE` movement is recorded, and coupon usage is reversed.
7. Confirm an order, then transition to `PROCESSING`; verify physical quantity
   is deducted exactly once and an `ORDER_DEDUCTION` movement is recorded.
8. Attempt cancellation after `PROCESSING`; verify `409 Conflict`.
9. Attempt an invalid status jump (for example `PENDING` directly to
   `SHIPPED`); verify `409 Conflict`.
10. Submit a selected-item checkout and verify only purchased cart quantities
    are removed while unrelated cart items remain.
11. Verify order-item and order-address APIs expose no write operations.
12. Try invalid UUIDs, duplicate selected variants, unknown body fields,
    `limit=101`, and reversed date
    ranges; verify Zod validation rejects them.

Successful responses use the existing envelope:

```json
{
  "success": true,
  "message": "Order placed successfully.",
  "statusCode": 201,
  "data": {}
}
```

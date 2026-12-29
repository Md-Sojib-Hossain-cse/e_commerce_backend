# Database and Prisma Development Rules

## 1. Database Overview

The backend uses:

- PostgreSQL as the relational database.
- Prisma ORM for database access.
- TypeScript for application development.

The existing Prisma schema is the source of truth for database models, relationships, enums, and constraints.

Never assume a model or field exists without inspecting the actual schema.

## 2. Prisma Schema Rules

Before implementing database-related functionality:

1. Inspect prisma/schema.prisma.
2. Identify the relevant models.
3. Inspect model relationships.
4. Inspect enums.
5. Inspect unique constraints.
6. Inspect nullable fields.
7. Inspect indexes.
8. Understand existing database behavior.

Rules:

- Follow existing naming conventions.
- Reuse existing models and relations.
- Avoid duplicate fields.
- Avoid unnecessary schema changes.
- Preserve existing relationships.
- Use appropriate indexes where justified.
- Keep referential integrity in mind.

Do not modify existing models or relations without understanding the impact.

## 3. Prisma Query Rules

Use the existing Prisma client.

Rules:

- Use Prisma-generated types.
- Avoid using `any`.
- Prefer `select` when only specific fields are needed.
- Use `include` only when related records are required.
- Avoid unnecessary nested queries.
- Avoid N+1 query patterns.
- Handle nullable values correctly.
- Handle unique constraints appropriately.
- Use appropriate filtering and sorting.
- Use pagination for collection endpoints.

Do not manually construct database types that duplicate Prisma-generated types unnecessarily.

## 4. Type Safety

Follow Prisma-generated TypeScript types.

Important considerations:

- Prisma Decimal values.
- Nullable database fields.
- Optional relation fields.
- Enum values.
- Composite unique constraints.
- Generated input and output types.
- Exact optional property types.

Rules:

- Do not assume Decimal is a normal JavaScript number.
- Convert values explicitly when the API response requires a string or number.
- Avoid unsafe type assertions.
- Handle null and undefined separately where required.
- Use correct Prisma where, select, include, and orderBy types.

Do not suppress TypeScript errors without understanding their cause.

## 5. Soft Deletion

The project uses `isDeleted` for soft deletion.

Rules:

- Follow the existing soft-delete implementation.
- Exclude deleted records from normal queries where appropriate.
- Check `isDeleted: false` when retrieving active resources.
- Apply soft deletion instead of permanent deletion when required.
- Preserve deleted records where historical or relational integrity requires them.
- Do not accidentally return deleted records through nested relations.
- Follow existing conventions when restoring records.

Do not introduce a different soft-delete strategy without authorization.

## 6. Database Transactions

Use Prisma transactions when multiple database operations must be atomic.

Typical cases:

- Creating orders and order items.
- Updating inventory.
- Applying coupon usage.
- Recording payments.
- Processing refunds.
- Updating related records.

Rules:

- Use `$transaction` appropriately.
- Keep transactions focused.
- Avoid unnecessary long-running transactions.
- Avoid external API calls inside database transactions when possible.
- Handle transaction failures.
- Prevent inconsistent partial updates.

## 7. Relationship Management

Before creating or updating related records:

- Inspect the actual relation definitions.
- Understand one-to-one, one-to-many, and many-to-many relations.
- Use Prisma relation operations correctly.
- Respect foreign-key constraints.
- Respect unique constraints.
- Use composite unique keys when required.

Do not assume a relation can be updated using a simple `{ id }` object. Check the generated Prisma unique input type.

## 8. Filtering, Sorting, and Pagination

Follow existing API query conventions.

When implementing collection endpoints:

- Support appropriate pagination.
- Validate page and limit.
- Apply filtering at the database query level.
- Support only explicitly allowed sorting fields.
- Validate sort direction.
- Avoid accepting arbitrary Prisma field names from clients.
- Keep result metadata consistent.

Where applicable:

- Use `skip` and `take`.
- Use `where`.
- Use `orderBy`.
- Use `count` for pagination metadata.

Avoid loading an entire table into memory to filter results.

## 9. Data Integrity

Enforce data integrity through:

- Prisma constraints.
- Database constraints.
- Transactions.
- Service-level business rules.
- Validation.

Important e-commerce examples:

- A product must reference valid categories.
- Order items must preserve the correct order information.
- Coupon usage must respect configured limits.
- Payment records must remain associated with valid orders.
- Refund amounts must respect the refundable amount.
- Inventory must not become inconsistent.

Never rely exclusively on frontend validation for database integrity.

## 10. Decimal and Monetary Values

Prisma Decimal may be used for monetary fields.

Rules:

- Avoid unsafe floating-point arithmetic for financial calculations.
- Preserve monetary precision.
- Follow existing Decimal handling utilities and conventions.
- Convert Decimal values consistently when preparing API responses.
- Validate currency and monetary amounts.
- Calculate authoritative order totals on the backend.

Do not silently convert monetary values in ways that introduce rounding errors.

## 11. Migration Rules

Database schema changes require special care.

Before creating a migration:

1. Inspect the current schema.
2. Understand existing production data.
3. Check related models and constraints.
4. Identify possible breaking changes.
5. Explain the migration impact.

Rules:

- Never delete existing migrations.
- Never reset a database containing important data.
- Never run destructive migration commands without explicit permission.
- Avoid unnecessary migrations.
- Preserve existing data.
- Prefer safe, incremental changes.
- Keep schema and migration history consistent.

Do not execute database reset, drop, or destructive migration commands automatically.

## 12. Seeding Rules

When modifying seed data:

- Preserve existing seed functionality.
- Avoid duplicate records.
- Use stable unique identifiers where appropriate.
- Make seed operations safe to repeat when practical.
- Do not use production customer data in development seeds.
- Do not overwrite important existing data without permission.

## 13. Query Performance

Consider:

- Appropriate database indexes.
- Pagination.
- Selective relation loading.
- Query count.
- Filtering at the database level.
- Transaction scope.
- Avoiding repeated queries.

Do not introduce caching or complex database optimizations without a clear performance reason.

## 14. AI Coding Agent Rules

Before database modifications:

- Inspect Prisma schema.
- Inspect generated Prisma types when relevant.
- Inspect related service implementations.
- Inspect migration history when relevant.
- Explain the proposed schema or migration changes.

Never:

- Modify schema without permission.
- Delete migration files.
- Reset the database without permission.
- Remove existing relations casually.
- Change field types without assessing compatibility.
- Introduce duplicate models.
- Ignore Prisma-generated TypeScript errors.

After changes:

- Report schema modifications.
- Report migration files created.
- Report whether database commands were executed.
- Report TypeScript and validation results.

## 15. Final Database Principle

Preserve database integrity and existing data.

The actual Prisma schema and database constraints take precedence over assumptions in this document.

Inspect first. Understand relations. Make minimal and safe changes.

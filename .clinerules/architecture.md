# Backend Architecture Rules

## 1. Architecture Overview

This project follows a modular, layered backend architecture using:

Route → Middleware → Controller → Service → Prisma → PostgreSQL

The architecture must prioritize:
- Separation of concerns.
- Reusability.
- Maintainability.
- Scalability.
- Testability.
- Low coupling between modules.
- Consistent API behavior.

The existing repository implementation is the source of truth. Do not restructure existing code simply to match an example architecture.

## 2. Module-Based Architecture

Organize business functionality into independent modules.

Examples:
- auth
- user
- address
- category
- brand
- sizeChart
- product
- cart
- coupon
- order
- payment
- refund
- review
- shipping

Inspect the actual repository before creating or renaming modules.

Each module should own its related:
- Routes.
- Controllers.
- Services.
- Validation schemas.
- Constants.
- Types, when needed.

Typical module structure:

module/
├── module.route.ts
├── module.controller.ts
├── module.service.ts
├── module.validation.ts
└── module.constant.ts

Do not create unnecessary files when a module does not need them.

## 3. Route Layer

Responsibilities:
- Define API endpoints.
- Attach authentication middleware.
- Attach authorization middleware.
- Attach request validation middleware.
- Connect endpoints to controllers.
- Follow REST API conventions.

Rules:
- Do not write business logic in route files.
- Do not perform Prisma queries in routes.
- Keep route definitions readable.
- Preserve existing endpoint URLs and HTTP methods unless a change is requested.

## 4. Middleware Layer

Middleware handles shared request-processing responsibilities.

Examples:
- Authentication.
- Role-based authorization.
- Request validation.
- Rate limiting.
- Error handling.
- File upload handling.

Rules:
- Reuse existing middleware.
- Avoid duplicating middleware logic.
- Keep middleware focused on its responsibility.
- Do not bypass existing authentication or authorization checks.
- Do not introduce middleware that duplicates existing functionality.

## 5. Controller Layer

Responsibilities:
- Receive Express requests.
- Extract request body, query, params, and authenticated user information.
- Call the appropriate service.
- Return responses using existing response utilities.
- Handle HTTP-specific concerns.

Rules:
- Keep controllers thin.
- Do not implement complex business logic.
- Do not place database queries directly in controllers.
- Do not duplicate service functionality.
- Follow existing response conventions.

## 6. Service Layer

The service layer contains application and business logic.

Responsibilities:
- Business-rule enforcement.
- Resource ownership checks.
- Permission checks where appropriate.
- Database operations through Prisma.
- Calculations.
- Transaction management.
- Cross-module business operations.

Rules:
- Keep service functions focused.
- Use async/await.
- Reuse existing service functions when appropriate.
- Throw AppError for expected application errors.
- Avoid unnecessary database queries.
- Avoid circular module dependencies.
- Do not trust client-provided values for sensitive calculations.

## 7. Validation Layer

Use Zod for request validation.

Validate:
- Request body.
- Route parameters.
- Query parameters.

Rules:
- Follow existing validation middleware conventions.
- Keep validation schemas separate from business logic.
- Use reusable schemas when appropriate.
- Handle optional and nullable fields correctly.
- Use coercion for query values only when appropriate.
- Do not assume frontend validation is sufficient.

## 8. Shared Infrastructure

Reuse existing implementations for:
- Prisma client.
- AppError.
- Global error handler.
- Response utilities.
- Authentication middleware.
- Authorization middleware.
- Zod validation middleware.
- Environment configuration.
- External service clients.
- Common types and utilities.

Do not create duplicate shared infrastructure.

## 9. Cross-Module Communication

When one module requires another module's functionality:

- Reuse exported service functions when appropriate.
- Avoid direct dependencies on another module's internal implementation.
- Avoid circular dependencies.
- Keep responsibilities clearly separated.
- Use Prisma transactions when related operations must succeed or fail together.

Example:
Order creation may require product availability, coupon validation, payment initialization, and address validation.

Keep these responsibilities organized rather than implementing everything inside one large service function.

## 10. Transaction Management

Use Prisma transactions for operations involving multiple related database changes.

Examples:
- Order creation.
- Coupon usage updates.
- Stock adjustments.
- Payment status updates.
- Refund processing.
- Related record creation.

Rules:
- Keep critical operations atomic.
- Avoid partial database updates.
- Do not perform external network requests inside long-running database transactions unless absolutely necessary.
- Consider idempotency for operations that may be retried.

## 11. API Response Architecture

Follow existing response utilities and response formats.

Rules:
- Use consistent success responses.
- Use consistent error responses.
- Use appropriate HTTP status codes.
- Preserve existing pagination metadata.
- Avoid exposing internal implementation details.
- Do not create a different response structure for individual modules without authorization.

## 12. Error Handling

Use the existing:
- AppError.
- catchAsync.
- Global error handler.
- Error response conventions.

Rules:
- Throw meaningful application errors.
- Do not expose stack traces to clients.
- Handle known Prisma errors appropriately.
- Avoid swallowing unexpected errors.
- Avoid duplicating error-handling logic across services.

## 13. External Integrations

Keep external services organized and reusable.

Examples:
- Cloudinary.
- SSLCommerz.
- Stripe.
- bKash.
- Rocket.

Rules:
- Reuse configured service clients.
- Keep credentials in environment variables.
- Separate provider-specific integration logic.
- Validate external responses.
- Handle failures and retries appropriately.
- Never trust external callbacks without verification.

Do not assume an integration is implemented until its existing code is inspected.

## 14. AI Coding Agent Rules

Before modifying code:
1. Inspect the target module.
2. Inspect related modules.
3. Inspect shared utilities.
4. Inspect existing middleware.
5. Inspect the relevant Prisma models.
6. Understand the existing request lifecycle.

During implementation:
- Make targeted changes.
- Preserve existing code.
- Do not delete unrelated code.
- Do not rewrite entire modules unnecessarily.
- Do not change API contracts without permission.
- Do not introduce unnecessary architectural patterns.
- Do not install unnecessary packages.
- Do not modify unrelated modules.

After implementation:
- Check TypeScript.
- Run relevant lint checks.
- Run available tests.
- Report changed files.
- Report validation results honestly.

## 15. Final Architecture Principle

Keep the backend modular and maintainable without unnecessary abstraction.

The actual repository takes precedence over this document.

Inspect before modifying. Preserve before refactoring. Ask before making potentially breaking architectural changes.
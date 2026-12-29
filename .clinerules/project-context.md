# E-Commerce Backend — Master Project Context

## 1. Project Overview

This repository contains the backend application for an e-commerce platform.

The backend is responsible for:
- Authentication and authorization.
- User and customer management.
- Product and category management.
- Brand and size chart management.
- Product variants and media management.
- Shopping cart functionality.
- Order management.
- Payment processing.
- Coupon and discount management.
- Shipping and delivery management.
- Reviews and ratings.
- Refund and return management.
- Administrative operations.

The backend should be developed with a focus on scalability, security, maintainability, reusable code, and clear separation of responsibilities.

## 2. Technology Stack

Use the existing project dependencies and configurations.

- Runtime: Node.js
- Language: TypeScript
- Framework: Express.js
- Database: PostgreSQL
- ORM: Prisma
- Validation: Zod
- Authentication: JWT
- Password hashing: bcryptjs
- API architecture: REST API
- HTTP status codes: http-status
- Error handling: Custom AppError
- Deployment and media services: Follow existing project configuration.

Do not introduce unnecessary dependencies.

## 3. Architecture and Folder Conventions

Follow the existing architecture:

Route → Controller → Service → Prisma/Database

Responsibilities:

### Routes
- Define API endpoints.
- Attach authentication and authorization middleware.
- Attach request validation middleware.
- Connect routes to their respective controllers.

### Controllers
- Receive Express requests.
- Extract validated request data.
- Call service functions.
- Return responses using the existing response conventions.
- Avoid implementing business logic directly in controllers.

### Services
- Contain business logic.
- Perform database operations through Prisma.
- Handle resource ownership and permissions.
- Validate business rules.
- Throw AppError for expected application errors.
- Use transactions when multiple database operations must succeed or fail together.

### Validation
- Use Zod schemas.
- Validate request body, query parameters, and route parameters.
- Follow existing validation middleware conventions.
- Avoid duplicating validation logic unnecessarily.

## 4. Existing Coding Conventions

Follow the conventions already established in the repository.

- Use TypeScript.
- Use async/await for asynchronous operations.
- Use AppError for application-level errors.
- Use http-status for HTTP status codes.
- Use Prisma for database operations.
- Use Zod for request validation.
- Keep functions focused and reusable.
- Use meaningful variable and function names.
- Avoid unnecessary code duplication.
- Maintain consistent import and export patterns.
- Follow existing response and pagination structures.
- Avoid using `any` unless there is a strong technical reason.

Do not introduce a new architectural pattern when an existing pattern already solves the problem.

## 5. Authentication and Authorization

The application uses JWT-based authentication and role-based authorization.

Existing roles include:
- SUPER_ADMIN
- ADMIN
- Customer-facing user roles defined in the project.

Rules:
- Follow the existing authentication middleware.
- Follow the existing authorization middleware.
- Never bypass role-based access restrictions.
- Protect administrative endpoints.
- Verify resource ownership where required.
- Never trust a user ID supplied by the client when the authenticated user ID should be used.
- Do not expose passwords, password hashes, tokens, or other sensitive information in API responses.
- Preserve existing cookie and token handling behavior.

Do not change the authentication architecture without explicit authorization.

## 6. Database and Prisma Rules

The database is PostgreSQL, managed through Prisma.

Rules:
- Inspect the Prisma schema before modifying database-related code.
- Follow existing model names, relations, enums, and field conventions.
- Use Prisma-generated types instead of manually duplicating database types.
- Handle nullable fields correctly.
- Handle Prisma Decimal values correctly.
- Respect unique constraints and composite unique constraints.
- Use transactions for related database operations.
- Avoid unnecessary database queries.
- Avoid returning unnecessary relational data.
- Use appropriate `select` and `include` configurations.
- Preserve existing database relationships.

### Soft Deletion

The project uses `isDeleted` for soft deletion.

Rules:
- Follow the existing soft-delete implementation.
- Exclude deleted records from normal queries where appropriate.
- Do not permanently delete records unless explicitly required.
- Do not forget to check `isDeleted` when implementing ownership or resource-access logic.

Do not modify existing database models or migrations without understanding their impact.

## 7. Existing Business Modules

The project has existing development work around:

- Authentication and authorization.
- Users and addresses.
- Categories and category relationships.
- Brands.
- Size charts and measurements.
- Products.
- Product images and galleries.
- Product variants.
- Shopping cart.
- Orders.
- Payments.
- Coupons and coupon usage.
- Refunds and returns.

Treat this list as project context, not confirmation that every module is fully implemented.

Before developing a feature, inspect the existing implementation and identify what is already available.

## 8. API Response and Error Handling

Follow the existing API response structure.

Rules:
- Maintain consistency with existing response wrappers.
- Use appropriate HTTP status codes.
- Use meaningful success messages.
- Handle missing resources.
- Handle invalid input.
- Handle duplicate records.
- Handle unauthorized and forbidden requests.
- Handle Prisma errors appropriately.
- Do not expose internal stack traces or database details to clients.

Do not change the global response or error-handling format for an individual feature.

## 9. Product and E-Commerce Business Rules

When implementing e-commerce functionality:

- Respect product status and publication rules.
- Respect category and brand relationships.
- Validate product prices and sale prices.
- Validate stock and product availability where applicable.
- Calculate order totals on the backend.
- Never trust client-submitted prices or discount amounts.
- Validate coupon eligibility, usage limits, expiration, and minimum order requirements.
- Validate order ownership.
- Validate payment status and order status transitions.
- Prevent duplicate payment processing.
- Verify payment notifications through the relevant payment provider.
- Use appropriate transactions for order and payment operations.

Follow existing business rules before introducing new ones.

## 10. Payment Integration

The project has considered or is working with payment integrations such as:

- SSLCommerz
- Stripe
- bKash
- Rocket

Important rules:
- Never trust a frontend payment-success response.
- Verify payment status with the payment provider.
- Validate webhook or IPN notifications.
- Prevent duplicate payment processing.
- Maintain payment and order status consistency.
- Never expose secret keys or private credentials.
- Follow the existing payment architecture before adding another provider.

Do not assume a provider is fully integrated until its implementation is inspected.

## 11. Security Requirements

Always consider:

- Authentication and authorization.
- Request validation.
- Resource ownership.
- SQL injection protection through safe Prisma usage.
- Rate limiting where appropriate.
- Secure password handling.
- Secure cookie configuration.
- Environment variable protection.
- Payment verification.
- File upload validation.
- Appropriate error handling.
- Prevention of privilege escalation.

Never hardcode secrets, API keys, passwords, or database credentials.

## 12. File and Media Management

Follow the existing media-upload implementation and configuration.

If Cloudinary is used:
- Preserve existing Cloudinary configuration.
- Follow existing upload folders and naming conventions.
- Validate uploaded files.
- Handle upload failures.
- Avoid leaving orphaned files when database operations fail, where practical.
- Do not change existing media URLs or response contracts without a reason.

## 13. Mandatory Rules for AI Coding Agents

Before modifying code:

1. Inspect the relevant existing files.
2. Understand the current architecture.
3. Inspect related Prisma models and relations.
4. Inspect existing routes, controllers, services, and validation schemas.
5. Check how similar features are implemented.
6. Identify all dependencies and possible side effects.

When implementing a feature:

- Prefer targeted changes.
- Reuse existing utilities and middleware.
- Preserve existing functionality.
- Preserve existing API contracts unless a change is explicitly requested.
- Do not rewrite entire files unnecessarily.
- Do not delete existing code just to simplify implementation.
- Do not modify unrelated modules.
- Do not modify frontend code from this backend repository.
- Do not change environment configurations without permission.
- Do not modify database migrations or Prisma schema without explaining why and obtaining authorization when appropriate.
- Do not install packages unnecessarily.

## 14. Testing and Validation

After implementation:

- Check TypeScript errors.
- Run the relevant lint command if configured.
- Run existing tests where available.
- Verify route registration.
- Verify authentication and authorization.
- Verify validation behavior.
- Verify success and failure responses.
- Verify database edge cases.
- Verify existing functionality has not been broken.

Do not claim that a feature is tested if it has not actually been tested.

## 15. Required Implementation Report

After completing a task, report:

1. What was implemented.
2. Which files were created.
3. Which files were modified.
4. Which existing functionality was preserved.
5. Whether Prisma schema or migrations changed.
6. Whether new dependencies were added.
7. TypeScript, lint, and test results.
8. Any remaining issues or assumptions.

## 16. Most Important Instruction

The existing codebase is the source of truth.

Do not assume how something works based only on this document.

Always inspect the actual implementation before making decisions.

Preserve the existing architecture, conventions, API contracts, database relationships, and business logic.

If a requirement is unclear or a change could affect existing functionality, ask for clarification before making that change.
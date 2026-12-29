# Backend Security Rules

## 1. Security Overview

Security is a core requirement of this e-commerce backend.

The application uses:

- Express.js.
- TypeScript.
- JWT authentication.
- Cookie-based authentication where configured.
- Role-based authorization.
- Zod validation.
- Prisma ORM.
- PostgreSQL.
- Existing rate-limiting and security middleware.

Always inspect the actual security implementation before changing authentication or authorization behavior.

## 2. Authentication

Follow the existing JWT authentication architecture.

Rules:

- Use existing authentication middleware.
- Verify tokens using the existing implementation.
- Follow configured token expiration.
- Preserve access-token and refresh-token behavior.
- Preserve cookie configuration.
- Never trust user identity supplied directly by the request body.
- Use the authenticated request user for identity-sensitive operations.
- Reject invalid, expired, or missing tokens appropriately.

Never introduce a second authentication implementation without authorization.

## 3. Authorization and Roles

The application has roles including:

- SUPER_ADMIN.
- ADMIN.
- Customer-facing roles defined in the existing schema.

Rules:

- Follow existing role definitions.
- Use existing authorization middleware.
- Protect administrative endpoints.
- Prevent privilege escalation.
- Verify resource ownership.
- Enforce role permissions at the backend.
- Never rely exclusively on frontend route protection.

A customer must not access another customer's private resources without explicit permission.

An ADMIN must not automatically receive SUPER_ADMIN privileges.

Never allow users to assign themselves privileged roles through public registration or profile updates.

## 4. Resource Ownership

For customer-owned resources, verify that the authenticated user owns the requested resource.

Examples:

- Addresses.
- Shopping carts.
- Orders.
- Payments.
- Reviews.
- Refund requests.
- Personal profile information.

Rules:

- Derive user identity from the authenticated session.
- Verify ownership before reading or modifying protected resources.
- Do not trust client-submitted user IDs.
- Follow authorized administrative exceptions.
- Check resource status and soft-delete state.

## 5. Request Validation

Use existing Zod validation middleware.

Validate:

- Request body.
- Route parameters.
- Query parameters.
- Uploaded file metadata where applicable.

Rules:

- Reject unexpected or invalid values according to existing validation conventions.
- Validate UUIDs and other identifiers.
- Validate numerical ranges.
- Validate enum values.
- Validate strings and object structures.
- Handle optional and nullable fields correctly.
- Never assume frontend validation is sufficient.

Do not pass unvalidated user input directly into sensitive database operations.

## 6. Password Security

Follow existing bcryptjs password-hashing implementation.

Rules:

- Never store plaintext passwords.
- Never return password hashes in API responses.
- Never log passwords.
- Validate password requirements.
- Use secure password-comparison methods.
- Protect password-reset and password-change workflows.
- Invalidate or rotate relevant tokens according to existing authentication behavior.

Never create a custom password-hashing implementation when the existing one is sufficient.

## 7. JWT and Cookie Security

Rules:

- Keep secrets in environment variables.
- Use appropriate cookie security settings.
- Preserve HttpOnly behavior where configured.
- Use Secure cookies in production where appropriate.
- Follow the configured SameSite policy.
- Preserve existing refresh-token validation.
- Avoid exposing tokens unnecessarily.
- Never place secret keys in frontend-accessible environment variables.

Do not weaken cookie or token security to fix a development issue without understanding the implications.

## 8. Environment and Secrets

Never hardcode:

- JWT secrets.
- Database credentials.
- Cloudinary secrets.
- Payment-provider secrets.
- API keys.
- SMTP credentials.
- Private tokens.

Rules:

- Read secrets through the existing environment configuration.
- Keep `.env` out of version control.
- Maintain a safe `.env.example` without real secrets.
- Validate required environment variables.
- Do not expose private environment variables through API responses or logs.

## 9. API Protection

Follow existing security middleware and configurations.

Consider:

- Rate limiting.
- CORS configuration.
- Secure headers.
- Request-size limits.
- Input validation.
- Authentication.
- Authorization.
- Error handling.

Rules:

- Do not disable existing security middleware to bypass errors.
- Do not allow unrestricted CORS in production without explicit requirements.
- Do not expose sensitive internal errors.
- Do not create unprotected administrative routes.
- Preserve existing API protection behavior.

## 10. Payment Security

Payment processing requires strict verification.

Supported or considered providers may include:

- SSLCommerz.
- Stripe.
- bKash.
- Rocket.

Do not assume every provider is fully integrated.

Rules:

- Never trust frontend payment-success messages.
- Verify payment with the provider.
- Verify webhook or IPN authenticity according to provider documentation.
- Validate order references and transaction IDs.
- Prevent duplicate payment processing.
- Use idempotent processing where appropriate.
- Ensure payment status transitions are valid.
- Never expose payment-provider secrets.
- Do not mark an order as paid before authoritative verification.

External payment notifications must be treated as untrusted until verified.

## 11. File Upload Security

For uploaded files:

- Validate file type.
- Validate file size.
- Validate upload requirements.
- Use existing upload middleware.
- Preserve existing Cloudinary configuration where applicable.
- Avoid trusting client-provided filenames.
- Handle failed uploads safely.
- Avoid exposing private storage credentials.

Do not allow arbitrary executable or dangerous file uploads.

## 12. E-Commerce Business Security

### Product and Inventory

- Validate product availability.
- Validate stock changes.
- Do not trust client-submitted prices.
- Protect administrative product operations.

### Cart and Checkout

- Recalculate order totals on the backend.
- Validate product prices and availability.
- Validate coupon eligibility.
- Validate shipping and address information.
- Prevent unauthorized checkout operations.

### Coupon

- Enforce usage limits.
- Enforce expiration dates.
- Enforce minimum order amounts.
- Enforce per-user limits.
- Enforce first-order restrictions where applicable.
- Prevent concurrent usage inconsistencies where relevant.

### Orders

- Verify order ownership.
- Validate status transitions.
- Protect order history.
- Prevent unauthorized modifications.

### Refunds

- Verify order and payment information.
- Validate refundable amounts.
- Prevent duplicate refund processing.
- Enforce permitted refund status transitions.

## 13. Error and Logging Security

Rules:

- Never expose stack traces in production responses.
- Never return database credentials or secret values.
- Never log passwords or tokens.
- Avoid logging sensitive personal information unnecessarily.
- Use existing centralized error handling.
- Return safe, meaningful error messages.
- Preserve useful internal logging for debugging without leaking secrets.

## 14. Database Security

Rules:

- Use Prisma safely.
- Never construct unsafe raw SQL from untrusted input.
- Validate all externally supplied identifiers.
- Respect ownership and authorization.
- Follow soft-delete behavior.
- Avoid returning unnecessary sensitive fields.
- Preserve database constraints and transaction integrity.

## 15. AI Coding Agent Security Restrictions

Before changing security-related code:

1. Inspect existing authentication middleware.
2. Inspect authorization middleware.
3. Inspect JWT and cookie configuration.
4. Inspect user and role models.
5. Inspect relevant environment configuration.
6. Inspect related validation and error handling.
7. Understand the effect of the proposed change.

Never:

- Disable authentication to make an endpoint work.
- Remove authorization checks.
- Grant ADMIN or SUPER_ADMIN privileges through customer-facing operations.
- Expose secrets.
- Return password hashes.
- Trust client-provided prices or payment status.
- Bypass resource ownership checks.
- Disable security middleware without authorization.
- Change authentication architecture without explicit approval.

If a security-related requirement is unclear, ask before implementing it.

## 16. Final Security Principle

Security must be enforced by the backend, not merely by the frontend.

Preserve existing protections and never weaken security to simplify implementation.

When in doubt, choose the safer implementation and explain any assumptions.

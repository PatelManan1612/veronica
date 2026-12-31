# API Contract Design — Examples and Reference Guide

This document provides practical examples for designing, reviewing, and evolving API contracts across different protocols, languages, frameworks, and architectures.

Use these examples as implementation guidance, not mandatory templates. Adapt every contract to the actual project requirements, existing conventions, technology stack, consumers, and compatibility constraints.

An API contract may use REST, GraphQL, gRPC, WebSockets, event-driven messaging, RPC, or another communication protocol. Do not assume every API is an HTTP/JSON REST API.

---

## 1. Designing a Collection Endpoint

### Scenario

A project needs an endpoint that returns a paginated list of projects with filtering and sorting capabilities.

### Contract considerations

- Use plural resource names for collections.
- Define supported filters and sorting fields.
- Use deterministic ordering.
- Prefer cursor pagination for large or frequently changing datasets.
- Define a consistent response structure.
- Return an empty collection rather than an error when no records match.
- Define maximum page sizes.
- Do not expose internal database query parameters directly.

### Example

Request:

```http
GET /api/v1/projects?status=active&limit=20&cursor=opaque-cursor
Accept: application/json
Authorization: Bearer <access-token>
```

Response:

```json
{
  "data": [
    {
      "id": "project_123",
      "name": "Website Redesign",
      "status": "active",
      "createdAt": "2026-12-01T10:30:00Z"
    }
  ],
  "pagination": {
    "nextCursor": "next-opaque-cursor",
    "hasMore": true,
    "limit": 20
  }
}
```

### Important considerations

- The cursor should be opaque to clients.
- Ordering should remain deterministic, for example `createdAt DESC, id DESC`.
- Clients should not be able to request unlimited records.
- Invalid filters should produce a documented validation error.
- Define what happens when a cursor becomes invalid or expires.

---

## 2. Creating a Resource Safely

### Scenario

A client needs to create a new order.

### Contract considerations

- Use `POST` when creating a resource within a collection.
- Distinguish client-controlled fields from server-generated fields.
- Validate all input.
- Return the created resource or a documented representation.
- Use `201 Created` when creation succeeds.
- Include a `Location` header when appropriate.
- Consider idempotency for operations that must not be duplicated.

### Example

Request:

```http
POST /api/v1/orders
Content-Type: application/json
Authorization: Bearer <access-token>
Idempotency-Key: unique-request-key
```

```json
{
  "customerId": "customer_123",
  "items": [
    {
      "productId": "product_456",
      "quantity": 2
    }
  ],
  "shippingAddressId": "address_789"
}
```

Response:

```http
HTTP/1.1 201 Created
Content-Type: application/json
Location: /api/v1/orders/order_123
```

```json
{
  "data": {
    "id": "order_123",
    "customerId": "customer_123",
    "status": "pending",
    "total": {
      "amount": "149.98",
      "currency": "USD"
    },
    "createdAt": "2026-12-31T10:00:00Z"
  }
}
```

### Important considerations

- Do not accept server-owned fields such as `id`, `createdAt`, `total`, or `status` unless the business contract explicitly permits them.
- Validate product availability and customer permissions.
- Calculate prices on the server.
- Define whether duplicate requests return the original result.
- Never trust client-supplied totals or calculated business values.

---

## 3. Designing Resource Updates

### Scenario

A client needs to update an existing customer profile.

### Contract considerations

Choose the update method according to the intended semantics:

- `PUT`: Replace the resource representation according to documented PUT semantics.
- `PATCH`: Apply a partial modification.
- Define whether omitted fields remain unchanged or receive defaults.
- Define how `null` is interpreted.
- Consider optimistic concurrency for resources that can be edited by multiple users.

### Example: Partial update

Request:

```http
PATCH /api/v1/customers/customer_123
Content-Type: application/json
If-Match: "version-4"
```

```json
{
  "displayName": "Manan Patel",
  "phone": "+911234567890"
}
```

Response:

```http
HTTP/1.1 200 OK
Content-Type: application/json
ETag: "version-5"
```

```json
{
  "data": {
    "id": "customer_123",
    "displayName": "Manan Patel",
    "email": "manan@example.com",
    "phone": "+911234567890"
  }
}
```

### Important considerations

- Use `If-Match` and ETags when conditional updates are required.
- Return `412 Precondition Failed` when an `If-Match` condition fails.
- Use `409 Conflict` for documented business-state conflicts.
- Define patch semantics explicitly. JSON Merge Patch and JSON Patch have different behavior.
- Avoid silently overwriting concurrent updates.

---

## 4. Evolving an Existing Contract Without Breaking Clients

### Scenario

An API currently returns a user's first and last name. A new requirement introduces a display name.

### Existing response

```json
{
  "id": "user_123",
  "firstName": "Manan",
  "lastName": "Patel"
}
```

### Updated response

```json
{
  "id": "user_123",
  "firstName": "Manan",
  "lastName": "Patel",
  "displayName": "Manan Patel"
}
```

### Contract considerations

Generally safer changes include:

- Adding optional response fields.
- Adding new endpoints.
- Adding optional request fields when behavior is well-defined.
- Introducing new capabilities without changing existing behavior.

Potentially breaking changes include:

- Removing fields.
- Renaming fields.
- Changing field types.
- Changing nullability.
- Changing authentication requirements.
- Changing the meaning of existing status codes.
- Restricting previously accepted values.
- Changing pagination or ordering semantics.

### Important considerations

- Do not assume every additive change is automatically safe for every client.
- Some generated clients and strict schema validators reject unknown enum values or additional fields.
- Use explicit API versioning when a breaking change is unavoidable.
- Publish deprecation timelines.
- Provide migration documentation.
- Monitor old-version usage before removing an endpoint.

---

## 5. Standardizing API Error Responses

### Scenario

Different endpoints currently return inconsistent error formats. The project needs a predictable error contract.

### Contract considerations

- Use consistent error structures.
- Separate machine-readable error identifiers from human-readable messages.
- Avoid exposing internal implementation details.
- Include field-level validation information where appropriate.
- Document expected status codes.
- Consider RFC 9457 Problem Details for HTTP APIs.

### Example using RFC 9457

Request:

```http
POST /api/v1/users
Content-Type: application/json
```

```json
{
  "email": "invalid-email",
  "password": "123"
}
```

Response:

```http
HTTP/1.1 422 Unprocessable Content
Content-Type: application/problem+json
```

```json
{
  "type": "https://api.example.com/problems/validation-error",
  "title": "Validation failed",
  "status": 422,
  "detail": "One or more fields contain invalid values.",
  "instance": "/api/v1/users",
  "errors": [
    {
      "field": "email",
      "code": "INVALID_EMAIL",
      "message": "Enter a valid email address."
    },
    {
      "field": "password",
      "code": "PASSWORD_TOO_SHORT",
      "message": "Password must contain at least 8 characters."
    }
  ]
}
```

### Important considerations

- The HTTP status code and the `status` property should agree.
- The `type` URI should identify the problem category.
- The `instance` should identify the specific occurrence when useful.
- Do not return stack traces, SQL queries, secrets, internal paths, or sensitive data.
- Keep machine-readable error codes stable.
- Document whether validation errors use `400`, `422`, or another status code.

---

## 6. Designing Filtering, Sorting, and Search

### Scenario

An application needs to let users search invoices by status, customer, date range, and amount.

### Example

```http
GET /api/v1/invoices?status=paid&customerId=customer_123&sort=-createdAt&minAmount=100&maxAmount=500
```

### Contract considerations

- Define supported filter fields.
- Define supported operators.
- Define how multiple filters combine.
- Define date and timezone behavior.
- Define sorting direction.
- Use an allowlist of sortable fields.
- Restrict query complexity and maximum query length.
- Avoid exposing raw database expressions.

### Important considerations

- Do not pass user-provided sort expressions directly into database queries.
- Define whether filtering is case-sensitive.
- Define how missing and `null` values are handled.
- Use consistent date formats, preferably ISO 8601.
- Apply authorization before returning filtered results.
- Document behavior when a filter value is invalid.

---

## 7. Designing Bulk Operations

### Scenario

A business application needs to update the status of multiple invoices in one request.

### Contract considerations

- Define the maximum number of records per request.
- Define whether the operation is atomic or allows partial success.
- Define how individual failures are reported.
- Define duplicate identifier behavior.
- Consider asynchronous processing for large workloads.

### Example

Request:

```http
POST /api/v1/invoices/bulk-status
Content-Type: application/json
```

```json
{
  "invoiceIds": ["invoice_101", "invoice_102", "invoice_103"],
  "status": "approved"
}
```

Response:

```json
{
  "data": {
    "succeeded": ["invoice_101", "invoice_102"],
    "failed": [
      {
        "id": "invoice_103",
        "code": "INVALID_STATE",
        "message": "This invoice cannot be approved."
      }
    ]
  },
  "summary": {
    "total": 3,
    "successful": 2,
    "failed": 1
  }
}
```

### Important considerations

- Clearly document partial-success behavior.
- Do not claim the entire operation succeeded when only some records were updated.
- Use `202 Accepted` and an operation resource when processing is asynchronous.
- Define transaction boundaries.
- Ensure the caller is authorized to modify every requested record.
- Consider request-size limits and rate limiting.

---

## 8. Implementing Idempotent Operations

### Scenario

A payment client may retry a request because of a network timeout. The system must avoid charging the customer twice.

### Contract considerations

- Support an idempotency key for operations that require retry safety.
- Define the key's scope and retention period.
- Associate the key with the authenticated principal and operation.
- Store the request fingerprint.
- Return the original result for a valid replay.
- Reject reuse of the same key with a different request payload.

### Example

Request:

```http
POST /api/v1/payments
Content-Type: application/json
Idempotency-Key: payment-request-abc123
```

```json
{
  "orderId": "order_123",
  "amount": {
    "value": "149.98",
    "currency": "USD"
  },
  "paymentMethodId": "pm_456"
}
```

Response:

```http
HTTP/1.1 201 Created
Content-Type: application/json
```

```json
{
  "data": {
    "id": "payment_123",
    "status": "succeeded"
  }
}
```

### Important considerations

- Persist idempotency records atomically with the relevant business operation.
- Define behavior for concurrent requests using the same key.
- Define what happens when the original request is still processing.
- Reject conflicting payloads using the same key.
- Do not assume that merely accepting an idempotency header makes an operation idempotent.
- Apply idempotency at the correct business-operation boundary.

---

## 9. Designing Webhook Contracts

### Scenario

An order service needs to notify an external system when an order is completed.

### Contract considerations

- Define event names and payload schemas.
- Include a unique event identifier.
- Include an event creation timestamp.
- Define delivery and retry behavior.
- Authenticate webhook deliveries.
- Support duplicate delivery safely.
- Document whether events may arrive out of order.
- Provide a mechanism to verify or replay events when appropriate.

### Example event

```json
{
  "id": "evt_123",
  "type": "order.completed",
  "createdAt": "2026-12-31T10:30:00Z",
  "data": {
    "order": {
      "id": "order_123",
      "status": "completed",
      "total": {
        "amount": "149.98",
        "currency": "USD"
      }
    }
  }
}
```

### Example signature headers

```http
POST /webhooks/orders
Content-Type: application/json
X-Webhook-Id: evt_123
X-Webhook-Timestamp: 1798713000
X-Webhook-Signature: <signature>
```

### Important considerations

- Sign the exact documented payload representation.
- Verify signatures using constant-time comparison where applicable.
- Validate timestamps to reduce replay risk.
- Store processed event IDs to prevent duplicate processing.
- Acknowledge receipt quickly and process expensive work asynchronously.
- Define retry intervals, maximum attempts, and failure behavior.
- Do not assume events arrive exactly once or in chronological order.
- Define how webhook secrets are rotated.

---

## 10. Designing Authentication and Object-Level Authorization

### Scenario

A multi-tenant application exposes project endpoints. Users must only access projects belonging to their organization.

### Contract considerations

- Define the authentication mechanism.
- Define required scopes, roles, or permissions.
- Enforce authorization at the resource level.
- Prevent insecure direct object reference vulnerabilities.
- Separate authentication failures from authorization failures.
- Avoid trusting tenant identifiers supplied by the client without verification.

### Example

```http
GET /api/v1/projects/project_123
Authorization: Bearer <access-token>
```

### Expected behavior

| Condition                                     | Expected response                                   |
| --------------------------------------------- | --------------------------------------------------- |
| No valid authentication credentials           | `401 Unauthorized`                                  |
| Authenticated but insufficient permission     | `403 Forbidden`                                     |
| Resource does not exist                       | `404 Not Found`                                     |
| Resource exists but belongs to another tenant | Follow the documented information-disclosure policy |

### Important considerations

- Verify access to the requested object, not just access to the endpoint.
- Apply tenant isolation consistently to reads, updates, deletes, exports, and background jobs.
- Do not rely only on frontend restrictions.
- Keep access tokens and secrets out of URLs and logs.
- Define token expiration, refresh, revocation, and scope behavior.
- Consider whether returning `404` instead of `403` is appropriate to avoid exposing resource existence.

---

## 11. Designing Rate Limits and Retry Semantics

### Scenario

A public API needs to protect its infrastructure from excessive requests while giving clients predictable retry behavior.

### Contract considerations

- Define rate-limit dimensions, such as user, tenant, API key, or IP address.
- Document quota windows and limits.
- Return an appropriate status when a limit is exceeded.
- Provide retry guidance.
- Define which operations are safe to retry.
- Avoid retry storms.

### Example

```http
HTTP/1.1 429 Too Many Requests
Content-Type: application/problem+json
Retry-After: 30
```

```json
{
  "type": "https://api.example.com/problems/rate-limit-exceeded",
  "title": "Rate limit exceeded",
  "status": 429,
  "detail": "Too many requests. Retry after the indicated interval."
}
```

### Important considerations

- Use `Retry-After` when the server can provide a meaningful retry time.
- Document any quota headers and their exact semantics.
- Use exponential backoff with jitter in clients where appropriate.
- Do not automatically retry non-idempotent operations unless they have appropriate safeguards.
- Define whether rate limits are shared across API keys, tenants, or endpoints.
- Protect expensive queries and bulk operations separately when necessary.

---

## 12. Designing File Upload and Download Contracts

### Scenario

A document-management system needs to support file uploads and secure downloads.

### Contract considerations

- Define accepted file types.
- Define maximum file size.
- Define upload and download authentication.
- Define storage and processing behavior.
- Consider multipart uploads or pre-signed object-storage URLs.
- Validate actual file content instead of trusting file extensions.
- Define malware scanning and processing states.
- Avoid arbitrary server-side URL fetching.

### Example: Multipart upload

```http
POST /api/v1/documents
Content-Type: multipart/form-data
Authorization: Bearer <access-token>
```

Form fields:

- `file`: Binary file.
- `category`: Document category.

Response:

```http
HTTP/1.1 201 Created
Content-Type: application/json
```

```json
{
  "data": {
    "id": "document_123",
    "fileName": "invoice.pdf",
    "contentType": "application/pdf",
    "size": 245760,
    "status": "processing"
  }
}
```

### Important considerations

- Do not trust client-provided MIME types.
- Enforce file-size and request-size limits.
- Generate storage filenames on the server.
- Prevent path traversal and unsafe file handling.
- Use short-lived signed URLs when appropriate.
- Avoid exposing storage credentials.
- Validate any remote import URL against SSRF risks.
- Define whether downloads require authorization on every request.

---

## 13. Designing Long-Running Asynchronous Operations

### Scenario

A report-generation endpoint may take several minutes to complete. The client should not need to keep an HTTP connection open.

### Contract considerations

- Return `202 Accepted` when the request has been accepted for asynchronous processing.
- Provide an operation identifier.
- Define a status endpoint.
- Define terminal states.
- Define result retrieval and failure behavior.
- Define operation expiration and cancellation behavior.

### Example

Request:

```http
POST /api/v1/reports
Content-Type: application/json
```

```json
{
  "reportType": "monthly-financial",
  "period": "2026-12"
}
```

Response:

```http
HTTP/1.1 202 Accepted
Content-Type: application/json
Location: /api/v1/operations/op_123
Retry-After: 5
```

```json
{
  "data": {
    "operationId": "op_123",
    "status": "queued",
    "statusUrl": "/api/v1/operations/op_123"
  }
}
```

Status response:

```json
{
  "data": {
    "operationId": "op_123",
    "status": "completed",
    "resultUrl": "/api/v1/reports/report_456"
  }
}
```

### Important considerations

- Define states such as `queued`, `running`, `completed`, `failed`, and `cancelled`.
- Document whether clients should poll or receive a callback.
- Make status transitions predictable.
- Ensure clients can distinguish temporary processing from terminal failure.
- Protect operation resources using the same authorization rules as the original request.
- Avoid exposing internal queue identifiers.

---

## 14. Designing a GraphQL Contract

### Scenario

A dashboard needs related customer, project, and invoice data without requiring multiple REST requests.

### Contract considerations

- Model the domain using clear object types.
- Define query, mutation, and subscription responsibilities.
- Choose nullability intentionally.
- Define pagination semantics.
- Avoid exposing database models directly.
- Protect sensitive fields independently.
- Control query complexity and depth.
- Prevent N+1 data-loading problems.

### Example schema

```graphql
type Customer {
  id: ID!
  displayName: String!
  email: String
  projects(first: Int = 20, after: String): ProjectConnection!
}

type Project {
  id: ID!
  name: String!
  status: ProjectStatus!
}

enum ProjectStatus {
  ACTIVE
  COMPLETED
  ARCHIVED
}

type ProjectConnection {
  edges: [ProjectEdge!]!
  pageInfo: PageInfo!
}

type ProjectEdge {
  cursor: String!
  node: Project!
}

type PageInfo {
  hasNextPage: Boolean!
  endCursor: String
}

type Query {
  customer(id: ID!): Customer
}

type Mutation {
  updateCustomer(id: ID!, displayName: String): Customer!
}
```

### Example query

```graphql
query CustomerDashboard($id: ID!) {
  customer(id: $id) {
    id
    displayName
    projects(first: 10) {
      edges {
        node {
          id
          name
          status
        }
      }
      pageInfo {
        hasNextPage
        endCursor
      }
    }
  }
}
```

### Important considerations

- Define whether a field can legitimately be `null`.
- Use consistent error handling and document partial-data behavior.
- Apply authorization inside resolvers or the appropriate service boundary.
- Use batching or DataLoader-style approaches where suitable.
- Limit query depth, complexity, and execution cost.
- Define mutation atomicity and side-effect behavior.
- Avoid exposing unrestricted schema introspection in environments where it creates unnecessary risk.

---

## 15. Designing a gRPC and Protocol Buffers Contract

### Scenario

Two internal services need a strongly typed contract for communication with low serialization overhead.

### Contract considerations

- Define services and RPC methods.
- Use stable field numbers.
- Never reuse deleted field numbers.
- Reserve removed field numbers and names.
- Define streaming behavior.
- Document deadlines, cancellation, and error semantics.
- Consider backward and forward compatibility.
- Use protobuf presence semantics intentionally.

### Example

```protobuf
syntax = "proto3";

package project.v1;

service ProjectService {
  rpc GetProject(GetProjectRequest) returns (Project);
  rpc ListProjects(ListProjectsRequest) returns (ListProjectsResponse);
}

message GetProjectRequest {
  string project_id = 1;
}

message ListProjectsRequest {
  int32 page_size = 1;
  string page_token = 2;
  string status = 3;
}

message ListProjectsResponse {
  repeated Project projects = 1;
  string next_page_token = 2;
}

message Project {
  string id = 1;
  string name = 2;
  ProjectStatus status = 3;
}

enum ProjectStatus {
  PROJECT_STATUS_UNSPECIFIED = 0;
  PROJECT_STATUS_ACTIVE = 1;
  PROJECT_STATUS_COMPLETED = 2;
}
```

### Important considerations

- Never change an existing field number to represent a different field.
- Reserve deleted field numbers and names.
- Use explicit enum zero values.
- Understand default values and field presence behavior.
- Set deadlines for RPC calls.
- Propagate cancellation where appropriate.
- Use standard gRPC status codes consistently.
- Define streaming message ordering and termination behavior.
- Use schema compatibility tooling such as Buf where appropriate.

---

## 16. Designing Event-Driven and Asynchronous API Contracts

### Scenario

An order service publishes events consumed by inventory, notification, and analytics services.

### Contract considerations

- Define event names and schemas.
- Define event identity.
- Include event timestamps.
- Define event versioning.
- Document delivery guarantees.
- Define ordering requirements.
- Make consumers idempotent.
- Define retry and dead-letter behavior.
- Separate event facts from commands.

### Example event envelope

```json
{
  "id": "evt_123",
  "source": "order-service",
  "type": "com.example.order.completed",
  "subject": "orders/order_123",
  "time": "2026-12-31T10:30:00Z",
  "specversion": "1.0",
  "datacontenttype": "application/json",
  "data": {
    "orderId": "order_123",
    "customerId": "customer_456",
    "total": {
      "amount": "149.98",
      "currency": "USD"
    }
  }
}
```

### Important considerations

- Consider CloudEvents for a standardized event envelope.
- Consider AsyncAPI for documenting message-driven interfaces.
- Define whether delivery is at-most-once, at-least-once, or another model.
- Do not assume exactly-once processing across distributed systems.
- Make consumers safe against duplicate messages.
- Define partition keys and ordering guarantees when using brokers.
- Document schema evolution and compatibility rules.
- Use dead-letter queues or equivalent recovery mechanisms where appropriate.

---

## 17. Designing a WebSocket or Real-Time Contract

### Scenario

A collaborative application needs to broadcast project updates to connected users.

### Contract considerations

- Define connection establishment and authentication.
- Define message types and payload schemas.
- Define heartbeat behavior.
- Define reconnection behavior.
- Define ordering and replay behavior.
- Define subscription authorization.
- Define backpressure and message-size limits.

### Example client message

```json
{
  "type": "subscribe",
  "requestId": "req_123",
  "payload": {
    "channel": "project:project_123"
  }
}
```

### Example server message

```json
{
  "type": "project.updated",
  "eventId": "evt_456",
  "timestamp": "2026-12-31T10:30:00Z",
  "payload": {
    "projectId": "project_123",
    "status": "completed"
  }
}
```

### Important considerations

- Authenticate the connection and authorize each subscription.
- Avoid putting long-lived credentials in query parameters.
- Define heartbeat and timeout behavior.
- Provide a reconnection strategy.
- Consider replay cursors or sequence numbers for missed events.
- Define behavior when clients cannot process messages quickly enough.
- Set limits on concurrent connections and message sizes.
- Do not assume WebSocket delivery guarantees that the underlying protocol does not provide.

---

## 18. Designing a Cross-Language SDK Contract

### Scenario

An API is consumed by applications written in TypeScript, Python, Java, Go, and C#.

### Contract considerations

- Keep the API contract independent of any one client language.
- Define canonical field names and data types.
- Use consistent date and time formats.
- Represent money and high-precision values safely.
- Define nullable fields and optional fields.
- Document enum evolution.
- Generate SDKs from a shared contract where appropriate.

### Example

```json
{
  "id": "invoice_123",
  "amount": {
    "value": "1250.75",
    "currency": "USD"
  },
  "createdAt": "2026-12-31T10:30:00Z",
  "status": "pending"
}
```

### Important considerations

- Use decimal strings or a documented decimal representation for financial values where floating-point precision would be unsafe.
- Use ISO 8601 timestamps with an explicit timezone.
- Define whether timestamps represent UTC instants or local business time.
- Avoid language-specific representations in public contracts.
- Define enum handling for unknown future values.
- Distinguish missing, `null`, and empty values.
- Validate generated SDK behavior against the actual contract.

---

## 19. Designing Contract Tests and Compatibility Gates

### Scenario

Multiple teams deploy services independently. A change in one service must not unexpectedly break its consumers.

### Contract verification strategy

1. Validate the contract syntax.
2. Lint the contract against project conventions.
3. Validate request and response examples.
4. Detect breaking changes against the previous released contract.
5. Run provider-side contract tests.
6. Run consumer-driven contract tests where appropriate.
7. Verify authentication and authorization behavior.
8. Test error responses and edge cases.
9. Publish the contract artifact.
10. Integrate compatibility checks into CI/CD.

### Useful tools

| Purpose                    | Tools                                 |
| -------------------------- | ------------------------------------- |
| API description            | OpenAPI, AsyncAPI, Protocol Buffers   |
| API linting                | Spectral, Redocly CLI                 |
| Schema validation          | JSON Schema validators                |
| Contract testing           | Pact                                  |
| API testing                | Postman, Newman, REST Assured, Karate |
| Property-based API testing | Schemathesis                          |
| Load testing               | k6, Gatling, Locust                   |
| Mock servers               | Prism, WireMock                       |
| Documentation              | Swagger UI, Redoc                     |
| gRPC compatibility         | Buf                                   |

### Important considerations

- Test actual deployed behavior, not only the schema.
- Validate examples against their schemas.
- Detect removed fields, changed types, and incompatible required fields.
- Test old clients against new providers where backward compatibility is required.
- Keep contract tests representative of real consumer behavior.
- Do not treat successful schema validation as proof of correct business behavior.

---

## 20. Investigating an API Contract Mismatch

### Scenario

A frontend team reports that an endpoint returns a different response structure than the documented contract.

### Investigation workflow

1. Identify the exact endpoint, HTTP method, and API version.
2. Capture the actual request and response.
3. Compare the response with the published contract.
4. Identify whether the issue is in the provider, gateway, serialization layer, or client.
5. Check recent schema and implementation changes.
6. Review authentication, permissions, and tenant context.
7. Reproduce the issue with a controlled request.
8. Add a regression test.
9. Update the contract if the intended behavior has changed.
10. Communicate the compatibility impact.

### Example mismatch

Documented response:

```json
{
  "data": {
    "id": "project_123",
    "status": "active"
  }
}
```

Actual response:

```json
{
  "id": "project_123",
  "status": "active"
}
```

### Possible causes

- A serializer or response mapper was changed.
- A controller bypasses the standard response wrapper.
- A gateway transforms the response.
- The documentation is outdated.
- Different API versions are deployed.
- A cached schema or generated SDK is stale.

### Important considerations

- Do not immediately change the client to accommodate undocumented behavior.
- Determine which contract is authoritative.
- Check whether consumers depend on the existing behavior.
- If the implementation is wrong, restore the documented contract.
- If the contract is intentionally changing, assess compatibility and communicate the migration.

---

# API Contract Review Template

Use this template when designing a new API or reviewing an existing contract.

## 1. API Overview

- **API name:**
- **Purpose:**
- **Consumers:**
- **Provider/service:**
- **Protocol:** REST / GraphQL / gRPC / WebSocket / Event-driven / RPC / Other
- **API version:**
- **Related documentation:**

## 2. Operations

For every operation, document:

- Operation name.
- Method or RPC type.
- Endpoint or service method.
- Purpose.
- Required permissions.
- Request schema.
- Response schema.
- Expected status codes.
- Error conditions.

## 3. Data Contract

- Field names and types.
- Required and optional fields.
- Nullability.
- Default values.
- Enum values.
- Date and time representation.
- Numeric and decimal representation.
- Identifier format.
- Validation constraints.
- Unknown-field behavior.

## 4. Security

- Authentication mechanism.
- Authorization rules.
- Resource-level permissions.
- Tenant isolation.
- Sensitive data handling.
- Rate limits.
- Credential and token handling.

## 5. Reliability

- Idempotency requirements.
- Timeout behavior.
- Retry behavior.
- Concurrency handling.
- Pagination limits.
- Request-size limits.
- Asynchronous processing behavior.
- Delivery guarantees, where applicable.

## 6. Compatibility

- Existing consumers.
- Breaking-change risks.
- Versioning strategy.
- Deprecation strategy.
- Migration requirements.
- Schema compatibility checks.

## 7. Observability

- Correlation or trace identifiers.
- Logging requirements.
- Metrics.
- Error tracking.
- Audit requirements.
- Operational alerts.

## 8. Verification

- Schema validation.
- Contract tests.
- Integration tests.
- Authorization tests.
- Error-path tests.
- Compatibility checks.
- Performance tests.
- Documentation validation.

---

# Further Reading

The following references cover API standards, protocols, contract design, security, implementation frameworks, testing, and operations.

These resources are not a mandatory dependency list. Select references according to the actual protocol, language, framework, infrastructure, and requirements of the project.

## 1. API Design Principles and Standards

- [Google API Design Guide](https://cloud.google.com/apis/design) — API resource modeling, naming, methods, and design conventions.
- [Microsoft REST API Guidelines](https://github.com/microsoft/api-guidelines) — REST API conventions and compatibility guidance.
- [Zalando RESTful API Guidelines](https://opensource.zalando.com/restful-api-guidelines/) — Practical REST API design and consistency standards.
- [Azure API Design Best Practices](https://learn.microsoft.com/en-us/azure/architecture/best-practices/api-design) — API architecture and design considerations.
- [RFC 9110 — HTTP Semantics](https://www.rfc-editor.org/rfc/rfc9110) — HTTP methods, status codes, headers, and semantics.
- [RFC 9111 — HTTP Caching](https://www.rfc-editor.org/rfc/rfc9111) — HTTP caching behavior.
- [RFC 9457 — Problem Details for HTTP APIs](https://www.rfc-editor.org/rfc/rfc9457) — Standardized HTTP error representations.
- [RFC 3339 — Date and Time on the Internet](https://www.rfc-editor.org/rfc/rfc3339) — Interoperable timestamp representation.
- [RFC 8288 — Web Linking](https://www.rfc-editor.org/rfc/rfc8288) — Link relations and HTTP link headers.
- [RFC 6585 — Additional HTTP Status Codes](https://www.rfc-editor.org/rfc/rfc6585) — Additional HTTP status codes, including `429 Too Many Requests`.

## 2. OpenAPI, JSON Schema, and API Documentation

- [OpenAPI Specification](https://spec.openapis.org/oas/latest.html) — Standard description format for HTTP APIs.
- [OpenAPI Initiative](https://www.openapis.org/) — OpenAPI ecosystem and specification resources.
- [Swagger Documentation](https://swagger.io/docs/) — API descriptions, tooling, and documentation.
- [JSON Schema](https://json-schema.org/) — Structural validation and schema definitions for JSON.
- [JSON Schema Specification](https://json-schema.org/specification) — Formal JSON Schema specifications.
- [Spectral](https://github.com/stoplightio/spectral) — API description linting and custom style rules.
- [Redocly](https://redocly.com/docs) — OpenAPI linting, documentation, and governance.
- [Stoplight](https://stoplight.io/) — API design and collaboration tooling.
- [Prism](https://github.com/stoplightio/prism) — OpenAPI-based mock server and validation tooling.

## 3. GraphQL

- [GraphQL Official Documentation](https://graphql.org/learn/) — Schema design, queries, mutations, and execution.
- [GraphQL Specification](https://spec.graphql.org/) — Formal GraphQL language and execution rules.
- [Apollo GraphQL Documentation](https://www.apollographql.com/docs/) — GraphQL server, client, federation, and production practices.
- [Relay Cursor Connections Specification](https://relay.dev/graphql/connections.htm) — Cursor-based pagination conventions.
- [GraphQL Security Best Practices](https://graphql.org/learn/security/) — Query complexity and security considerations.

## 4. gRPC and Protocol Buffers

- [gRPC Documentation](https://grpc.io/docs/) — RPC services, communication patterns, streaming, and implementation.
- [Protocol Buffers Documentation](https://protobuf.dev/) — Message definitions, serialization, and schema evolution.
- [Protocol Buffers Language Guide](https://protobuf.dev/programming-guides/proto3/) — Proto3 syntax and field behavior.
- [Protocol Buffers Best Practices](https://protobuf.dev/best-practices/dos-donts/) — Safe schema design and evolution.
- [Buf Documentation](https://buf.build/docs/) — Protobuf linting, breaking-change detection, and management.
- [gRPC Error Handling](https://grpc.io/docs/guides/error/) — Standard gRPC error model.
- [gRPC Deadlines](https://grpc.io/docs/guides/deadlines/) — Deadline propagation and timeout behavior.

## 5. Event-Driven APIs and Messaging Contracts

- [AsyncAPI Specification](https://www.asyncapi.com/docs/reference/specification/latest) — Documentation for event-driven and message-based APIs.
- [AsyncAPI Documentation](https://www.asyncapi.com/docs) — Event-driven API design and tooling.
- [CloudEvents Specification](https://cloudevents.io/) — Standard event envelope and metadata conventions.
- [Apache Kafka Documentation](https://kafka.apache.org/documentation/) — Distributed event streaming and message delivery.
- [RabbitMQ Documentation](https://www.rabbitmq.com/docs) — Messaging, exchanges, queues, and delivery behavior.
- [NATS Documentation](https://docs.nats.io/) — Messaging and distributed communication.
- [Apache Pulsar Documentation](https://pulsar.apache.org/docs/) — Distributed messaging and event streaming.
- [Amazon EventBridge Documentation](https://docs.aws.amazon.com/eventbridge/) — Event routing and event-driven architectures.
- [Temporal Documentation](https://docs.temporal.io/) — Durable workflow execution and asynchronous processes.

## 6. Webhooks and External Integrations

- [GitHub Webhooks Documentation](https://docs.github.com/en/webhooks) — Webhook events, signatures, and delivery management.
- [Stripe Webhooks Documentation](https://docs.stripe.com/webhooks) — Signature verification, retries, and webhook processing.
- [Stripe Idempotent Requests](https://docs.stripe.com/api/idempotent_requests) — Idempotency patterns for API operations.
- [OWASP Cheat Sheet Series](https://cheatsheetseries.owasp.org/) — Security guidance relevant to webhook handling.

## 7. API Security and Authentication

- [OWASP API Security Top 10](https://owasp.org/API-Security/) — Common API security risks.
- [OWASP REST Security Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/REST_Security_Cheat_Sheet.html) — REST API security recommendations.
- [OWASP Authorization Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html) — Authorization design and access-control guidance.
- [OAuth 2.0 RFC 6749](https://www.rfc-editor.org/rfc/rfc6749) — OAuth authorization framework.
- [OAuth 2.0 Security Best Current Practice — RFC 9700](https://www.rfc-editor.org/rfc/rfc9700) — Modern OAuth security guidance.
- [OpenID Connect](https://openid.net/developers/how-connect-works/) — Authentication and identity layer built on OAuth 2.0.
- [JWT RFC 7519](https://www.rfc-editor.org/rfc/rfc7519) — JSON Web Token standard.
- [WebAuthn](https://www.w3.org/TR/webauthn-3/) — Public-key authentication for web applications.
- [Keycloak Documentation](https://www.keycloak.org/documentation) — Identity and access management.
- [Auth0 Documentation](https://auth0.com/docs) — Authentication and authorization implementation.

## 8. JavaScript and TypeScript Backend APIs

- [Node.js Documentation](https://nodejs.org/docs/latest/api/) — Runtime and HTTP capabilities.
- [TypeScript Documentation](https://www.typescriptlang.org/docs/) — Type system and language features.
- [Express Documentation](https://expressjs.com/) — Minimal Node.js web framework.
- [NestJS Documentation](https://docs.nestjs.com/) — Modular server-side application architecture.
- [Fastify Documentation](https://fastify.dev/docs/latest/) — Schema-based Node.js API development.
- [Hono Documentation](https://hono.dev/docs/) — Lightweight web framework for multiple JavaScript runtimes.
- [Koa Documentation](https://koajs.com/) — Middleware-oriented Node.js framework.
- [tRPC Documentation](https://trpc.io/docs) — End-to-end typesafe APIs for TypeScript applications.
- [Elysia Documentation](https://elysiajs.com/) — TypeScript-first backend framework.

## 9. Python Backend APIs

- [FastAPI Documentation](https://fastapi.tiangolo.com/) — Type-hint-based API development and OpenAPI generation.
- [Django REST Framework](https://www.django-rest-framework.org/) — REST API development with Django.
- [Django Documentation](https://docs.djangoproject.com/) — Django application and request handling.
- [Flask Documentation](https://flask.palletsprojects.com/) — Lightweight Python web applications.
- [Pydantic Documentation](https://docs.pydantic.dev/) — Data validation and serialization.
- [Python Typing Documentation](https://docs.python.org/3/library/typing.html) — Type annotations and typing features.

## 10. Java and Kotlin Backend APIs

- [Spring Framework Documentation](https://docs.spring.io/spring-framework/reference/) — Web MVC, REST, and application architecture.
- [Spring Boot Documentation](https://docs.spring.io/spring-boot/index.html) — Production-ready Java and Kotlin services.
- [Jakarta RESTful Web Services](https://jakarta.ee/specifications/restful-ws/) — Standard Java REST API framework.
- [Ktor Documentation](https://ktor.io/docs/) — Kotlin asynchronous server and client framework.
- [Kotlin Documentation](https://kotlinlang.org/docs/home.html) — Kotlin language and coroutine concepts.
- [Micronaut Documentation](https://docs.micronaut.io/) — JVM application and API framework.
- [Quarkus Documentation](https://quarkus.io/guides/) — Cloud-native Java and Kotlin services.

## 11. Go Backend APIs

- [Go Documentation](https://go.dev/doc/) — Language, concurrency, and application development.
- [Go net/http Package](https://pkg.go.dev/net/http) — Standard HTTP server and client implementation.
- [Gin Documentation](https://gin-gonic.com/en/docs/) — HTTP web framework.
- [Chi Documentation](https://go-chi.io/) — Lightweight router and middleware.
- [Echo Documentation](https://echo.labstack.com/) — Go web framework.
- [Connect Documentation](https://connectrpc.com/docs/) — RPC framework for Go and web clients.

## 12. Rust Backend APIs

- [Rust Documentation](https://doc.rust-lang.org/) — Language and standard library.
- [Axum Documentation](https://docs.rs/axum/latest/axum/) — Ergonomic Rust web framework.
- [Actix Web Documentation](https://actix.rs/docs/) — High-performance Rust web framework.
- [Rocket Documentation](https://rocket.rs/guide/) — Rust web framework.
- [Tokio Documentation](https://tokio.rs/) — Asynchronous runtime and networking.

## 13. C# and .NET Backend APIs

- [ASP.NET Core Documentation](https://learn.microsoft.com/en-us/aspnet/core/) — Web APIs and server-side development.
- [Minimal APIs](https://learn.microsoft.com/en-us/aspnet/core/fundamentals/minimal-apis) — Lightweight HTTP API development.
- [Entity Framework Core](https://learn.microsoft.com/en-us/ef/core/) — Database access and persistence.
- [Microsoft API Guidelines](https://github.com/microsoft/api-guidelines) — API design and compatibility conventions.
- [gRPC for ASP.NET Core](https://learn.microsoft.com/en-us/aspnet/core/grpc/) — gRPC services in .NET.

## 14. PHP and Ruby Backend APIs

- [Laravel Documentation](https://laravel.com/docs) — Routing, validation, authentication, and API resources.
- [Symfony Documentation](https://symfony.com/doc/current/index.html) — PHP application and API development.
- [Ruby on Rails Guides](https://guides.rubyonrails.org/) — Rails API and application development.
- [Rails API-only Applications](https://guides.rubyonrails.org/api_app.html) — Building API-only Rails applications.
- [Grape Documentation](https://github.com/ruby-grape/grape) — REST-like API framework for Ruby.

## 15. Other Backend Languages and Frameworks

- [Vapor Documentation](https://docs.vapor.codes/) — Server-side Swift development.
- [Dart Server Documentation](https://dart.dev/server) — Dart server-side applications.
- [Shelf Documentation](https://pub.dev/packages/shelf) — Dart HTTP server framework.
- [Dart Frog Documentation](https://dartfrog.vgv.dev/) — Dart backend framework.
- [Phoenix Framework](https://hexdocs.pm/phoenix/overview.html) — Elixir web and real-time applications.
- [Plug Documentation](https://hexdocs.pm/plug/readme.html) — Elixir HTTP middleware.
- [Play Framework](https://www.playframework.com/documentation/latest/Home) — Scala and Java web applications.
- [Akka HTTP Documentation](https://doc.akka.io/libraries/akka-http/current/) — HTTP services for the JVM ecosystem.
- [Ring Documentation](https://github.com/ring-clojure/ring) — Clojure HTTP abstraction.
- [Reitit Documentation](https://github.com/metosin/reitit) — Clojure routing library.
- [Plumber Documentation](https://www.rplumber.io/) — API development in R.
- [Crow Documentation](https://crowcpp.org/) — C++ web framework.
- [Drogon Documentation](https://github.com/drogonframework/drogon) — C++ HTTP application framework.

## 16. Database and Data Contract Design

- [PostgreSQL Documentation](https://www.postgresql.org/docs/) — Relational database design and transactions.
- [MySQL Documentation](https://dev.mysql.com/doc/) — Relational persistence and SQL behavior.
- [SQL Server Documentation](https://learn.microsoft.com/en-us/sql/sql-server/) — Microsoft relational database platform.
- [SQLite Documentation](https://www.sqlite.org/docs.html) — Embedded relational database.
- [MongoDB Documentation](https://www.mongodb.com/docs/) — Document database and schema modeling.
- [Redis Documentation](https://redis.io/docs/latest/) — Caching, data structures, and distributed coordination.
- [Apache Cassandra Documentation](https://cassandra.apache.org/doc/latest/) — Distributed database modeling.
- [Amazon DynamoDB Documentation](https://docs.aws.amazon.com/amazondynamodb/) — Managed key-value and document database.
- [Neo4j Documentation](https://neo4j.com/docs/) — Graph database modeling.
- [CockroachDB Documentation](https://www.cockroachlabs.com/docs/) — Distributed SQL database.
- [ClickHouse Documentation](https://clickhouse.com/docs) — Analytical database.
- [Elasticsearch Documentation](https://www.elastic.co/guide/index.html) — Search and analytics.

## 17. API Testing and Contract Verification

- [Pact Documentation](https://docs.pact.io/) — Consumer-driven contract testing.
- [Schemathesis Documentation](https://schemathesis.readthedocs.io/) — Property-based API testing from schemas.
- [Postman Documentation](https://learning.postman.com/docs/) — API requests, collections, and automated tests.
- [Newman Documentation](https://learning.postman.com/docs/collections/using-newman-cli/command-line-integration-with-newman/) — Command-line execution of Postman collections.
- [REST Assured](https://rest-assured.io/) — Java REST API testing.
- [Karate Documentation](https://docs.karatelabs.io/) — API testing and automation.
- [Supertest](https://github.com/ladjs/supertest) — HTTP assertions for Node.js applications.
- [Vitest Documentation](https://vitest.dev/) — JavaScript and TypeScript testing.
- [pytest Documentation](https://docs.pytest.org/) — Python testing.
- [JUnit Documentation](https://junit.org/junit5/docs/current/user-guide/) — JVM testing.
- [Testify Documentation](https://github.com/stretchr/testify) — Testing utilities for Go.
- [Testcontainers](https://testcontainers.com/) — Integration testing with real infrastructure dependencies.
- [WireMock Documentation](https://wiremock.org/docs/) — HTTP service simulation.
- [k6 Documentation](https://grafana.com/docs/k6/latest/) — API performance and load testing.
- [Gatling Documentation](https://docs.gatling.io/) — Load and performance testing.

## 18. API Gateways and Infrastructure

- [Kong Documentation](https://docs.konghq.com/) — API gateway and traffic management.
- [Envoy Documentation](https://www.envoyproxy.io/docs) — Service proxy and API traffic management.
- [NGINX Documentation](https://nginx.org/en/docs/) — Reverse proxy and HTTP server.
- [Amazon API Gateway](https://docs.aws.amazon.com/apigateway/) — Managed API gateway.
- [Azure API Management](https://learn.microsoft.com/en-us/azure/api-management/) — API publishing and governance.
- [Google Cloud API Gateway](https://cloud.google.com/api-gateway/docs) — Managed API gateway.
- [Apigee Documentation](https://cloud.google.com/apigee/docs) — API management platform.
- [Docker Documentation](https://docs.docker.com/) — Containerized application deployment.
- [Kubernetes Documentation](https://kubernetes.io/docs/home/) — Container orchestration.
- [Terraform Documentation](https://developer.hashicorp.com/terraform/docs) — Infrastructure as code.

## 19. Observability and API Operations

- [OpenTelemetry Documentation](https://opentelemetry.io/docs/) — Distributed tracing, metrics, and logs.
- [Prometheus Documentation](https://prometheus.io/docs/) — Metrics collection and monitoring.
- [Grafana Documentation](https://grafana.com/docs/) — Observability dashboards.
- [Jaeger Documentation](https://www.jaegertracing.io/docs/) — Distributed tracing.
- [Sentry Documentation](https://docs.sentry.io/) — Application error monitoring.
- [Google Site Reliability Engineering](https://sre.google/books/) — Reliability and operational practices.
- [AWS Well-Architected Framework](https://docs.aws.amazon.com/wellarchitected/latest/framework/welcome.html) — Reliability, security, and operational design.
- [Microsoft Azure Well-Architected Framework](https://learn.microsoft.com/en-us/azure/well-architected/) — Cloud architecture and operational guidance.

---

# Reference Usage Guidelines

When using this document:

1. Identify the actual API protocol and architecture before selecting references.
2. Identify the programming language, framework, runtime, and infrastructure used by the project.
3. Prefer official documentation and protocol specifications.
4. Check the documentation version against the project's installed dependencies.
5. Use only references relevant to the task. Do not load every listed resource by default.
6. Treat standards and protocol specifications as authoritative for protocol behavior.
7. Treat framework documentation as authoritative for framework-specific implementation.
8. Do not introduce a new framework or dependency merely because it appears in this reference list.
9. Verify generated schemas, SDKs, and examples against the actual contract.
10. Preserve existing API conventions unless there is a justified reason to change them.
11. Document compatibility risks and migration requirements before introducing breaking changes.
12. Keep API contracts independent of implementation details whenever practical.

The objective is to produce API contracts that are predictable, secure, interoperable, maintainable, and understandable across different languages, frameworks, services, and client applications.

# POS ↔ Aggregator Integration Service

## Overview

This service acts as a middleware layer between a food delivery aggregator and a POS system (Square). It receives order data, validates it, transforms it into the required format, and submits it to the POS while ensuring reliability and proper error handling.

The implementation focuses on clean architecture, resilience, and real-world integration patterns.

---

## Key Features

- REST endpoint to ingest aggregator orders
- Strong request validation using DTOs
- Payload transformation to Square Orders API format
- Integration with Square Sandbox (real API)
- Retry mechanism with exponential backoff
- Structured and consistent error handling
- Swagger documentation for easy testing
- Order retrieval endpoint for verification

---

## Architecture

```

Controller → Service → Mapper → Square Client → Retry Utility

````

- **Controller**: Handles incoming requests  
- **Service**: Business logic & orchestration  
- **Mapper**: Converts aggregator payload to POS format  
- **Square Client**: External API communication  
- **Retry Utility**: Handles transient failures  

---

## Setup

### 1. Clone the repository

```bash
git clone https://github.com/arsumelahi21/pos-bridge-service.git
cd pos-bridge-service
```

---
### 2. Install dependencies

```bash
npm install
````
---

### 3. Configure environment

Create `.env` file:

```env
PORT=3000

SQUARE_ACCESS_TOKEN=your_sandbox_token
SQUARE_LOCATION_ID=your_location_id
SQUARE_BASE_URL=https://connect.squareupsandbox.com
```
---

### 4. Run application

```bash
npm run start:dev
```

---

## API Docs

Swagger UI:

```
http://localhost:3000/api
```

---

## Endpoints

### Create Order

```
POST /orders/ingest
```

* Validates incoming payload
* Transforms to Square format
* Sends to POS with retry logic

---

### Get Order

```
GET /orders/:id
```

* Fetches order directly from Square
* Used for verification

---

## Testing

Use Swagger to test:

### Valid flow

* Send valid order → receive success response

### Validation

* Missing fields → rejected
* Invalid types → rejected

### Business validation

* Subtotal mismatch → rejected

### Retry logic

* Simulate API failure → observe retries

---

## Authentication

* **Outbound**: Bearer token for Square API
* **Inbound**: Simulated API key (optional)

---

## Square Sandbox Note

Orders created via the Square Orders API may not always appear in the sandbox dashboard UI.

Verification is done via:

* API response
* Order retrieval endpoint

---

## Design Highlights

* Clear separation of concerns
* Validation at DTO level for data integrity
* Retry mechanism for external API resilience
* Consistent error formatting via global filter
* Mapper abstraction for future extensibility

---

## Improvements (Future Scope)

* Queue-based retry (BullMQ)
* Multi-aggregator support
* Multi-POS support
* Observability (logging/monitoring)
* Persistent storage layer

---

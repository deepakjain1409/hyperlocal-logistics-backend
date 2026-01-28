# Hyperlocal Logistics Backend (Express.js)

This project implements the core backend engine for a hyperlocal logistics platform.
It focuses on order lifecycle management, automatic courier assignment, and data safety
under concurrent conditions.

## Features
- Order creation with pickup and drop locations
- Strict order state machine enforcement
- Automatic nearest courier assignment
- Express order distance threshold handling
- Courier availability and single active order constraint
- Concurrency-safe atomic assignment using in-memory locking
- Simulated courier movement with logical order progression

## Order Lifecycle
CREATED → ASSIGNED → PICKED_UP → IN_TRANSIT → DELIVERED

Invalid state transitions are strictly rejected.

## Courier Assignment Logic
- Uses Manhattan distance for proximity calculation
- Express orders require couriers within a predefined distance
- If no courier is eligible, the order remains in CREATED state with a clear reason

## Concurrency Handling
Courier assignment is protected using an in-memory lock to ensure atomic operations.
This prevents race conditions where multiple orders might try to assign the same courier
simultaneously.

## APIs

### Create Order
POST /orders

Request Body:
```json
{
  "pickup": { "x": 2, "y": 3 },
  "drop": { "x": 8, "y": 8 },
  "type": "Express"
}

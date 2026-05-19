# Lead Distribution System

A real-time lead distribution platform built using Next.js, Express.js, PostgreSQL, Prisma ORM, and Socket.io.

This system allows customers to submit service enquiries, automatically distributes leads among providers using fair allocation logic, respects monthly quotas, and updates provider dashboards in real-time.

---

# Features

## Customer Lead Submission
- Public service request form
- Duplicate lead prevention
- PostgreSQL database persistence

## Automated Lead Allocation
- Mandatory provider assignment rules
- Fair round-robin distribution
- Monthly provider quota enforcement
- Concurrency-safe allocation logic

## Real-Time Dashboard
- Live provider dashboard
- Real-time lead updates using Socket.io
- Assigned lead tracking
- Remaining quota display

## Webhook Simulation
- Reset provider quotas
- Idempotent webhook handling
- Concurrent lead generation testing

---

# Tech Stack

## Frontend
- Next.js
- React.js
- Axios
- Socket.io Client

## Backend
- Node.js
- Express.js
- Socket.io
- Prisma ORM

## Database
- PostgreSQL

---

# Project Structure

```bash
backend/
frontend/
README.md

# Database Models
 Service

Stores all available services:
Service 1
Service 2
Service 3

Provider

Stores provider information:
provider name
monthly quota
used quota

Lead

Stores customer enquiries submitted from the public form.

Contains:
customer name
phone number
city
description
selected service

LeadAssignment

Stores mapping between:
leads
assigned providers

Ensures:
same provider cannot receive same lead twice

RoundRobinState

Stores allocation rotation state for fair provider distribution.

Used for:
persistent round-robin logic
fairness after server restart

WebhookEvent

Stores processed webhook events.

Used for:
idempotency protection
preventing duplicate webhook execution

Lead Allocation Logic

Each lead is assigned to exactly 3 providers.

Mandatory Rules
Service 1
Provider 1 always assigned
Service 2
Provider 5 always assigned
Service 3
Provider 1 and Provider 4 always assigned
Fair Distribution

Remaining provider slots are assigned using:

persistent round-robin allocation
database-backed allocation state
monthly quota validation

Random allocation is NOT used.

Duplicate Prevention

A customer cannot create multiple leads for the same service using the same phone number.

Allowed
9999999999 → Service 1
9999999999 → Service 2
Blocked
9999999999 → Service 1 again
Real-Time Updates

Socket.io is used for:

live dashboard synchronization
instant lead visibility
real-time provider updates
Setup Instructions
1. Clone Repository
git clone <your-repository-url>
2. Backend Setup
cd backend
npm install

Create .env file:

DATABASE_URL="postgresql://postgres:password@localhost:5432/leadsystem"
PORT=5000

Run migrations:

npx prisma migrate dev --name init

Seed database:

npm run seed

Start backend:

npm run dev
3. Frontend Setup
cd frontend
npm install
npm run dev
Routes
Frontend Routes
Route	Description
/	Homepage
/request-service	Customer form
/dashboard	Provider dashboard
/test-tools	Webhook testing tools
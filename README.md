<div align="center">

# 🩺 Sympto API

**A lightweight health-data lookup API with API-key authentication and monthly usage limits.**

[![Node.js](https://img.shields.io/badge/Node.js-Express%205-339933?style=flat-square&logo=node.js&logoColor=white)](https://expressjs.com/)
[![MongoDB](https://img.shields.io/badge/MongoDB-Mongoose-47A248?style=flat-square&logo=mongodb&logoColor=white)](https://mongoosejs.com/)
[![License](https://img.shields.io/badge/License-ISC-blue?style=flat-square)](#license)

[Live API](https://symptoapi-b6w8.onrender.com) · [Endpoints](#api-reference) · [Getting Started](#getting-started)

</div>

---

## Overview

Sympto API is a small Express + MongoDB backend that lets a client register with just an email, receive an API key, and query two bundled JSON datasets — **diseases** (matched by symptoms) and **nutrient deficiencies** (matched by name or recommended supplements) — using comma-separated keywords. Every protected request is authenticated with an API key, counted against a monthly quota, and automatically reset after 30 days.

It also serves a static, Tailwind-styled documentation page (`GET /`) that walks through how to use the API.

## Problem It Solves

Small tools, student projects, and wellness prototypes often need a simple way to look up symptom-related information without standing up a full medical database or search engine. Sympto API packages a minimal, self-contained dataset behind a REST interface with just enough access control (API keys + usage limits) to be shared or demoed safely, without needing a full user-management system.

## Features

- **Self-service registration** — clients register with an email and receive a permanent API key (re-registering with the same email returns the existing key instead of creating a duplicate)
- **API-key authentication** on protected routes via the `x-api-key` header
- **Symptom-based disease search** — matches keywords against disease names and symptom lists
- **Deficiency search** — matches keywords against deficiency names and recommended supplements
- **Per-user usage tracking** (`usageCount`) incremented on every successful search
- **Monthly usage limits** (`monthlyLimit`, default `100`) enforced with a `429` response once exceeded
- **Automatic usage reset** — quota resets on its own once 30 days have passed since the last reset, checked on each authenticated request
- **Bundled JSON dataset** — 100 diseases and 100 nutrient deficiencies, each with symptoms, things to avoid, advice, and (for deficiencies) supplement/dosage suggestions and a risk score
- **Static documentation page** rendered with EJS at the API root, explaining the usage flow

## Tech Stack

| Layer | Technology |
|---|---|
| Runtime | Node.js |
| Framework | Express 5 |
| Database | MongoDB |
| ODM | Mongoose |
| Templating | EJS (documentation page only) |
| Config | dotenv |
| Data store | Static `data.json` (diseases + deficiencies) |

There is no separate frontend framework — the only rendered view is the server-side `home.ejs` documentation page.

## Architecture

```text
Client
  │  x-api-key header
  ▼
Express API
  ├─► /api/auth/register        → creates/returns a user + API key (MongoDB)
  └─► /api/health/*             → protected search routes
         │
         ├─ validateApiKey  → looks up user by API key, triggers monthly reset check
         ├─ checkLimit      → blocks the request with 429 if usageCount ≥ monthlyLimit
         └─ controller      → filters data.json by keyword, increments usageCount on a hit

MongoDB — stores user accounts, API keys, and usage counters
data.json — static, in-repo dataset queried directly from disk (no DB lookup for search data)
```

Search data is never written to the database — `diseases` and `deficiencies` live entirely in the committed `data.json` file and are read into memory on each request. MongoDB is used only for user accounts and usage tracking.

## Folder Structure

```text
SymptoAPI/
├── index.js                     # App entrypoint: Express setup, view engine, route mounting
├── data.json                    # Static dataset: 100 diseases, 100 deficiencies
├── controllers/
│   ├── authController.js        # registerUser — creates/returns an API key for an email
│   ├── searchSymptoms.js        # Filters diseases by keyword against name/symptoms
│   └── searchDeficiency.js      # Filters deficiencies by keyword against name/supplements
├── middlewares/
│   ├── validateApiKey.js        # Verifies x-api-key header, attaches req.user
│   └── checkLimit.js            # Rejects requests once monthlyLimit is reached
├── models/
│   ├── db.js                    # Mongoose connection (dbName: "SYMPTO")
│   └── user.js                  # User schema: email, apiKey, monthlyLimit, usageCount, resetUsageCount
├── services/
│   ├── usageInc.js               # Increments usageCount for a given API key
│   └── resetUsage.js             # Resets usageCount if 30+ days have passed
├── router/
│   ├── auth.js                   # /api/auth — registration
│   └── health.js                 # /api/health — symptoms & deficiency search (protected)
├── views/
│   └── home.ejs                  # Static usage-guide page rendered at "/"
└── package.json
```

## Getting Started

### Prerequisites

- Node.js 18 or later
- npm
- A MongoDB instance (local or hosted, e.g. MongoDB Atlas)

### Installation

```bash
git clone https://github.com/Samonline1/SymptoAPI.git
cd SymptoAPI
npm install
```

### Environment Variables

No `.env` file is committed (it is git-ignored). Based on the code, the server requires:

| Variable | Required | Purpose |
|---|---|---|
| `PORT` | Yes | Port the Express server listens on |
| `MONGO_URI` | Yes | MongoDB connection string used by `models/db.js` |

Create a `.env` file in the project root:

```env
PORT=3000
MONGO_URI=your_mongodb_connection_string
```

### Run Locally

```bash
npm start
```

This runs `node index.js`. Once running, visit `http://localhost:<PORT>/` for the built-in usage guide, or start calling the API endpoints below.

## Scripts

| Script | Command | Description |
|---|---|---|
| `start` | `node index.js` | Starts the server. No dev/watch script, linter, or test script is defined in `package.json`. |

## API Reference

### Authentication

Protected routes require an API key sent as a request header:

```text
x-api-key: YOUR_API_KEY
```

Obtain a key via the register endpoint below.

### `POST /api/auth/register`

Registers a new user by email and returns an API key. If the email is already registered, the existing key is returned instead of creating a new user.

**Request**
```http
POST /api/auth/register
Content-Type: application/json

{ "email": "demo@example.com" }
```

**Response**
```json
{
  "success": true,
  "message": "User created successfully",
  "apiKey": "generated_api_key"
}
```

### `POST /api/health/symptoms?keywords=value1,value2`

*Protected.* Searches diseases by matching keywords against each disease's `name` or `symptoms`.

```http
POST /api/health/symptoms?keywords=fatigue,fever
x-api-key: YOUR_API_KEY
```

```json
{
  "success": true,
  "count": 1,
  "data": [
    {
      "id": 1,
      "name": "Type 2 Diabetes",
      "symptoms": "frequent urination,excessive thirst,fatigue,blurred vision,slow healing wounds,tingling hands feet",
      "things_to_avoid": "sugary drinks,white bread,processed foods,alcohol,smoking,sedentary lifestyle",
      "advice": "Monitor blood sugar daily, exercise 30 min/day, eat low-glycemic foods, take prescribed metformin",
      "expected_reason": "Insulin resistance due to obesity, poor diet, genetic predisposition, physical inactivity"
    }
  ]
}
```

### `POST /api/health/deficiency?keywords=value1,value2`

*Protected.* Searches nutrient deficiencies by matching keywords against each entry's `name` or `supplements`. Each deficiency record also includes `things_to_avoid`, `organic_food_recommendations`, `effective_suggestions`, `prescribed_things`, `expected_reason`, `risk_score`, and `doctor_advice`.

```http
POST /api/health/deficiency?keywords=vitamin d
x-api-key: YOUR_API_KEY
```

### `GET /`

Renders a static, Tailwind-styled documentation/guide page (not a JSON health check).

## Usage Limits

- Every new user gets a default `monthlyLimit` of **100** requests
- Each *successful* search (a match is found) increments `usageCount` by 1
- Once `usageCount >= monthlyLimit`, further protected requests return `429 Monthly Limit exceeded`
- The quota resets automatically the next time the user makes a request at least 30 days after their last `resetUsageCount` — there is no separate scheduled job

## Error Responses

| Status | Meaning |
|---|---|
| `400` | Missing required input (`email` or `keywords`) |
| `401` | `x-api-key` header not provided |
| `403` | API key does not match any user |
| `404` | No matching diseases/deficiencies found for the given keywords |
| `429` | Monthly usage limit exceeded |
| `500` | Unexpected server error |

## Future Improvements

- Add pagination and relevance ranking for search results
- Improve keyword matching with fuzzy/partial search instead of exact substring matches
- Add automated tests (none currently exist)
- Add IP-based rate limiting in addition to per-key monthly limits
- Add OpenAPI/Swagger documentation
- Move the dataset from a static JSON file into a queryable database collection
- Add basic admin/analytics visibility into per-key usage

## Contributing

Contributions are welcome. Please open an issue to discuss significant changes before submitting a pull request.



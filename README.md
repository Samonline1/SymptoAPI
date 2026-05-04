# Sympto API

A lightweight health search API that lets users register for an API key and search diseases by symptoms with usage tracking and monthly request limits.

## 🌐 Live API

Use this deployed base URL for requests:

```txt
https://symptoapi-b6w8.onrender.com
```


## 🎯 Problem Statement

Many healthcare-related apps, student projects, and wellness tools need a simple backend service to search symptom-based health data without building a full medical search engine from scratch. They also need basic API key protection and usage control to prevent abuse.

## 💡 Solution

Sympto API provides a simple Express + MongoDB backend that:

- registers users and generates a unique API key
- validates API access for protected routes
- searches health data using comma-separated keywords
- tracks per-user API usage
- enforces a monthly usage limit

## ⚙️ Features

- API key-based authentication
- user registration with reusable API key
- symptom-based disease search
- deficiency search endpoint structure
- request usage tracking with `usageCount`
- monthly limit enforcement with `monthlyLimit`
- automatic usage reset after 30 days
- JSON-based searchable dataset
- structured success and error responses

## 🧠 Tech Stack

- `Node.js`
- `Express.js`
- `MongoDB`
- `Mongoose`
- `dotenv`

## 📂 Folder Structure

```txt
Sympto API/
├── controllers/
│   ├── authController.js
│   ├── searchDeficiency.js
│   └── searchSymptoms.js
├── middlewares/
│   ├── checkLimit.js
│   └── validateApiKey.js
├── models/
│   ├── db.js
│   └── user.js
├── router/
│   ├── auth.js
│   └── health.js
├── services/
│   ├── resetUsage.js
│   └── usageInc.js
├── data.json
├── index.js
├── package.json
└── README.md
```

## 🔑 Authentication

Protected endpoints require an API key in the request headers:

```txt
x-api-key: YOUR_API_KEY
```

You can get an API key by registering a user through the auth endpoint.

## 📌 API Endpoints

### `POST /api/auth/register`

Registers a new user with an email and returns an API key. If the user already exists, the existing API key is returned.

### `POST /api/health/symptoms?keywords=value1,value2`

Searches the dataset for diseases whose `symptoms` or `name` match any provided keyword.

### `POST /api/health/deficiency?keywords=value1,value2`

Intended to search deficiency data using keywords. This route expects a `deficiencies` dataset in `data.json`.

### `GET /`

Basic health check route that returns:

```txt
API running...
```

## 📥 Request Example

### Register user

```http
POST https://symptoapi-b6w8.onrender.com/api/auth/register
Content-Type: application/json

{
  "email": "demo@example.com"
}
```

### Search symptoms

```http
POST https://symptoapi-b6w8.onrender.com/api/health/symptoms?keywords=fever,cough
x-api-key: YOUR_API_KEY
```

## 📤 Response Example

### Register response

```json
{
  "success": true,
  "message": "User created successfully",
  "apiKey": "your_generated_api_key"
}
```

### Symptom search response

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

### Error response

```json
{
  "error": "API key is required"
}
```

## 🔄 Working Flow

1. Client registers with an email using `/api/auth/register`.
2. API creates or returns an existing API key.
3. Client sends requests to protected search routes with `x-api-key`.
4. `validateApiKey` checks the key and loads the user.
5. `resetUsage` checks whether 30 days have passed and resets usage if needed.
6. `checkLimit` blocks requests if the monthly limit is reached.
7. Controller reads query keywords and filters the dataset.
8. On successful results, `usageCount` is incremented.
9. API returns matching data in JSON format.

## 📊 Usage Limits

- each user has a default `monthlyLimit` of `100`
- each successful protected search increments `usageCount` by `1`
- if `usageCount >= monthlyLimit`, the API returns `429`
- usage resets after 30 days based on `resetUsageCount`

## ⚠️ Error Handling

The API returns structured errors for common failure cases:

- `400` when required input like `email` or `keywords` is missing
- `401` when the API key header is not provided
- `403` when the API key is invalid
- `404` when no matching results are found
- `429` when the monthly API limit is exceeded
- `500` for unexpected server-side failures

## 🧪 How to Test

### 1. Install dependencies

```bash
npm install
```

### 2. Create environment variables

Add a `.env` file with:

```env
PORT=3000
MONGO_URI=your_mongodb_connection_string
```

### 3. Start the server

```bash
node index.js
```

### 4. Test with Postman or Thunder Client

- register a user
- copy the returned API key
- call `https://symptoapi-b6w8.onrender.com/api/health/symptoms?keywords=...`
- pass the key in `x-api-key`

## 📈 Future Improvements

- add a real deficiency dataset to fully support the deficiency route
- add pagination and better search ranking
- improve keyword matching with fuzzy search
- add unit and integration tests
- add rate limiting by IP
- add Swagger or OpenAPI documentation
- move dataset storage from static JSON to a database collection
- add admin analytics for API usage

# MEDIRA

MediraChain is the tokenized healthcare intelligence network, where patients retain ownership of their health data and are rewarded for participating in research and wellness initiatives. Powered by blockchain and AI, MediraChain AI enables secure collaboration across hospitals, pharmaceutical companies, and researchers while creating a sustainable digital health economy.

## Features

Data Access: Researchers and pharmaceutical companies pay tokens to access permissioned, anonymized datasets.
Patient Rewards: Patients earn tokens for sharing data, participating in clinical trials, completing wellness programs, or adhering to treatments.tokens for sharing data, participating in clinical trials, completing wellness programs, or adh
Staking: Hospitals, research institutions, and data providers stake tokens to participate as trusted network validators.
Governance: Token holders vote on ecosystem proposals, grant allocations, and protocol upgrades.
Payments: Tokens can be used for telemedicine services, healthcare subscriptions, and cross-border settlements.
Research Funding: Community members can fund promising medical studies through DAO-based initiatives.

## Getting Started

1. Clone the repository
2. Install dependencies with `npm install`
3. Set up environment variables:
   - MONGODB_URI
   - GEMINI_API_KEY
   - JWT_SECRET
4. Run the development server with `npm run dev`

This application is for informational purposes only and not a substitute for professional medical advice.



## Notes API (Assessment)

A simple CRUD API for managing notes. The router is mounted at `/api/note`, so all
endpoints below are prefixed accordingly. Data is currently held in an in-memory
store (`auth/models/noteModel.js`) that mirrors the Mongoose model API, so it can be
swapped for MongoDB later without changing the controllers.

### Note object

| Field       | Type   | Description                                  |
| ----------- | ------ | -------------------------------------------- |
| `_id`       | string | 24-char hex id (matches MongoDB ObjectId)    |
| `title`     | string | Note title                                   |
| `content`   | string | Note body                                    |
| `createdAt` | string | ISO timestamp set on creation                |
| `updatedAt` | string | ISO timestamp updated on every modification  |

### Common errors

All errors are returned by the global error handler in this shape:

```json
{ "success": false, "message": "Reason for the error" }
```

| Status | When                                                              |
| ------ | ----------------------------------------------------------------- |
| `400`  | Validation failed (bad body or params)                            |
| `404`  | Note with the given id does not exist                             |
| `500`  | Unexpected server error                                           |

### Validations

- **Body (`POST` / `PUT`)**
  - `title`: required, non-empty string, max **120** characters.
  - `content`: required, non-empty string, max **5000** characters.
  - `title` and `content` are trimmed before being stored.
- **Route param (`GET /:id`, `PUT /:id`, `DELETE /:id`)**
  - `id` must be a 24-char hex string, otherwise `400 "Invalid note id"`.
- **Pagination query (`GET /notes`)**
  - `page` and `pageSize` are optional; each must be a positive integer when provided.

---

### Create a note

`POST /api/note/notes`

Request body:

```json
{
  "title": "This is title",
  "content": "This is content"
}
```

Response `201 Created`:

```json
{
  "success": true,
  "note": {
    "_id": "6f1c2d3e4a5b6c7d8e9f0a1b",
    "title": "This is title",
    "content": "This is content",
    "createdAt": "2026-06-17T14:00:00.000Z",
    "updatedAt": "2026-06-17T14:00:00.000Z"
  }
}
```

Validation errors → `400`: `"Please enter note title"`, `"Title cannot exceed 120 characters"`, `"Please enter note content"`, `"Content cannot exceed 5000 characters"`.

---

### Get all notes (paginated)

`GET /api/note/notes`

Optional query params:

| Param      | Type   | Default | Description                |
| ---------- | ------ | ------- | -------------------------- |
| `page`     | number | `1`     | 1-based page number        |
| `pageSize` | number | `10`    | Number of notes per page   |

Example: `GET /api/note/notes?page=2&pageSize=5`

Response `200 OK`:

```json
{
  "success": true,
  "totalNotes": 12,
  "page": 2,
  "pageSize": 5,
  "notes": [
    {
      "_id": "6f1c2d3e4a5b6c7d8e9f0a1b",
      "title": "This is title",
      "content": "This is content",
      "createdAt": "2026-06-17T14:00:00.000Z",
      "updatedAt": "2026-06-17T14:00:00.000Z"
    }
  ]
}
```

`totalNotes` is the count of total notes. Invalid `page`/`pageSize` → `400` `"page must be a valid number"` / `"pageSize must be a valid number"`.

---

### Get a single note

`GET /api/note/notes/:id`

Response `200 OK`:

```json
{
  "success": true,
  "note": {
    "_id": "6f1c2d3e4a5b6c7d8e9f0a1b",
    "title": "This is title",
    "content": "This is content",
    "createdAt": "2026-06-17T14:00:00.000Z",
    "updatedAt": "2026-06-17T14:00:00.000Z"
  }
}
```

Errors: `400 "Invalid note id"` (malformed id), `404 "Note Not Found"`.

---

### Update a note

`PUT /api/note/notes/:id`

Request body (same validation as create):

```json
{
   "title": "This is title",
   "content": "This is content",
}
```

Response `200 OK`:

```json
{
  "success": true,
  "note": {
    "_id": "6f1c2d3e4a5b6c7d8e9f0a1b",
    "title": "Buy groceries (updated)",
    "content": "Milk, eggs, bread, butter",
    "createdAt": "2026-06-17T14:00:00.000Z",
    "updatedAt": "2026-06-17T14:05:00.000Z"
  }
}
```

Errors: `400` (invalid id or body), `404 "Note Not Found"`.

---

### Delete a note

`DELETE /api/note/notes/:id`

Response `200 OK`:

```json
{
  "success": true,
  "message": "Note deleted successfully"
}
```

Errors: `400 "Invalid note id"`, `404 "Note Not Found"`.

---

### Running the Notes API tests

The endpoints are covered by an integration test suite (`auth/tests/note.test.js`):

```bash
npm test
```

## Note

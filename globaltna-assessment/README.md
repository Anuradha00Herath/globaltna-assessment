# GlobalTNA – Mini Service Request Board

A full-stack web app where homeowners can post service requests and tradespeople can browse, filter, and manage them.

**Stack:** Next.js 14 (App Router) · Node.js + Express · MongoDB + Mongoose · Tailwind CSS

---

## Project Structure

```
globaltna-assessment/
├── backend/          # Express REST API
│   ├── src/
│   │   ├── index.js         # Entry point
│   │   ├── app.js           # Express app setup
│   │   ├── config/db.js     # MongoDB connection
│   │   ├── models/          # Mongoose schemas
│   │   ├── routes/          # Route handlers
│   │   ├── middleware/      # Error handler
│   │   └── seed.js          # Sample data seeder
│   └── __tests__/           # Jest + Supertest API tests
└── frontend/         # Next.js 14 App Router
    └── src/
        ├── app/             # Pages (home, new job, job detail)
        ├── components/      # Shared UI components
        └── lib/api.js       # API client helper
```

---

## Prerequisites

- **Node.js** v18 or later
- **MongoDB** — local install or [Atlas free tier](https://www.mongodb.com/cloud/atlas)
- **npm** v9 or later

---

## Environment Variables

### Backend (`backend/.env`)

Copy `backend/.env.example` to `backend/.env` and fill in the values:

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/globaltna
```

For **MongoDB Atlas**, use:
```env
MONGODB_URI=mongodb+srv://<username>:<password>@<cluster>.mongodb.net/globaltna?retryWrites=true&w=majority
```

### Frontend (`frontend/.env.local`)

Copy `frontend/.env.example` to `frontend/.env.local`:

```env
NEXT_PUBLIC_API_URL=http://localhost:5000
```

Update `NEXT_PUBLIC_API_URL` if your backend is deployed remotely.

---

## Setup & Run

### 1. Clone the repo

```bash
git clone <your-repo-url>
cd globaltna-assessment
```

### 2. Backend

```bash
cd backend
npm install
cp .env.example .env        # Edit MONGODB_URI if needed
npm run dev                 # Starts on http://localhost:5000
```

### 3. (Optional) Seed sample data

```bash
# In the backend directory
npm run seed
```

This inserts 8 sample job requests so you have data to browse immediately.

### 4. Frontend

```bash
cd ../frontend
npm install
cp .env.example .env.local  # Edit NEXT_PUBLIC_API_URL if needed
npm run dev                 # Starts on http://localhost:3000
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## API Reference

Base URL: `http://localhost:5000`

| Method | Endpoint          | Description                                      |
|--------|-------------------|--------------------------------------------------|
| GET    | `/api/jobs`       | List all jobs. Filters: `?category=` `?status=` `?search=` |
| GET    | `/api/jobs/:id`   | Get a single job                                 |
| POST   | `/api/jobs`       | Create a new job                                 |
| PATCH  | `/api/jobs/:id`   | Update job status only                           |
| DELETE | `/api/jobs/:id`   | Delete a job                                     |
| GET    | `/api/health`     | Health check                                     |

### POST `/api/jobs` — Request Body

```json
{
  "title": "Leaking kitchen tap",
  "description": "The tap has been dripping for weeks.",
  "category": "Plumbing",
  "location": "Glasgow",
  "contactName": "Jane Smith",
  "contactEmail": "jane@example.com"
}
```

### PATCH `/api/jobs/:id` — Request Body

```json
{ "status": "In Progress" }
```

Valid statuses: `"Open"` | `"In Progress"` | `"Closed"`

---

## Running Tests

```bash
cd backend
npm test
```

Tests use **Jest** + **Supertest** and connect to a separate test database (`globaltna_test`). A running MongoDB instance is required.

The test suite covers:

- `GET /api/jobs` — empty list, returns all jobs, category filter, status filter
- `POST /api/jobs` — valid creation, missing title (400), invalid email (400)
- `GET /api/jobs/:id` — found, 404 for unknown id
- `PATCH /api/jobs/:id` — status update, invalid status (400)
- `DELETE /api/jobs/:id` — deletes job, 404 for unknown id

---

## Features

### Core
- ✅ Job listing with category and status filters
- ✅ Keyword search across title and description
- ✅ Create new service request with client-side + server-side validation
- ✅ Job detail page with full info
- ✅ Update job status (Open → In Progress → Closed)
- ✅ Delete job with confirmation step
- ✅ Proper HTTP status codes (200, 201, 400, 404, 500)
- ✅ Global error handler on the backend

### Bonus Implemented
- ✅ **Keyword search** across title and description (`?search=` query param, MongoDB text index)
- ✅ **Seed script** with 8 realistic sample jobs
- ✅ **Unit tests** on all API endpoints (Jest + Supertest)

---

## Deployment

### Frontend → Vercel

1. Push repo to GitHub
2. Import to [Vercel](https://vercel.com)
3. Set root directory to `frontend`
4. Add env variable: `NEXT_PUBLIC_API_URL=https://your-backend.onrender.com`

### Backend → Render

1. Create a new **Web Service** on [Render](https://render.com)
2. Set root directory to `backend`
3. Build command: `npm install`
4. Start command: `npm start`
5. Add env variables: `PORT`, `MONGODB_URI`

---

## Data Model

```js
// Collection: jobRequests
{
  title:        String   // required
  description:  String   // required
  category:     String   // enum: Plumbing | Electrical | Painting | Joinery | Other
  location:     String
  contactName:  String
  contactEmail: String   // validated email format
  status:       String   // enum: Open | In Progress | Closed (default: Open)
  createdAt:    Date     // auto-set
}
```

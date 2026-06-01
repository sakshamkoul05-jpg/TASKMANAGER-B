# Task Manager API

A REST API for managing tasks with auth and role-based access. Built for the Primetrade.ai backend intern assignment.

**Stack:** Node.js, Express, MongoDB (Mongoose), JWT, Swagger

---

## What it does

- Register / login with hashed passwords + JWT tokens
- Users can create, view, update, and delete their own tasks
- Admins can see everyone's tasks and list all users
- Input validation on all endpoints
- Pagination on GET endpoints
- Rate limiting and helmet for basic security
- Swagger docs at `/api-docs`

---

## Project structure

```
src/
├── config/        # DB connection
├── controllers/   # Route handlers
├── middleware/     # Auth guard, error handler
├── models/        # Mongoose schemas
├── routes/        # Routes + Swagger annotations
├── utils/         # Logger
└── server.js      # Entry point
```

---

## Quick start

```bash
npm install
# Edit .env with your MongoDB URI
npm run dev
```

Server on `http://localhost:5000`.  
Swagger at `http://localhost:5000/api-docs`.

---

## API endpoints

| Method | Endpoint | Auth | Role | Description |
|--------|----------|------|------|-------------|
| POST | `/api/v1/auth/register` | No | - | Register |
| POST | `/api/v1/auth/login` | No | - | Login |
| GET | `/api/v1/tasks` | Yes | user | My tasks |
| POST | `/api/v1/tasks` | Yes | user | Create task |
| GET | `/api/v1/tasks/:id` | Yes | user | Get task |
| PUT | `/api/v1/tasks/:id` | Yes | user | Update task |
| DELETE | `/api/v1/tasks/:id` | Yes | user | Delete task |
| GET | `/api/v1/users` | Yes | admin | All users |

Query params for paginated endpoints: `?page=1&limit=10`

---

## Things I'd add next

- Unit tests (should have written them lol)
- Better error messaging on some edge cases
- Docker setup for easier deployment
- Refresh token rotation

---

*Built for the Primetrade.ai intern assignment — June 2026*

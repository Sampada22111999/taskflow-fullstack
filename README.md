# TaskFlow — Full Stack Task Management App

A production-ready Task Management application built with **React.js**, **Node.js + Express**, and **MongoDB**.

---

## 🚀 Live Demo

> Deploy using Docker or the manual steps below.

---

## 🛠 Tech Stack

| Layer       | Technology                                 |
|-------------|---------------------------------------------|
| Frontend    | React 18, React Router v6, Context API      |
| Backend     | Node.js 20, Express.js 4                    |
| Database    | MongoDB (Mongoose ODM)                      |
| Auth        | JWT (jsonwebtoken + bcryptjs)               |
| Validation  | express-validator (backend), custom (frontend) |
| Styling     | Pure CSS with CSS custom properties         |
| Testing     | Jest + Supertest (backend)                  |
| Deployment  | Docker + Docker Compose, Nginx              |
| Dev Tools   | Nodemon, Morgan, Helmet, Rate Limiting      |

---

## ✨ Features

### Core
- **User Authentication** — Register, Login, JWT-protected routes
- **CRUD Tasks** — Create, Read, Update, Delete tasks
- **Status Management** — Pending, In Progress, Completed
- **One-click Toggle** — Instantly mark tasks complete/pending

### Filtering & Search
- Filter by status (All / Pending / In Progress / Completed)
- Filter by priority (High / Medium / Low)
- Full-text search with debounce
- Sort by date, title, priority, or due date
- Pagination with configurable page size

### Bonus Features ✅
- 🌙 **Dark Mode** — System-preference aware, persisted in localStorage
- 🐳 **Docker Setup** — Full docker-compose with MongoDB, backend, frontend
- 👥 **Role-Based Access** — `user` and `admin` roles with protected admin routes
- 📄 **Pagination & Search** — Backend-powered with efficient MongoDB queries
- 🧪 **Unit Tests** — Jest + Supertest test suite for API routes
- 🔒 **Security** — Helmet, CORS, rate limiting, input validation

---

## 📁 Folder Structure

```
taskflow/
├── backend/
│   ├── __tests__/          # Jest unit tests
│   │   └── api.test.js
│   ├── controllers/        # Route handlers
│   │   ├── authController.js
│   │   ├── taskController.js
│   │   └── userController.js
│   ├── middleware/
│   │   ├── authMiddleware.js      # JWT protect + authorize
│   │   ├── errorMiddleware.js     # Global error handler
│   │   └── validateMiddleware.js  # express-validator rules
│   ├── models/
│   │   ├── User.js
│   │   └── Task.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── taskRoutes.js
│   │   └── userRoutes.js
│   ├── .env.example
│   ├── Dockerfile
│   ├── package.json
│   └── server.js
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   │   ├── layout/
│   │   │   │   ├── Sidebar.js
│   │   │   │   └── TopBar.js
│   │   │   ├── tasks/
│   │   │   │   ├── TaskCard.js
│   │   │   │   ├── TaskFilters.js
│   │   │   │   ├── TaskModal.js
│   │   │   │   └── StatsBar.js
│   │   │   └── ui/
│   │   │       └── Pagination.js
│   │   ├── context/
│   │   │   ├── AuthContext.js    # Auth state + actions
│   │   │   ├── TaskContext.js    # Task state + actions
│   │   │   └── ThemeContext.js   # Dark/light mode
│   │   ├── hooks/
│   │   │   └── index.js         # useDebounce, useForm, useLocalStorage, useClickOutside
│   │   ├── pages/
│   │   │   ├── LoginPage.js
│   │   │   ├── RegisterPage.js
│   │   │   └── DashboardPage.js
│   │   ├── services/
│   │   │   └── api.js           # Axios instance + API methods
│   │   ├── App.js
│   │   ├── index.js
│   │   └── index.css            # CSS variables + global styles
│   ├── .env.example
│   ├── Dockerfile
│   ├── nginx.conf
│   └── package.json
│
├── docker-compose.yml
└── README.md
```

---

## ⚙️ Setup Instructions

### Option 1: Docker (Recommended)

```bash
# Clone the repo
git clone <your-repo-url>
cd taskflow

# Copy env file and set a strong JWT secret
cp backend/.env.example backend/.env
# Edit JWT_SECRET in backend/.env

# Start all services
docker-compose up --build

# App will be available at:
# Frontend: http://localhost:3000
# Backend API: http://localhost:5000/api
```

### Option 2: Manual Setup

#### Prerequisites
- Node.js 18+
- MongoDB (local or Atlas)

#### Backend

```bash
cd backend
cp .env.example .env
# Edit .env with your MongoDB URI and JWT_SECRET

npm install
npm run dev        # Development (nodemon)
npm start          # Production
npm test           # Run tests
```

#### Frontend

```bash
cd frontend
cp .env.example .env
# Set REACT_APP_API_URL=http://localhost:5000/api

npm install
npm start          # Development (port 3000)
npm run build      # Production build
```

---

## 📡 API Reference

### Authentication

| Method | Endpoint            | Access  | Description          |
|--------|---------------------|---------|----------------------|
| POST   | /api/auth/register  | Public  | Register new user    |
| POST   | /api/auth/login     | Public  | Login, get JWT       |
| GET    | /api/auth/me        | Private | Get current user     |
| PUT    | /api/auth/password  | Private | Change password      |

### Tasks

| Method | Endpoint                  | Access  | Description               |
|--------|---------------------------|---------|---------------------------|
| GET    | /api/tasks                | Private | Get tasks (filter/search/page) |
| POST   | /api/tasks                | Private | Create task               |
| GET    | /api/tasks/:id            | Private | Get single task           |
| PUT    | /api/tasks/:id            | Private | Update task               |
| PATCH  | /api/tasks/:id/toggle     | Private | Toggle complete/pending   |
| DELETE | /api/tasks/:id            | Private | Delete task               |
| DELETE | /api/tasks/completed      | Private | Clear all completed tasks |
| GET    | /api/tasks/admin/all      | Admin   | All users' tasks          |

#### GET /api/tasks — Query Parameters

| Param    | Type   | Default    | Description                          |
|----------|--------|------------|--------------------------------------|
| status   | string | all        | all / pending / in-progress / completed |
| priority | string | —          | low / medium / high                  |
| search   | string | —          | Search title and description         |
| page     | number | 1          | Page number                          |
| limit    | number | 10         | Items per page (max 50)              |
| sortBy   | string | createdAt  | createdAt / title / dueDate / priority |
| order    | string | desc       | asc / desc                           |

### Users

| Method | Endpoint              | Access  | Description         |
|--------|-----------------------|---------|---------------------|
| PUT    | /api/users/profile    | Private | Update profile      |
| GET    | /api/users/stats      | Private | Get task statistics |
| GET    | /api/users            | Admin   | List all users      |
| PATCH  | /api/users/:id/role   | Admin   | Update user role    |

---

## 🗄 Database Design

### User Schema
```
_id, name, email (unique), password (hashed), role (user|admin), avatar, isActive, timestamps
```

### Task Schema
```
_id, title, description, status (pending|in-progress|completed), priority (low|medium|high),
dueDate, tags[], user (ref), timestamps
Indexes: { user, status }, { user, createdAt }, text index on title+description
```

---

## 🔐 Security Measures

- Passwords hashed with bcryptjs (12 rounds)
- JWT with configurable expiry (default 7 days)
- Helmet.js for HTTP security headers
- CORS restricted to frontend origin
- Rate limiting: 100 req/15min globally, 10 req/15min on auth routes
- Input validation via express-validator
- Tasks scoped to authenticated user (no cross-user access)

---

## 🧪 Running Tests

```bash
cd backend
npm test
# Runs Jest with supertest against API routes
# Tests: auth validation, JWT protection, health check, 404 handling
```

---

## 🌐 Deployment

### Render / Railway / Fly.io (Backend)

1. Set environment variables:
   - `MONGODB_URI` — MongoDB Atlas connection string
   - `JWT_SECRET` — Strong random string
   - `NODE_ENV=production`
   - `FRONTEND_URL` — Your deployed frontend URL

2. Deploy from GitHub with `npm start` as start command

### Vercel (Frontend)

1. Set `REACT_APP_API_URL` to your backend URL
2. Deploy from GitHub — zero config for Create React App

---

## 💡 Assumptions & Decisions

1. **MongoDB** chosen for flexible schema and fast iteration; PostgreSQL could substitute with minor ORM changes.
2. **Context API** used over Redux — sufficient for this app's complexity without the boilerplate.
3. **JWT stored in localStorage** — acceptable for this scope; production apps should use httpOnly cookies.
4. **CSS custom properties** used for theming instead of a CSS-in-JS library to minimize bundle size.
5. **Soft delete not implemented** — tasks are hard deleted; soft delete could be added with an `isDeleted` flag.
6. **No email verification** — registration is instant; production should add email confirmation.

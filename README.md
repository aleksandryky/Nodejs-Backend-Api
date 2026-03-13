# Node.js Backend API

REST API backend built with Express.js, MySQL (Sequelize ORM), and JWT authentication.

## Features

- User signup and login
- JWT-based authentication
- User profile (get & update)
- Request validation with express-validator
- Database migrations with Sequelize CLI
- Consistent API response format
- CORS configured for Next.js frontend

## Prerequisites

- Node.js 18+
- MySQL 8+

## Getting Started

```bash
# Install dependencies
npm install

# Copy env file and configure it
cp .env.example .env

# Create the database
npx sequelize-cli db:create

# Run migrations
npx sequelize-cli db:migrate

# Start development server
npm run dev

# Start production server
npm start
```

## Environment Variables

| Variable | Description | Default |
|---|---|---|
| `PORT` | Server port | `5000` |
| `NODE_ENV` | Environment | `development` |
| `DB_HOST` | MySQL host | `127.0.0.1` |
| `DB_PORT` | MySQL port | `3306` |
| `DB_NAME` | Database name | `nodejs_backend_api` |
| `DB_USER` | MySQL user | `root` |
| `DB_PASSWORD` | MySQL password | — |
| `JWT_SECRET` | Secret key for JWT signing | — |
| `JWT_EXPIRES_IN` | Token expiry duration | `7d` |
| `CORS_ORIGIN` | Allowed CORS origin | `http://localhost:3000` |

## Database Migrations

```bash
# Run pending migrations
npx sequelize-cli db:migrate

# Undo last migration
npx sequelize-cli db:migrate:undo

# Undo all migrations
npx sequelize-cli db:migrate:undo:all
```

## API Endpoints

### Health Check

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/health` | Server health check |

### Auth

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/signup` | Register a new user |
| POST | `/api/auth/login` | Login and get JWT token |

### User (Protected — requires Bearer token)

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/users/profile` | Get current user profile |
| PUT | `/api/users/profile` | Update current user profile |

## Request / Response Examples

### Signup

```bash
curl -X POST http://localhost:5000/api/auth/signup \
  -H "Content-Type: application/json" \
  -d '{
    "firstName": "John",
    "lastName": "Doe",
    "email": "john@example.com",
    "phone": "+1234567890",
    "address": "123 Main St",
    "country": "US",
    "password": "secret123"
  }'
```

### Login

```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email": "john@example.com", "password": "secret123"}'
```

### Get Profile (Protected)

```bash
curl http://localhost:5000/api/users/profile \
  -H "Authorization: Bearer <your-jwt-token>"
```

### Response Format

All responses follow a consistent structure:

```json
{
  "success": true,
  "message": "Description of what happened",
  "data": { }
}
```

## Project Structure

```
src/
├── config/
│   ├── db.js            # Sequelize connection
│   ├── database.js      # Sequelize CLI config
│   └── index.js         # App configuration
├── controllers/
│   ├── authController.js
│   └── userController.js
├── middlewares/
│   ├── auth.js          # JWT verification middleware
│   └── validate.js      # Request validation middleware
├── migrations/
│   └── 20260313000001-create-users-table.js
├── models/
│   ├── index.js         # Model aggregator
│   └── User.js          # Sequelize User model
├── routes/
│   ├── authRoutes.js
│   ├── userRoutes.js
│   └── index.js         # Route aggregator
├── seeders/             # Database seed files
├── utils/
│   └── apiResponse.js   # Standardized API responses
├── app.js               # Express app setup
└── server.js            # Entry point
```

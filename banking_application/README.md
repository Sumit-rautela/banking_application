# Banking Application

Full-stack banking management system with React frontend and Node.js/Express backend.

## Features

- User authentication with JWT
- Account management (create, view, toggle status)
- Transactions (deposit, withdrawal, transfer) with ACID compliance
- Transaction history
- Role-based access control (admin/user)

## Tech Stack

**Frontend:** React 19, Vite, React Router, Axios, Bootstrap 5

**Backend:** Node.js, Express 5, MySQL 8, JWT, Bcrypt

**DevOps:** Docker, Docker Compose

## Quick Start with Docker

```bash
# Clone the repository
git clone <repo-url>
cd banking_application

# Start all services
docker-compose up -d

# Access the application
# Frontend: http://localhost:5173
# Backend API: http://localhost:5000/api
# MySQL: localhost:3306
```

## Manual Setup

### Prerequisites

- Node.js 20+
- MySQL 8+
- npm or yarn

### Backend Setup

```bash
cd backend

# Install dependencies
npm install

# Create .env file
cp .env.example .env
# Edit .env with your MySQL credentials

# Create database and run schema
mysql -u root -p < schema.sql

# Start server
npm run dev
```

Backend runs on http://localhost:5000

### Frontend Setup

```bash
cd frontend

# Install dependencies
npm install

# Create .env file
echo "VITE_API_BASE_URL=http://localhost:5000/api" > .env

# Start dev server
npm run dev
```

Frontend runs on http://localhost:5173

## API Documentation

### Authentication

**POST** `/api/auth/login`
```json
{
  "username": "user@example.com",
  "password": "password123"
}
```

### Users (Protected)

**GET** `/api/users` - List all users

**POST** `/api/users` - Create user

**GET** `/api/users/:id` - Get user profile

**PATCH** `/api/users/:id/status` - Toggle user status (admin only)

### Accounts (Protected)

**POST** `/api/accounts` - Create account

### Transactions (Protected)

**POST** `/api/transactions` - Create transaction

**GET** `/api/transactions/:accountId` - Get transaction history

## Testing

```bash
cd backend
npm test
```

## Environment Variables

### Backend (.env)

```env
PORT=5000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=bankingsystem
JWT_SECRET=your-secret-key
JWT_EXPIRES_IN=7d
```

### Frontend (.env)

```env
VITE_API_BASE_URL=http://localhost:5000/api
```

## Project Structure

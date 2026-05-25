# Secure Role Dashboard

A modern role-based Single Page Application (SPA) built using Angular and Node.js with TypeScript.  
This project demonstrates authentication, role-based authorization, asynchronous API handling, modular architecture, and responsive dashboard design.

---

# Tech Stack

## Frontend
- Angular 17+
- TypeScript
- Angular Material
- RxJS

## Backend
- Node.js
- Express.js
- TypeScript

## Database
- MongoDB Atlas

---

# Features

## Authentication
- User Login
- Role-based Login
- JWT Authentication
- Route Protection using Guards

## User Roles
### General User
- View profile information
- Access user records
- Dashboard access

### Admin
- Manage users
- Add/Edit/Delete users
- Role management
- View all users

---

# Functional Requirements Implemented

 Login Page  
 User Role Selection  
 Dummy API Integration  
 Delayed API Response Simulation  
 Asynchronous Data Loading  
 User Dashboard  
 Admin Dashboard  
 User Management Module  
 Responsive UI  
 Modular Angular Services  
 Clean Architecture  

---

# Project Architecture

## Frontend Structure

```bash
src/app/
│
├── core/
├── shared/
├── auth/
├── dashboard/
├── admin/
├── services/
├── guards/
├── models/
└── interceptors/
```

---

## Backend Structure

```bash
backend/
│
├── src/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── services/
│   └── server.ts
│
├── package.json
└── tsconfig.json
```

---

# Authentication Flow

1. User enters:
   - User ID
   - Password
   - Role

2. Backend validates credentials

3. JWT token is generated

4. Frontend stores token securely

5. Route Guards protect private routes

---

# Async API Simulation

To demonstrate asynchronous processing, API responses are intentionally delayed using:

```ts
setTimeout(() => {
   res.json(data);
}, 3000);
```

Frontend displays:
- Loading Spinner
- Skeleton UI
- Async Observable Handling

---

# UI Highlights

- Responsive Dashboard Layout
- Angular Material Components
- Modern Card UI
- Sidebar Navigation
- Loading Indicators
- Form Validation
- Clean Typography

---

# API Endpoints

## Authentication

| Method | Endpoint | Description |
|--------|-----------|-------------|
| POST | /api/auth/login | User Login |

---

## Users

| Method | Endpoint | Description |
|--------|-----------|-------------|
| GET | /api/users | Get all users |
| GET | /api/users/:id | Get user by ID |
| POST | /api/users | Create user |
| PUT | /api/users/:id | Update user |
| DELETE | /api/users/:id | Delete user |

---

#  Demo Credentials

## Admin
```bash
User ID: admin
Password: admin123
Role: Admin
```

## General User
```bash
User ID: user
Password: user123
Role: General User
```

---

# Installation

## Clone Repository

```bash
git clone https://github.com/your-username/secure-role-dashboard.git
```

---

# Frontend Setup

```bash
cd frontend
npm install
ng serve
```

Application runs on:
```bash
http://localhost:4200
```

---

# Backend Setup

```bash
cd backend
npm install
npm run dev
```

Server runs on:
```bash
http://localhost:5000
```

---

# Environment Variables

Create a `.env` file inside backend folder:

```env
PORT=5000
MONGO_URI=your_mongodb_connection
JWT_SECRET=your_secret_key
```

---

# Deployment

## Frontend
- Vercel / Netlify

## Backend
- Render

## Database
- MongoDB Atlas

---

#  Screenshots

## Login Page
- User authentication interface

## Dashboard
- User details and records table

## Admin Panel
- User management module

---

# Concepts Demonstrated

- Angular SPA Development
- TypeScript Programming
- REST API Integration
- JWT Authentication
- Role-Based Access Control
- Async Programming
- Modular Architecture
- Responsive UI Design
- CRUD Operations

---

# Future Enhancements

- Refresh Token Authentication
- Real-time Notifications
- Audit Logs
- Docker Deployment
- Unit Testing
- CI/CD Pipeline


# Author

Developed as part of the technical assessment for Software Engineer - Intern role

---

# License

This project is for assessment and educational purposes only.
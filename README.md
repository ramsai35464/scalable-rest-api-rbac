# 🚀 Scalable REST API with RBAC – Task Manager

A full-stack **Scalable Task Management System** implementing **Role-Based Access Control (RBAC)** with secure authentication, authorization, and task handling features. This project demonstrates modern backend architecture combined with a clean React frontend.

---

## 📌 Project Overview

This application is a scalable RESTful system where users can:

* Register and login securely
* Manage personal tasks
* Access routes based on assigned roles (User/Admin)
* Experience protected APIs using JWT authentication

The system follows best practices such as modular architecture, validation middleware, secure headers, and environment configuration.

---

## 🛠️ Tech Stack

### Backend

* Node.js
* Express.js
* TypeScript
* Prisma ORM
* SQLite (development DB)
* JWT Authentication
* bcryptjs (Password hashing)
* Helmet, CORS, Morgan

### Frontend

* React.js
* Axios
* React Router
* CSS

---

## 📂 Project Structure

```
scalable-rest-api-rbac/
│
├── backend/
│   ├── prisma/
│   ├── src/
│   │   ├── config/
│   │   ├── middleware/
│   │   ├── modules/
│   │   │   ├── auth/
│   │   │   ├── tasks/
│   │   │   └── users/
│   │   ├── utils/
│   │   ├── app.ts
│   │   └── server.ts
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── api/
│   │   ├── pages/
│   │   ├── utils/
│   │   └── App.js
│   └── package.json
└── README.md
```

---

## 🔐 Features

### ✅ Authentication

* User Registration
* User Login
* Password encryption using bcrypt
* JWT token generation and validation

### ✅ RBAC

* Role-based middleware
* Admin-only access to user management
* Secure route protection

### ✅ Task Management

* Create tasks
* View personal tasks
* Delete tasks

---

## ⚙️ Installation & Setup

### 1️⃣ Clone the repository

```bash
git clone https://github.com/ramsai35464/scalable-rest-api-rbac.git
cd scalable-rest-api-rbac
```

---

### 2️⃣ Backend Setup

```bash
cd backend
npm install
```

Create `.env` file:

```
PORT=3001
JWT_SECRET=your_secret_key
```

Run Prisma migrations:

```bash
npx prisma migrate dev
```

Start Backend Server:

```bash
npm run dev
```

Server runs on: [http://localhost:3001](http://localhost:3001)

---

### 3️⃣ Frontend Setup

```bash
cd frontend
npm install
npm start
```

Frontend runs on: [http://localhost:3000](http://localhost:3000)

---

## 🔗 API Endpoints

### Auth Routes

| Method | Endpoint              | Description   |
| ------ | --------------------- | ------------- |
| POST   | /api/v1/auth/register | Register user |
| POST   | /api/v1/auth/login    | Login user    |

### Task Routes

| Method | Endpoint          | Description |
| ------ | ----------------- | ----------- |
| GET    | /api/v1/tasks     | Get tasks   |
| POST   | /api/v1/tasks     | Create task |
| DELETE | /api/v1/tasks/:id | Delete task |

---

## 🧪 Sample User Roles

| Role  | Permissions          |
| ----- | -------------------- |
| USER  | Create/view tasks    |
| ADMIN | Manage users + tasks |

---

## ✅ How to Use

1. Register a new account
2. Login with credentials
3. Create tasks in dashboard
4. Role-based features activate automatically

---

## 📸 Screens

* Login Page
* Register Page
* Dashboard with Task Management

---

## 🚀 Deployment

You can deploy this project using:

* Vercel (Frontend)
* Render / Railway (Backend)
* Supabase / PlanetScale (Database)

---

## 👨‍💻 Developer

**Name:** Ramsai

**GitHub:** [https://github.com/ramsai35464](https://github.com/ramsai35464)

---

## 📄 License

This project is licensed for educational and demonstration purposes.

---

## ✅ Assignment Status

✔ Backend Completed
✔ Frontend Completed
✔ GitHub Uploaded
✔ Functional RBAC System

---

### 🎯 Final Note

This project showcases secure scalable architecture with modern development practices, making it suitable for production-ready RBAC systems and real-world task management applications.

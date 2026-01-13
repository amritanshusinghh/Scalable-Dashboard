# Scalable Web App with Authentication & Dashboard

This repository contains a **full-stack scalable web application** built as part of the Frontend Developer Intern assignment. The project demonstrates modern frontend development, secure backend integration, and clean architecture suitable for real-world applications.

---

## 📌 Project Overview

The application provides:

* Secure user authentication using JWT
* Protected dashboard access
* User profile management
* Task management system with full CRUD operations
* Search and filter functionality
* Scalable and modular project structure

The project is built with a **React frontend** and a **Node.js + Express backend**, connected via REST APIs and backed by **MongoDB**.

---

## 🛠 Tech Stack

### Frontend

* React.js (Vite)
* Bootstrap 5
* Axios
* React Router v6
* Context API

### Backend

* Node.js
* Express.js
* MongoDB (Mongoose)
* JWT Authentication
* bcrypt for password hashing

---

## ✨ Key Features

### Authentication & Security

* User registration and login
* JWT-based authentication
* Password hashing with bcrypt
* Protected routes and APIs

### Dashboard

* View and update user profile
* Task management (Create, Read, Update, Delete)
* Task completion toggle
* Search and filter tasks
* Logout functionality

### UI/UX

* Responsive design using Bootstrap
* Clean and modern dashboard layout
* User-friendly forms with validation

---

## 📂 Project Structure

```
Primetrade.ai/
├── frontend/
│   └── README.md        # Frontend documentation
├── backend/
│   └── README.md        # Backend API documentation
├── SCALING.md           # Production scaling strategy
└── README.md            # Main project overview
```

---

## ▶️ Running the Project Locally

### 1️⃣ Backend Setup

```bash
cd backend
npm install
npm start
```

Backend runs on:

```
http://localhost:5000
```

---

### 2️⃣ Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

Frontend runs on:

```
http://localhost:5173
```

---

## 📘 Documentation

* **Frontend details:** `frontend/README.md`
* **Backend API docs:** `backend/README.md`
* **Scaling strategy:** `SCALING.md`

---

## 🚀 Scalability & Production Readiness

The application is designed with scalability in mind:

* Stateless JWT authentication for horizontal scaling
* Modular frontend and backend architecture
* Clear separation of concerns
* Ready for caching, load balancing, and CI/CD integration

Detailed scaling strategies are documented in `SCALING.md`.

---

## 🧠 Summary

This project showcases a complete full-stack application with a strong focus on frontend engineering, security best practices, and scalable architecture.

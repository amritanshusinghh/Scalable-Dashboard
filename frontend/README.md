# Frontend – Scalable Web App Dashboard

This is the frontend of the **Scalable Web App with Authentication & Dashboard** built as part of the Frontend Developer Intern assignment.

The frontend is developed using **React.js** and focuses on clean UI, secure authentication, and seamless integration with the backend APIs.

---

## 🛠 Tech Stack

* **React.js** (Vite)
* **Bootstrap 5** (UI & responsiveness)
* **Axios** (API communication)
* **React Router v6** (Routing)
* **Context API** (Authentication state management)

---

## ✨ Features

### Authentication

* User registration
* User login with JWT
* Client-side form validation
* Logout functionality

### Authorization

* Protected routes (Dashboard accessible only after login)
* Automatic redirect to login for unauthenticated users

### Dashboard

* View logged-in user profile
* Update user profile (name)
* Task management system (CRUD)

  * Create task
  * View tasks
  * Mark task as completed
  * Delete task
* Search & filter tasks

### UI/UX

* Responsive design using Bootstrap
* Card-based layout
* Clean and modern dashboard interface

---

## 📂 Folder Structure

```
src/
├── components/
│   └── common/
│       ├── Navbar.jsx
│       └── ProtectedRoute.jsx
├── context/
│   └── AuthContext.jsx
├── pages/
│   ├── auth/
│   │   ├── Login.jsx
│   │   └── Register.jsx
│   └── dashboard/
│       ├── Dashboard.jsx
│       ├── Tasks.jsx
│       └── Profile.jsx
├── services/
│   ├── api.js
│   ├── authService.js
│   └── taskService.js
├── utils/
│   └── validators.js
├── App.jsx
├── main.jsx
└── index.css
```

---

## 🔐 Authentication Flow

1. User registers or logs in
2. Backend returns JWT token
3. Token is stored in `localStorage`
4. Axios interceptor attaches token to API requests
5. Protected routes validate authentication status

---

## 🌐 Environment Configuration

Create a `.env` file in the frontend root:

```
VITE_API_BASE_URL=http://localhost:5000/api
```

---

## ▶️ Running the Frontend Locally

```bash
npm install
npm run dev
```

Application will run at:

```
http://localhost:5173
```

---

## 🔗 Backend Dependency

The frontend requires the backend server to be running.

Backend documentation can be found at:

```
backend/README.md
```

---

## 🚀 Scalability Considerations

* Centralized API service layer
* Modular component-based architecture
* Ready for code splitting and lazy loading
* Easy migration to Material UI or Tailwind if needed

---

## ✅ Summary

This frontend application is designed to be scalable, secure, and easy to maintain. It demonstrates best practices in React development, authentication handling, and UI composition suitable for real-world applications.

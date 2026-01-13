# Backend API Documentation

## Base URL

```
http://localhost:5000/api
```

---

## Authentication APIs

### Register User

**POST** `/auth/register`

Request Body:

```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}
```

Success Response (201):

```json
{
  "token": "<JWT_TOKEN>"
}
```

Error Responses:

* 400: User already exists
* 400: Invalid email

---

### Login User

**POST** `/auth/login`

Request Body:

```json
{
  "email": "john@example.com",
  "password": "password123"
}
```

Success Response (200):

```json
{
  "token": "<JWT_TOKEN>"
}
```

Error Responses:

* 401: Invalid credentials

---

## User Profile APIs (Protected)

> All endpoints below require JWT authentication.

### Authorization Header

```
Authorization: Bearer <JWT_TOKEN>
```

---

### Get User Profile

**GET** `/users/profile`

Success Response:

```json
{
  "_id": "user_id",
  "name": "John Doe",
  "email": "john@example.com"
}
```

---

### Update User Profile

**PUT** `/users/profile`

Request Body:

```json
{
  "name": "Updated Name"
}
```

Success Response:

```json
{
  "_id": "user_id",
  "name": "Updated Name",
  "email": "john@example.com"
}
```

---

## Task APIs (Protected CRUD)

### Create Task

**POST** `/tasks`

Request Body:

```json
{
  "title": "Learn JWT Authentication"
}
```

Success Response:

```json
{
  "_id": "task_id",
  "title": "Learn JWT Authentication",
  "completed": false
}
```

---

### Get All Tasks

**GET** `/tasks`

Success Response:

```json
[
  {
    "_id": "task_id",
    "title": "Learn JWT Authentication",
    "completed": false
  }
]
```

---

### Update Task (Toggle Completion)

**PUT** `/tasks/:id`

Success Response:

```json
{
  "_id": "task_id",
  "completed": true
}
```

---

### Delete Task

**DELETE** `/tasks/:id`

Success Response:

```json
{
  "message": "Task deleted"
}
```

---

## Notes

* All protected routes require a valid JWT token
* JWT is passed using the Authorization header
* Data is user-specific and isolated per account

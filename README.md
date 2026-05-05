### 📖 Project README: Task Manager API

# 🚀 Task Manager API

A production-ready RESTful API built with **Node.js**, **Express**, and **MongoDB**. This project serves as a comprehensive demonstration of secure backend architecture, implementing multi-user support with private data silos and session management.

## 🛠️ Tech Stack
*   **Runtime:** Node.js
*   **Framework:** Express.js
*   **Database:** MongoDB via Mongoose ODM
*   **Security:** JSON Web Tokens (JWT), bcryptjs
*   **Environment:** Docker (MongoDB containerization)

## 🏗️ Core Architecture & Implementation

### 1. Security & Authentication
*   **Password Hashing:** Implemented a **Mongoose Pre-Save Hook** that automatically hashes user passwords using `bcrypt` before they are persisted in the database.
*   **Stateless vs. Stateful JWT:** While JWTs are inherently stateless, we implemented a **Token Array** in the User model. This allows the backend to track active sessions, enabling features like "Logout from all devices."
*   **The "Bouncer" Middleware:** A custom `auth` middleware intercepts incoming requests to private routes, verifying the JWT against the database and ensuring the session is still active.

### 2. Private Data Silos (Ownership)
Every task in the database is strictly associated with an `owner` (User ID). All CRUD operations are scoped to the authenticated user:
*   Users can **only** read their own tasks.
*   Users can **only** update/delete tasks they created.
*   Queries use `{ _id: taskId, owner: req.user._id }` to prevent ID-guessing attacks.

### 3. Session Management
*   **Login:** Validates credentials and issues a new token.
*   **Logout:** Filters the specific token used for the current request out of the user's `tokens` array.
*   **Logout All:** Clears the entire `tokens` array, effectively killing all active sessions for that account.

## 🛣️ API Endpoints

### User Routes
| Method | Endpoint | Description | Auth Required |
| :--- | :--- | :--- | :--- |
| POST | `/users` | Create a new user account | No |
| POST | `/users/login` | Authenticate and get token | No |
| GET | `/users/me` | Get the current user profile | **Yes** |
| POST | `/users/logout` | Invalidate current session | **Yes** |
| POST | `/users/logoutAll` | Invalidate all sessions | **Yes** |

### Task Routes
| Method | Endpoint | Description | Auth Required |
| :--- | :--- | :--- | :--- |
| POST | `/tasks` | Create a new task | **Yes** |
| GET | `/tasks` | Fetch all user tasks (supports filters) | **Yes** |
| GET | `/tasks/:id` | Fetch a specific task | **Yes** |
| PATCH | `/tasks/:id` | Update a task | **Yes** |
| DELETE | `/tasks/:id` | Delete a task | **Yes** |

---

## 🚦 Getting Started (Local Development)

1.  **Start Database:** Run `docker run -d --name task-mongo -p 27017:27017 mongo`.
2.  **Environment Variables:** Create a `.env` file with `PORT`, `MONGO_URI`, and `JWT_SECRET`.
3.  **Install:** `npm install`.
4.  **Launch:** `npm start` or `npm run dev`.

---



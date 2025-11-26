# QuickNotes – MERN Stack Project

## 📌 Overview

**QuickNotes** is a **full-stack web application** designed for simple, secure note-taking. It's built with the **MERN** (MongoDB, Express.js, React.js, and Node.js) stack.

This application enables users to **register**, **log in**, and perform **CRUD** (Create, Read, Update, Delete) operations on their notes. The backend is secured using **JWT authentication**, and the frontend offers a clean, user-friendly interface for seamless interaction with the APIs.

---

## ⚡ Features

### Backend (Node.js/Express)
* User registration & login with **hashed passwords** (`bcryptjs`).
* **JWT-based authentication** handled via HTTP-only cookies.
* **CRUD APIs** for managing notes.
* Robust input validation and error handling.
* Modular and scalable API versioning-ready structure.
* **MongoDB** database integration via Mongoose.

### Frontend (React.js/Vite)
* Responsive UI built with **React** and **Tailwind CSS**.
* Dedicated **Sign Up** and **Sign In** pages.
* **Dashboard** for listing, viewing, and managing notes.
* Client-side protection for routes requiring authentication.
* **Toast notifications** (React Hot Toast) for user feedback.

### Security & Scalability
* Secure **JWT token handling** via **HTTP-only cookies**.
* Input sanitization and validation against common vulnerabilities.
* Modular, scalable folder structure.
* Ready for advanced features like caching (e.g., Redis), centralized logging, and **Docker** deployment.

---

## 🛠 Technologies Used

| Category | Technology | Description |
| :--- | :--- | :--- |
| **Frontend** | `React.js`, `Vite` | UI Framework and build tool |
| | `Tailwind CSS` | Utility-first CSS framework for styling |
| | `Axios`, `React Router` | HTTP client and client-side routing |
| | `React Hot Toast` | Simple and popular toast notifications |
| **Backend** | `Node.js`, `Express.js` | Runtime environment and web framework |
| | `MongoDB`, `Mongoose` | NoSQL database and ORM |
| | `bcryptjs`, `jsonwebtoken` | Password hashing and JWT authentication |
| **Tools** | `Postman`/`Swagger` | API testing and documentation |

---

## 🚀 Getting Started

### Prerequisites

* **Node.js** (>= 18)
* **npm** or **yarn**
* **MongoDB** (local installation or cloud service like MongoDB Atlas)
* **Git**

### Backend Setup

1.  **Clone the repository:**
    ```bash
    git clone [https://github.com/yourusername/QuickNotes.git](https://github.com/yourusername/QuickNotes.git)
    cd QuickNotes/backend
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    ```

3.  **Create a `.env` file** in the `backend` directory with the following variables:
    ```
    PORT=5001
    MONGO_URI=your_mongodb_uri_here
    JWT_SECRET=your_strong_secret_key_here
    NODE_ENV=development
    ```

4.  **Start the backend server:**
    ```bash
    npm run dev
    ```
    The API will be running at `http://localhost:5001/api`.

### Frontend Setup

1.  **Navigate to the frontend folder:**
    ```bash
    cd ../frontend
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    ```

3.  **Start the React application:**
    ```bash
    npm run dev
    ```
    The frontend will be accessible at `http://localhost:5173`.

---

## 🗂 API Endpoints

### Auth

| Method | Route | Description |
| :--- | :--- | :--- |
| `POST` | `/auth/signup` | Register a new user |
| `POST` | `/auth/login` | Log in a user (sets JWT cookie) |
| `POST` | `/auth/logout` | Log out a user (clears JWT cookie) |

### Notes (Protected Routes)

These routes require a valid JWT cookie to be present in the request.

| Method | Route | Description |
| :--- | :--- | :--- |
| `GET` | `/notes` | Get all notes for the logged-in user |
| `POST` | `/notes` | Create a new note |
| `GET` | `/notes/:id` | Get a specific note by ID |
| `PUT` | `/notes/:id` | Update a note by ID |
| `DELETE` | `/notes/:id` | Delete a note by ID |

---

## 📖 Frontend Usage

1.  Navigate to **`http://localhost:5173`** in your web browser.
2.  **Sign Up:** Create a new user account.
3.  **Sign In:** Log in to access the application dashboard.
4.  **Dashboard:** Once logged in, you can view your existing notes, or use the interface to **Create**, **Update**, or **Delete** new notes.
5.  Attempting to access protected routes (e.g., the dashboard) without being logged in will redirect you to the sign-in page.

---
## Logs
All API and frontend interaction logs are available in the `logs/` folder.
Includes:
- API request/response logs (Postman collection)
- Backend console logs
- Frontend UI screenshots

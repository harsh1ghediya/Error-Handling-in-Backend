# Error-Handling-in-Backend
# 🚀 Centralized Error Handling System

## 📌 Overview

This project implements a **centralized error handling mechanism** in a Node.js backend to ensure consistent, clean, and scalable error management across the application.

Instead of handling errors in every controller, all errors are routed through a **global error middleware**, making the system more maintainable and production-ready.

---

## 🎯 Features

* 🧩 Centralized error handling
* 🛑 Custom error class (`AppError`)
* ⚡ Consistent API error responses
* 🔄 Reduced code duplication
* 📈 Scalable architecture

---

## 🛠 Tech Stack

* Node.js
* Express.js

---

## ⚙️ Architecture Flow

```
Route → Controller → Service → (Error Occurs) → next(error) → Global Error Middleware → Response
```

---

## 🧱 Components

### 1️⃣ Custom Error Class

Used to create structured, operational errors.

```js
class AppError extends Error {
  constructor(message, statusCode) {
    super(message);
    this.statusCode = statusCode;
    this.isOperational = true;

    Error.captureStackTrace(this, this.constructor);
  }
}
```

---

### 2️⃣ Global Error Middleware

Handles all errors in one place.

```js
module.exports = (err, req, res, next) => {
  const statusCode = err.statusCode || 500;

  res.status(statusCode).json({
    message: err.message || "Internal Server Error",
  });
};
```

---

### 3️⃣ Usage in Controllers

```js
const AppError = require("../utils/AppError");

if (!user) {
  return next(new AppError("User not found", 404));
}
```

---

## 🧠 Why Centralized Error Handling?

* Keeps controllers clean
* Avoids repetitive try/catch blocks
* Ensures consistent error responses
* Easier debugging and maintenance
* Scales well in large applications

---

## 🚨 Types of Errors

### ✅ Operational Errors

* Invalid input
* Unauthorized access
* Resource not found

Handled using `AppError`

---

### ❌ System Errors

* Server crash
* Database failure

Handled as generic errors (500)

---

## 🔥 Best Practices

* Use `next(error)` instead of throwing directly
* Avoid try/catch in every controller
* Separate business logic from error handling
* Always return meaningful error messages

---

## ⚡ Future Improvements

* Logging integration (Winston)
* Error categorization (validation, auth, etc.)
* Environment-based error responses
* Error tracking (Sentry, etc.)

---

## 📊 Status

🚧 In Progress – Building production-ready backend systems step by step.

---

## 👨‍💻 Author

Backend Engineer focused on scalable systems, clean architecture, and real-world backend practices.


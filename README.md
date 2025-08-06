# Auth API

A simple authentication API built with Node.js, Express, and MongoDB.  
This project supports user registration, login, and JWT-based authentication.

## Features

- User registration with hashed passwords
- User login with JWT token generation
- Protected routes using authentication middleware
- Structured logging for debugging and monitoring
- Modular code structure for scalability

## Getting Started

### Prerequisites

- Node.js (v16+ recommended)
- MongoDB instance (local or cloud)
- npm

### Installation

1. **Clone the repository:**

   ```sh
   git clone <your-repo-url>
   cd auth
   ```

2. **Install dependencies:**

   ```sh
   npm install
   ```

3. **Set up environment variables:**

   Create a `.env` file in the root directory with the following:

   ```
   MONGODB_URI=<your-mongodb-uri>
   JWT_SECRET=<your-secret-key>
   PORT=5000
   ```

4. **Start the server:**
   ```sh
   npm start
   ```

## API Endpoints

### Register

- **POST** `/api/auth/register`
- **Body:**
  ```json
  {
    "name": "John Doe",
    "email": "john@example.com",
    "password": "yourpassword",
    "role": "user"
  }
  ```
- **Response:**  
  `200 OK`
  ```json
  { "message": "User registered successfully" }
  ```

### Login

- **POST** `/api/auth/login`
- **Body:**
  ```json
  {
    "email": "john@example.com",
    "password": "yourpassword"
  }
  ```
- **Response:**  
  `200 OK`
  ```json
  { "message": "Login successful", "token": "<jwt-token>" }
  ```

### Protected Route Example

- Add `Authorization: Bearer <jwt-token>` header to access protected routes.

## Project Structure

```
/controllers      # Route handlers
/middleware       # Authentication middleware
/models           # Mongoose models
/routes           # Express route definitions
/utils            # Logger and response helpers
```

## Scripts

- `npm start` — Start the server

## Further additions

Since this is a basic take home assignment so i have tried to keep the architecture very
simple. To further improve this project we can add things like request validation,
separte service for handling all mongodb queries, error codes and message as constants, tests and maybe lint as well

# Task Management REST API

A RESTful Task Management API built using **Node.js, Express.js, MongoDB, and Mongoose**. It allows users to register, log in, manage their tasks, and securely access protected routes using JWT authentication.

## Features

### Task Management
- Create a new task
- Get all tasks
- Get a task by ID
- Update a task by ID
- Delete a task by ID

### User Authentication
- User registration
- User login
- Password hashing using bcrypt
- JWT-based authentication
- Protected routes using authentication middleware
- Get currently logged-in user details
- User logout
- Token blacklist to prevent logged-out tokens from being reused

## Technologies Used

- Node.js
- Express.js
- MongoDB Atlas
- Mongoose
- JSON Web Token (JWT)
- bcryptjs
- cookie-parser
- dotenv

## Project Structure

```text
Backend_task/
│
├── src/
│   ├── configs/
│   │   └── db.js
│   │
│   ├── controllers/
│   │   ├── auth.controller.js
│   │   └── task.controller.js
│   │
│   ├── middlewares/
│   │   └── authMiddleware.js
│   │
│   ├── models/
│   │   ├── blackListToken.model.js
│   │   ├── task.model.js
│   │   └── user.model.js
│   │
│   ├── routes/
│   │   ├── authRoutes.js
│   │   └── task.routes.js
│   │
│   └── app.js
│
├── .env
├── .gitignore
├── package.json
├── package-lock.json
└── server.js
```

## Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/Chaitanya318/Backend-Task
```

### 2. Navigate to the project directory

```bash
cd Backend_task
```

### 3. Install dependencies

```bash
npm install
```

### 4. Configure environment variables

Create a `.env` file in the root directory and add:

```env
PORT=3000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

Replace the placeholder values with your MongoDB Atlas connection string and a secure JWT secret.

### 5. Run the application

```bash
npm run dev
```

The server will start at:

```text
http://localhost:3000
```

## API Endpoints

The route prefixes depend on how the routers are mounted in `src/app.js`.

### Authentication Routes

| Method | Route | Description |
|---|---|---|
| POST | `/register` | Register a new user |
| POST | `/login` | Login an existing user |
| GET | `/get-me` | Get logged-in user details |
| POST | `/logout` | Logout the user |

### Task Routes

| Method | Route | Description |
|---|---|---|
| POST | `/tasks` | Create a task |
| GET | `/tasks` | Get all tasks |
| GET | `/tasks/:id` | Get a task by ID |
| PUT | `/tasks/:id` | Update a task |
| DELETE | `/tasks/:id` | Delete a task |

**Note:** Task routes are protected by authentication middleware. A valid login token is required to access them.

## Example Request Bodies

### Register User

```json
{
  "name": "John",
  "email": "john@example.com",
  "password": "password123"
}
```

### Login User

```json
{
  "email": "john@example.com",
  "password": "password123"
}
```

### Create Task

```json
{
  "title": "Complete Backend Assignment",
  "description": "Build a Task Management REST API",
  "completed": false
}
```

## Authentication Flow

1. A user registers with their name, email, and password.
2. The password is hashed using bcryptjs before being stored.
3. During login, the password is compared with the stored hash.
4. A JWT token is generated after successful authentication.
5. The token is stored in an HTTP cookie.
6. Authentication middleware verifies the token before allowing access to protected routes.
7. During logout, the token is added to the blacklist and the cookie is cleared.

## Database

This project uses **MongoDB Atlas** as its database and Mongoose for database operations.

The application contains models for:

- User
- Task
- Blacklisted Token

## Testing

API endpoints can be tested using Postman.

Recommended testing sequence:

1. Register a new user.
2. Login using the registered credentials.
3. Create a task.
4. Retrieve all tasks.
5. Retrieve a task using its ID.
6. Update a task.
7. Delete a task.
8. Get the logged-in user's details.
9. Logout and verify that protected routes reject the blacklisted token.

## Security

- Passwords are hashed before storage.
- JWT is used to authenticate users.
- Protected routes require a valid token.
- Logged-out tokens are blacklisted.
- Environment variables are used to store sensitive configuration.

## Author

Chaitanya Mungase

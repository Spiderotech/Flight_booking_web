# Backend Documentation

## Overview

The backend is a Node.js and Express application using MongoDB through Mongoose. It currently focuses on user authentication and user persistence. It uses bcrypt for password hashing and JSON Web Tokens for access token generation.

## Location

```text
Server/
```

## Backend Script

Run this command from the `Server` folder:

```bash
npm start
```

The command runs:

```bash
nodemon app.js
```

## Server Entry Point

Main file:

```text
Server/app.js
```

Responsibilities:

- Create Express app.
- Create HTTP server.
- Apply Express middleware.
- Apply server configuration.
- Connect to MongoDB.
- Register routes.
- Add not-found handler.
- Start the server.

## Server Port

The backend is configured in:

```text
Server/src/config/config.js
```

Current port:

```text
3000
```

## Database

The backend uses MongoDB with Mongoose.

Connection file:

```text
Server/src/framework/database/connection.js
```

User model:

```text
Server/src/framework/database/mongodb/models/userModel.js
```

### User Schema

| Field | Type | Required | Notes |
| --- | --- | --- | --- |
| `name` | String | Yes | User display name |
| `email` | String | Yes | Unique email |
| `password` | String | No | Stored for normal users |
| `google` | Boolean | No | Marks Google-created users |

## Backend Architecture

The backend uses a layered structure.

### Entity Layer

Location:

```text
Server/src/entities/
```

Purpose:

- Create domain-like user data objects.
- Provide getter methods used by repository implementations.

### Application Layer

Location:

```text
Server/src/application/
```

Purpose:

- Define user use cases.
- Define interfaces for repositories and services.

Use cases:

- `Createuser.js`
- `Createusergoogle.js`
- `Googlelogin.js`
- `Login.js`

### Adapter Layer

Location:

```text
Server/src/adapters/
```

Purpose:

- Convert HTTP requests into use case calls.
- Return use case responses as JSON.

Main controller:

```text
Server/src/adapters/controllers/user/userController.js
```

### Framework Layer

Location:

```text
Server/src/framework/
```

Purpose:

- Express configuration.
- Route registration.
- Database implementation.
- Service implementation.

## Middleware

Configured in:

```text
Server/src/framework/webserver/express.js
```

Current middleware:

- `morgan("dev")`
- `express.json()`
- `express.urlencoded({ extended: true })`
- `cors()`

## Authentication

Authentication service implementation:

```text
Server/src/framework/services/admin/userServiceImp.js
```

Current service methods:

- `bcryptpassword(password)`: hashes a password with bcrypt.
- `comparePassword(password, hashPassword)`: compares plain password with hash.
- `generateAccessToken(user)`: signs a JWT access token with 25 minute expiry.

## Configuration

Current config file:

```text
Server/src/config/config.js
```

Current values:

```js
export default {
  port: "3000",
  mongo: {
    uri: ""
  },
  ACESS_TOKEN_SCERET: "",
  REFRESH_TOKEN_SECRET: ""
}
```

Important note: `dotenv.config()` is loaded, but the current config values are hardcoded as empty strings instead of reading from `process.env`.

## Current Backend Limitations

- MongoDB URI is empty.
- JWT secrets are empty.
- No token verification middleware is currently wired.
- No refresh-token flow is currently implemented.
- No centralized error response middleware is currently implemented.
- Backend booking, hotel, and flight APIs are not currently present.

## Recommended Backend Improvements

- Read `PORT`, `MONGO_URI`, `ACCESS_TOKEN_SECRET`, and `REFRESH_TOKEN_SECRET` from environment variables.
- Add `.env.example`.
- Add request validation.
- Add protected route middleware.
- Add centralized error handler.
- Add user duplicate-email handling with clear response messages.
- Add tests for user registration and login use cases.


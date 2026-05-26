# Flight Booking Web

Flight Booking Web is a full-stack travel booking web application with a React frontend and a Node.js/Express backend. The current project includes flight and hotel search pages, listing/detail screens, user registration, login, Google OAuth login, Redux-based user state, and MongoDB-backed user storage.

> Current hosting status: this project is not hosted yet. It is intended to run locally until deployment is configured.

## Repository

- Git repository: `git@github.com:Spiderotech/Flight_booking_web.git`
- Main branches/remotes found locally: `origin`

## Tech Stack

### Frontend

- React 18
- TypeScript
- Vite
- Tailwind CSS
- React Router
- Redux Toolkit
- Redux Persist
- Axios
- React Hook Form
- Yup validation
- Google OAuth

### Backend

- Node.js
- Express
- MongoDB
- Mongoose
- JSON Web Token authentication
- bcrypt password hashing
- CORS
- Morgan request logging

## Project Structure

```text
Flight_booking_web/
├── Client/                  # React + Vite frontend
├── Server/                  # Express + MongoDB backend
├── docs/                    # Project documentation
└── README.md                # Main project README
```

Detailed documentation is available in:

- [Project Documentation](docs/PROJECT_DOCUMENTATION.md)
- [Frontend Documentation](docs/FRONTEND_DOCUMENTATION.md)
- [Backend Documentation](docs/BACKEND_DOCUMENTATION.md)
- [API Documentation](docs/API_DOCUMENTATION.md)
- [Hosting Documentation](docs/HOSTING_DOCUMENTATION.md)

## Main Features

- Home page with flight search, hero content, feature sections, about section, FAQ, and footer.
- Flight booking page with flight search, feature content, regional flight deals, FAQ, and footer.
- Hotel booking page with hotel search, hotel deals, FAQ, and footer.
- Flight search result page.
- Hotel search result page.
- Hotel detail page.
- User profile page.
- Login and registration modals.
- Email/password registration and login.
- Google login and Google account registration.
- JWT access token generation on the backend.
- Persisted frontend user state through Redux Persist.

## Local Development

Install dependencies separately for the frontend and backend.

```bash
cd Client
npm install
npm run dev
```

The frontend runs with Vite, normally at:

```text
http://localhost:5173
```

Start the backend in another terminal:

```bash
cd Server
npm install
npm start
```

The backend is configured to run on:

```text
http://localhost:3000
```

The frontend API client currently points to:

```text
http://localhost:3000/api/v1/user
```

## Environment And Configuration Notes

The backend configuration is currently stored in `Server/src/config/config.js`. At the moment, the MongoDB URI and JWT secrets are empty in the source file:

```js
mongo: {
  uri: ""
},
ACESS_TOKEN_SCERET: "",
REFRESH_TOKEN_SECRET: ""
```

Before running the backend successfully, configure:

- MongoDB connection URI
- JWT access token secret
- JWT refresh token secret, if refresh-token functionality is added later

## Available Commands

### Frontend

```bash
npm run dev
npm run build
npm run lint
npm run preview
```

### Backend

```bash
npm start
```

The backend `start` command uses `nodemon app.js`.

## Current Hosting Status

The project is currently not hosted. No live production URL is configured in the repository.

Recommended future hosting split:

- Frontend: Vercel, Netlify, Render Static Site, or similar.
- Backend: Render Web Service, Railway, Fly.io, DigitalOcean, AWS, or similar.
- Database: MongoDB Atlas or another managed MongoDB provider.

See [Hosting Documentation](docs/HOSTING_DOCUMENTATION.md) for a deployment checklist.


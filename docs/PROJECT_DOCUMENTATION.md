# Project Documentation

## Project Name

Flight Booking Web

## Project Summary

Flight Booking Web is a full-stack travel booking application. The frontend provides travel-focused screens for flights, hotels, search listings, hotel detail pages, profile access, authentication modals, FAQ sections, deal sections, and reusable layout components. The backend currently provides user authentication APIs for normal email/password users and Google users.

The project is divided into two main applications:

- `Client`: React, TypeScript, Vite, Tailwind CSS frontend.
- `Server`: Node.js, Express, MongoDB, Mongoose backend.

## Git Repository

- Repository URL: `git@github.com:Spiderotech/Flight_booking_web.git`
- Remote name: `origin`
- Current hosting status: not hosted yet.

## Application Modules

### Frontend Module

The frontend is responsible for:

- Rendering all user-facing pages.
- Handling frontend routes through React Router.
- Displaying flight and hotel search interfaces.
- Showing flight and hotel listing components.
- Showing hotel detail information.
- Opening login/register modals.
- Validating login and register forms.
- Calling backend authentication APIs through Axios.
- Storing authenticated user data in Redux.
- Persisting user state with Redux Persist.

### Backend Module

The backend is responsible for:

- Running an Express HTTP server.
- Connecting to MongoDB through Mongoose.
- Defining user data models.
- Creating normal users with hashed passwords.
- Creating Google-authenticated users.
- Logging in email/password users.
- Logging in Google users by email.
- Generating JWT access tokens.

## Core User Flows

### Visitor Browsing Flow

1. User opens the home page.
2. User can navigate to flights or hotels.
3. User can use search components.
4. User can view flight or hotel listing pages.
5. User can open hotel detail pages.

### Email Registration Flow

1. User opens the register modal.
2. User enters name, email, and password.
3. Frontend validates inputs with Yup and React Hook Form.
4. Frontend sends `POST /api/v1/user/createuser`.
5. Backend hashes the password with bcrypt.
6. Backend stores the user in MongoDB.
7. Backend returns user data and an access token.
8. Frontend stores token in `localStorage` and Redux state.

### Email Login Flow

1. User opens the login modal.
2. User enters email and password.
3. Frontend validates inputs.
4. Frontend sends `POST /api/v1/user/login`.
5. Backend checks if the email exists.
6. Backend compares the password using bcrypt.
7. Backend returns user data and a JWT access token.
8. Frontend stores the token and user data.

### Google Registration Flow

1. User signs in with Google from the register screen.
2. Frontend decodes the Google credential.
3. Frontend sends `POST /api/v1/user/googlecreateuser`.
4. Backend creates a user marked as a Google account.
5. Backend returns user data and a JWT access token.

### Google Login Flow

1. User signs in with Google from the login screen.
2. Frontend decodes the Google credential.
3. Frontend sends `POST /api/v1/user/googlelogin`.
4. Backend finds the user by email.
5. Backend returns user data and a JWT access token if the user exists.

## Pages

### `/`

Home page. It includes:

- Header
- Main flight search component
- Hero cards
- Feature section
- About section
- FAQ section
- Footer

### `/flights`

Flight booking page. It includes:

- Header
- Flight search form
- Flight feature section
- Flight deals by region
- FAQ section
- Footer

### `/hotels`

Hotel booking page. It includes:

- Header
- Hotel search form
- Feature section
- Hotel deals by region
- FAQ section
- Footer

### `/flightsearch`

Flight search result page.

### `/hotelsearch`

Hotel search result page.

### `/hoteldetails`

Single hotel detail page.

### `/account`

User profile page.

## Current Limitations

- The project is not hosted yet.
- Backend configuration has empty MongoDB URI and JWT secrets.
- The frontend API base URL is hardcoded to localhost.
- No production environment files are included.
- No automated test scripts are currently configured.
- Booking/payment confirmation functionality is not currently visible in the backend API.
- Hotel and flight search data appears primarily frontend-driven/static unless additional APIs are added later.

## Recommended Next Improvements

- Move backend secrets and MongoDB URI into environment variables.
- Add `.env.example` files for both `Client` and `Server`.
- Replace hardcoded frontend API base URL with a Vite environment variable.
- Add backend validation middleware.
- Add protected routes and token verification middleware.
- Add automated tests for authentication flows.
- Add deployment configuration after hosting platform selection.


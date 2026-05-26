# Frontend Documentation

## Overview

The frontend is a React 18 application built with Vite and TypeScript. It uses Tailwind CSS for styling, React Router for page routing, Redux Toolkit for global state, Redux Persist for persisted user state, Axios for API calls, React Hook Form and Yup for form validation, and Google OAuth for Google sign-in.

## Location

```text
Client/
```

## Frontend Scripts

Run these commands from the `Client` folder:

```bash
npm run dev
npm run build
npm run lint
npm run preview
```

## Routing

Routes are defined in `Client/src/App.tsx`.

| Route | Page Component | Purpose |
| --- | --- | --- |
| `/` | `Homepage` | Main home page |
| `/flights` | `Flightbookingpage` | Flight booking/search page |
| `/hotels` | `Hotelbookingpage` | Hotel booking/search page |
| `/flightsearch` | `FlightSearchlistpage` | Flight search result page |
| `/hotelsearch` | `Hotelsearchlistpage` | Hotel search result page |
| `/hoteldetails` | `Singlehoteldetailpage` | Single hotel detail page |
| `/account` | `Profilepage` | User profile/account page |

## API Client

Axios configuration is located at:

```text
Client/src/Utils/axios.ts
```

Current base URL:

```text
http://localhost:3000/api/v1/user
```

This means frontend calls such as `axios.post('/login')` are sent to:

```text
http://localhost:3000/api/v1/user/login
```

## State Management

Redux files are located in:

```text
Client/src/redux/
```

The store is configured in `store.ts` using:

- `configureStore`
- `combineReducers`
- `persistReducer`
- browser local storage through `redux-persist/lib/storage`

The main active reducer is:

```text
Client/src/redux/reducer/userSlice.ts
```

The user slice stores:

- User name
- User email
- Access token

It supports:

- `login`: stores user data in Redux state.
- `logout`: removes `access_token_user` from local storage and resets user state.

## Authentication UI

Authentication components are located in:

```text
Client/src/Components/Modals/
```

### Login

`Logincomponent.tsx` supports:

- Email/password login.
- Google login.
- Form validation using Yup.
- Password show/hide toggle.
- Token storage in `localStorage`.
- Redux login dispatch.
- Redirect to `/` after successful login.

### Register

`Registercomponent.tsx` supports:

- Name/email/password registration.
- Google account registration.
- Form validation using Yup.
- Password show/hide toggle.
- Token storage in `localStorage`.
- Redux login dispatch.
- Redirect to `/` after successful registration.

## Styling

The frontend uses:

- Tailwind CSS utility classes inside components.
- `Client/src/index.css` for global CSS.
- `Client/src/App.css` for app-level CSS.

## Assets

Image assets are stored in:

```text
Client/src/assets/
```

Current assets:

- `flight.jpg`
- `hero.jpg`
- `hotel.jpg`
- `profile.png`
- `react.svg`

## Current Frontend Notes

- The API base URL is hardcoded to `localhost`.
- Google OAuth client ID is currently hardcoded inside login/register components.
- `Savedlistpage.tsx` exists but is not currently added to the router.
- Production deployment will require environment-based API URL configuration.

## Recommended Frontend Improvements

- Move API URL into `VITE_API_BASE_URL`.
- Move Google OAuth client ID into `VITE_GOOGLE_CLIENT_ID`.
- Add loading and error UI for failed authentication requests.
- Add route protection for `/account`.
- Add tests for form validation and authentication flows.


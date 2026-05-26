# File Structure Documentation

## Root Folder

```text
Flight_booking_web/
├── .git/                    # Git repository metadata
├── Client/                  # Frontend application
├── Server/                  # Backend application
├── docs/                    # Documentation files
└── README.md                # Main project README
```

## Client Folder

```text
Client/
├── index.html
├── package.json
├── package-lock.json
├── vite.config.ts
├── tailwind.config.js
├── postcss.config.js
├── eslint.config.js
├── tsconfig.json
├── tsconfig.app.json
├── tsconfig.node.json
├── public/
└── src/
```

### Important Client Config Files

- `package.json`: frontend dependencies and scripts.
- `vite.config.ts`: Vite build configuration.
- `tailwind.config.js`: Tailwind CSS configuration.
- `postcss.config.js`: PostCSS configuration.
- `eslint.config.js`: ESLint configuration.
- `tsconfig*.json`: TypeScript configuration files.
- `index.html`: Vite HTML entry point.

## Client Source Folder

```text
Client/src/
├── App.tsx
├── main.tsx
├── App.css
├── index.css
├── heroicons.d.ts
├── vite-env.d.ts
├── assets/
├── Components/
├── Pages/
├── Utils/
└── redux/
```

### Client Entry Files

- `main.tsx`: React application bootstrap file.
- `App.tsx`: Main route configuration file.
- `index.css`: Global CSS and Tailwind entry styles.
- `App.css`: Application-level CSS.

### Assets

```text
Client/src/assets/
├── flight.jpg
├── hero.jpg
├── hotel.jpg
├── profile.png
└── react.svg
```

These files are used by frontend UI components and pages.

## Client Components

```text
Client/src/Components/
├── Aboutus.tsx
├── Faq.tsx
├── Feature.tsx
├── Flightdealfromregion.tsx
├── Flightpagefaq.tsx
├── Flightpagefeature.tsx
├── Flightsearchcard.tsx
├── Footer.tsx
├── Header.tsx
├── Herocard.tsx
├── Homepagefaq.tsx
├── Hotelcard.tsx
├── Hoteldealfromregion.tsx
├── Hoteldetails.tsx
├── Hotelsearchcomponent.tsx
├── Hotelsearchonlstingpage.tsx
├── Maparea.tsx
├── SearchInflightlistpage.tsx
├── SearchInflightpage.tsx
├── Searchcomponent.tsx
└── Modals/
```

### Component Responsibilities

- `Header.tsx`: Top navigation and account/login access.
- `Footer.tsx`: Footer content.
- `Searchcomponent.tsx`: Main homepage flight search UI.
- `SearchInflightpage.tsx`: Flight page search UI.
- `SearchInflightlistpage.tsx`: Search UI for flight listing page.
- `Hotelsearchcomponent.tsx`: Hotel search UI.
- `Hotelsearchonlstingpage.tsx`: Search UI for hotel listing page.
- `Flightsearchcard.tsx`: Flight result card component.
- `Hotelcard.tsx`: Hotel card component.
- `Hoteldetails.tsx`: Hotel detail display component.
- `Maparea.tsx`: Map-related UI component.
- `Feature.tsx`, `Flightpagefeature.tsx`: Feature sections.
- `Flightdealfromregion.tsx`, `Hoteldealfromregion.tsx`: Regional deal sections.
- `Homepagefaq.tsx`, `Flightpagefaq.tsx`, `Faq.tsx`: FAQ components.
- `Aboutus.tsx`: About section.
- `Herocard.tsx`: Homepage hero card section.

## Client Modal Components

```text
Client/src/Components/Modals/
├── LanguageRegionModal.tsx
├── LoginModal.tsx
├── Logincomponent.tsx
└── Registercomponent.tsx
```

- `LoginModal.tsx`: Modal wrapper for authentication screens.
- `Logincomponent.tsx`: Email/password login and Google login.
- `Registercomponent.tsx`: Email/password registration and Google account registration.
- `LanguageRegionModal.tsx`: Language/region selector modal.

## Client Pages

```text
Client/src/Pages/
├── FlightSearchlistpage.tsx
├── Flightbookingpage.tsx
├── Homepage.tsx
├── Hotelbookingpage.tsx
├── Hotelsearchlistpage.tsx
├── Profilepage.tsx
├── Savedlistpage.tsx
└── Singlehoteldetailpage.tsx
```

- `Homepage.tsx`: Main landing/home screen.
- `Flightbookingpage.tsx`: Flight booking screen.
- `Hotelbookingpage.tsx`: Hotel booking screen.
- `FlightSearchlistpage.tsx`: Flight results screen.
- `Hotelsearchlistpage.tsx`: Hotel results screen.
- `Singlehoteldetailpage.tsx`: Hotel detail screen.
- `Profilepage.tsx`: Account/profile screen.
- `Savedlistpage.tsx`: Saved list page file exists, but it is not currently registered in `App.tsx`.

## Client Utils

```text
Client/src/Utils/
└── axios.ts
```

- `axios.ts`: Axios instance with base URL `http://localhost:3000/api/v1/user`.

## Client Redux

```text
Client/src/redux/
├── store.ts
└── reducer/
    ├── AdminSlice.ts
    └── userSlice.ts
```

- `store.ts`: Configures Redux store and Redux Persist.
- `userSlice.ts`: Stores logged-in user data and logout logic.
- `AdminSlice.ts`: Admin reducer file exists, but current visible routing/API documentation focuses on user flows.

## Server Folder

```text
Server/
├── app.js
├── package.json
├── package-lock.json
└── src/
```

### Server Entry File

- `app.js`: Creates Express app and HTTP server, applies Express config, connects database, registers routes, and starts the server.

## Server Source Folder

```text
Server/src/
├── adapters/
├── application/
├── config/
├── entities/
└── framework/
```

The backend follows a layered/clean architecture style:

- `entities`: data entity factories.
- `application`: use cases, repository interfaces, service interfaces.
- `adapters`: controllers that connect HTTP requests to use cases.
- `framework`: Express, database, services, routes, and infrastructure code.
- `config`: server configuration.

## Server Adapters

```text
Server/src/adapters/controllers/user/
└── userController.js
```

- `userController.js`: Handles user HTTP requests and calls user use cases.

## Server Application Layer

```text
Server/src/application/
├── repositories/user/userRepositoryInt.js
├── services/user/userServiceInt.js
└── useCase/user/
    ├── Createuser.js
    ├── Createusergoogle.js
    ├── Googlelogin.js
    └── Login.js
```

- `Createuser.js`: Creates normal email/password users.
- `Createusergoogle.js`: Creates Google users.
- `Googlelogin.js`: Logs in Google users by email.
- `Login.js`: Logs in normal users by email/password.
- `userRepositoryInt.js`: Repository interface wrapper.
- `userServiceInt.js`: Auth service interface wrapper.

## Server Entities

```text
Server/src/entities/
├── userdata.js
└── usergoogledata.js
```

- `userdata.js`: Entity factory for normal user details.
- `usergoogledata.js`: Entity factory for Google user details.

## Server Framework Layer

```text
Server/src/framework/
├── database/
├── services/
└── webserver/
```

### Database

```text
Server/src/framework/database/
├── connection.js
└── mongodb/
    ├── models/userModel.js
    └── repositories/user/userRepositoryImp.js
```

- `connection.js`: Connects Mongoose to MongoDB.
- `userModel.js`: Defines the Mongoose user schema.
- `userRepositoryImp.js`: Implements user database methods.

### Services

```text
Server/src/framework/services/admin/
└── userServiceImp.js
```

- `userServiceImp.js`: Implements password hashing, password comparison, and JWT generation.

### Webserver

```text
Server/src/framework/webserver/
├── express.js
├── routes/
│   ├── index.js
│   └── user/user.js
└── server.js
```

- `express.js`: Adds Morgan, JSON parsing, URL-encoded parsing, and CORS.
- `routes/index.js`: Registers base API route groups.
- `routes/user/user.js`: Registers user authentication routes.
- `server.js`: Starts the HTTP server.


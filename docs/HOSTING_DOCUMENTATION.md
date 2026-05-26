# Hosting Documentation

## Current Hosting Status

The project is currently not hosted.

There is no live production URL configured in the repository at this time.

## Repository

- Git repository: `git@github.com:Spiderotech/Flight_booking_web.git`
- Current remote name: `origin`

## Recommended Hosting Architecture

Because the project has separate frontend and backend folders, deploy them as separate services:

- Frontend: static web app deployment.
- Backend: Node.js web service deployment.
- Database: managed MongoDB deployment.

## Recommended Hosting Providers

### Frontend Options

- Vercel
- Netlify
- Render Static Site
- Cloudflare Pages

### Backend Options

- Render Web Service
- Railway
- Fly.io
- DigitalOcean App Platform
- AWS Elastic Beanstalk or ECS

### Database Options

- MongoDB Atlas
- Self-hosted MongoDB on a VPS, if server maintenance is acceptable

## Production Environment Variables

The project should be updated to use environment variables before hosting.

### Backend Variables

Recommended variables:

```env
PORT=3000
MONGO_URI=mongodb+srv://username:password@cluster.example.mongodb.net/flight_booking
ACCESS_TOKEN_SECRET=replace-with-strong-secret
REFRESH_TOKEN_SECRET=replace-with-strong-secret
CLIENT_ORIGIN=https://your-frontend-domain.com
```

Current backend code uses `Server/src/config/config.js`, and the sensitive values are currently empty. Before hosting, update the config to read from `process.env`.

### Frontend Variables

Recommended variables:

```env
VITE_API_BASE_URL=https://your-backend-domain.com/api/v1/user
VITE_GOOGLE_CLIENT_ID=your-google-client-id.apps.googleusercontent.com
```

Current frontend code hardcodes the backend URL in `Client/src/Utils/axios.ts` and hardcodes Google client ID in the login/register components. Before hosting, move these values to Vite environment variables.

## Frontend Deployment Checklist

1. Push the latest code to GitHub.
2. Select a frontend hosting provider.
3. Set project root to `Client`.
4. Set install command:

```bash
npm install
```

5. Set build command:

```bash
npm run build
```

6. Set publish/output directory:

```text
dist
```

7. Add frontend environment variables.
8. Configure SPA routing fallback to `index.html` if the hosting provider requires it.
9. Deploy.

## Backend Deployment Checklist

1. Select a backend hosting provider.
2. Set project root to `Server`.
3. Set install command:

```bash
npm install
```

4. Recommended production start command after adding a production script:

```bash
node app.js
```

5. Add production environment variables.
6. Configure MongoDB Atlas network access for the backend host.
7. Restrict CORS to the frontend production domain.
8. Deploy.
9. Test `/api/v1/user` endpoints from the frontend domain.

## Database Hosting Checklist

1. Create MongoDB Atlas cluster.
2. Create database user.
3. Set strong password.
4. Configure network access.
5. Copy connection URI.
6. Add URI to backend environment variables.
7. Test backend database connection after deployment.

## Google OAuth Hosting Checklist

1. Open Google Cloud Console.
2. Select the OAuth client used by the project.
3. Add production frontend domain to authorized JavaScript origins.
4. Add local development origin if needed:

```text
http://localhost:5173
```

5. Move Google client ID into `VITE_GOOGLE_CLIENT_ID`.
6. Redeploy frontend.

## Production Security Checklist

- Do not commit real secrets to Git.
- Use strong JWT secrets.
- Restrict backend CORS to the deployed frontend URL.
- Use HTTPS for frontend and backend.
- Store database credentials only in hosting provider environment variables.
- Add server-side request validation.
- Add token verification middleware before creating protected endpoints.
- Avoid logging sensitive authentication data.

## Current Deployment Blockers

- Backend MongoDB URI is empty.
- Backend JWT secrets are empty.
- Frontend backend URL is hardcoded to localhost.
- Google OAuth client ID is hardcoded.
- Backend start script uses `nodemon`, which is better for development than production.
- CORS is open to all origins.

## Suggested Hosting Plan

For a simple first deployment:

1. Host MongoDB on MongoDB Atlas.
2. Host backend on Render as a Node.js web service.
3. Host frontend on Vercel or Netlify.
4. Add environment variables to both services.
5. Update frontend API URL to point to backend production URL.
6. Restrict CORS to frontend production URL.
7. Test registration, login, Google login, and page routing.


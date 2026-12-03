# Youth Parliament - Jaman South Constituency

A Vue.js 3 and Express.js institutional website. It includes public pages, functional enquiry forms, JWT administration, MongoDB models, Cloudinary-ready media fields, and Brevo email integration.

## Local development

1. Install Node.js 22 or newer.
2. Copy `server/.env.example` to `server/.env` and `client/.env.example` to `client/.env`.
3. Start MongoDB locally or configure a MongoDB Atlas connection.
4. Install dependencies:
   - `cd client && npm install`
   - `cd ../server && npm install`
5. Run `npm run dev` in each directory.
6. Open `http://localhost:5173`.

## First administrator

No public registration is provided. Start the API, then send a POST request to `/api/auth/bootstrap` with `x-bootstrap-secret` set to `BOOTSTRAP_SECRET` and a JSON body containing `name`, `email`, and a password of at least 12 characters.

## External services

- **MongoDB Atlas:** Create an M0 cluster and a dedicated database user for this app. Add the Render service's outbound IP ranges to Atlas Network Access (use `0.0.0.0/0` only if the Render plan requires it, and protect access with a unique, strong database password). Use a URI of the form `mongodb+srv://<user>:<encoded-password>@<cluster-host>/youth_parliament?retryWrites=true&w=majority` as `MONGODB_URI` in Render. URL-encode special characters in the password. Do not put this URI in the frontend or commit it.
- **Brevo:** Verify a sender domain, create a transactional API key, and provide its key and sender details in the server environment.
- **Cloudinary:** Create a cloud and provide the cloud name, API key, and API secret.
- **Render:** Create a Blueprint from `render.yaml` or a Web Service from this repository with root directory `server`, build command `npm install`, start command `npm start`, and health check `/api/health`. Set `MONGODB_URI`, `BOOTSTRAP_SECRET`, and `CLIENT_URL` when prompted. The blueprint generates `JWT_SECRET`. Production startup will fail until MongoDB and JWT configuration are present.
- **Vercel:** Import this repository with root directory `client`, build command `npm run build`, and output directory `dist`. Set `VITE_API_URL` to the Render API origin plus `/api` (for example `https://<service>.onrender.com/api`). Then set the exact Vercel site origin as Render's `CLIENT_URL` and redeploy the API. The included `client/vercel.json` provides SPA routing.

## Security notes

Never commit real `.env` files. Placeholder institutional names and information must be replaced with approved content before public launch.

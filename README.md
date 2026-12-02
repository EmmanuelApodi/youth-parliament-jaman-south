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

- **MongoDB Atlas:** Create a database user and allow the Render/Vercel deployment network access.
- **Brevo:** Verify a sender domain, create a transactional API key, and provide its key and sender details in the server environment.
- **Cloudinary:** Create a cloud and provide the cloud name, API key, and API secret.
- **Vercel:** Set `VITE_API_URL` to the deployed Render API and use the included SPA rewrite.
- **Render:** Set Node environment variables from `server/.env.example`, use `npm install` as build command and `npm start` as start command.

## Security notes

Never commit real `.env` files. Placeholder institutional names and information must be replaced with approved content before public launch.

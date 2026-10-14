# Energy Pathways Admin
React 18 + Tailwind CSS (Create React App). Login and file upload against the API at http://82.112.234.108:3005.
## Run locally
npm install
npm start
Opens http://localhost:3000. Requests to /api go through src/setupProxy.js, which forwards them to the API without the browser's Origin header.
## Deploy on Vercel
Import the GitHub repo in Vercel with the Create React App preset. Requests to /api go through api/[...path].js, a Vercel function that does the same forwarding.
To point at a different API server, set the BACKEND_URL environment variable (locally and in Vercel project settings).
## Where things are
src/utils/api.js       Login and calculate API calls (UPLOAD_FIELD_NAME is the upload form field name)
src/utils/auth.js      Token storage and expiry
src/pages/auth         Login page
src/pages/dashboard    Upload page

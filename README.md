# UrbanStay

Airbnb-style listings app: browse, create, edit and review stays. Built with Express 5, MongoDB (Mongoose), EJS, Passport auth and Cloudinary image uploads.

## Project structure

```
app.js              App setup + server start
config/cloudinary.js  Cloudinary + multer storage
controllers/        Request handlers (listing, review, user)
routes/             Express routers
models/             Mongoose models
middleware.js       Auth, ownership, validation
schema.js           Joi validation schemas
utils/              wrapAsync, expressError
views/              EJS templates
public/             CSS, JS, images, font-awesome
data/               Sample listing data
scripts/seed.js     Seeds DB with sample listings
```

## Run locally

```bash
npm install
cp .env.example .env     # fill in values
npm run seed             # optional sample data (demo user: demo / demo-password-change-me)
npm run dev              # http://localhost:8080
```

## Deploy (Render + MongoDB Atlas + Cloudinary)

1. **MongoDB Atlas**: create a free cluster, a database user, and under *Network Access* allow `0.0.0.0/0` (Render has no fixed IP). Copy the connection string into `ATLASDB_URL`.
2. **Cloudinary**: copy cloud name, API key and API secret from the dashboard.
3. Push this folder to a GitHub repo (the `.gitignore` keeps `.env` out).
4. On [render.com](https://render.com): **New > Blueprint**, pick the repo (it reads `render.yaml`), then fill in `ATLASDB_URL`, `CLOUD_NAME`, `CLOUD_API_KEY`, `CLOUD_API_SECRET`. `SECRET` is generated for you.
5. After the first deploy, open the service **Shell** (or run locally with the Atlas URL) and execute `npm run seed` for sample data.
6. Your link will be `https://urbanstay.onrender.com` (or similar). Free instances sleep after inactivity, so the first load can take ~30s.

Works the same on Railway / Heroku: build `npm ci`, start `npm start`, same env vars.

Deployed link : https://urbanstay-d6rx.onrender.com

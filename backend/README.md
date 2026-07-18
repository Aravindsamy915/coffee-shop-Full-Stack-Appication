# Aravind Coffee Cafe — Backend API

Node.js + Express + MongoDB backend for the coffee shop React app.

## Features
- **Auth**: register / login with JWT, passwords hashed with bcrypt
- **Menu**: read-only for everyone, create/update/delete for logged-in users
- **Orders**: place an order (prices are looked up server-side, not trusted from the client) and view your own order history
- **Contact**: contact form submissions saved to the database

## 1. Setup

```bash
cd backend
npm install
cp .env.example .env
```

Edit `.env`:
- `MONGO_URI` — get a free connection string from [MongoDB Atlas](https://www.mongodb.com/atlas), or point at a local `mongodb://localhost:27017/coffee_shop`
- `JWT_SECRET` — any long random string (e.g. run `node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"`)
- `CLIENT_ORIGIN` — the URL your React app runs on (`http://localhost:3000` for local dev)

## 2. Seed the menu

Loads the same 6 coffees that used to be hardcoded in the frontend into the database:

```bash
npm run seed
```

## 3. Run it

```bash
npm run dev     # with nodemon, auto-restarts on changes
# or
npm start
```

Server runs at `http://localhost:5000`. Check `http://localhost:5000/api/health`.

## API Reference

| Method | Endpoint          | Auth required | Description |
|--------|-------------------|:---:|--------------|
| POST   | /api/auth/register| No | `{ username, email, password }` → `{ token, user }` |
| POST   | /api/auth/login   | No | `{ email, password }` → `{ token, user }` |
| GET    | /api/auth/me      | Yes | current user's profile |
| GET    | /api/menu         | No | list all coffees |
| GET    | /api/menu/:id     | No | one coffee |
| POST   | /api/menu         | Yes | add a coffee |
| PUT    | /api/menu/:id     | Yes | edit a coffee |
| DELETE | /api/menu/:id     | Yes | delete a coffee |
| POST   | /api/orders       | Yes | `{ items: [{ coffeeId, quantity }] }` → creates order |
| GET    | /api/orders       | Yes | your order history |
| GET    | /api/orders/:id   | Yes | one of your orders |
| POST   | /api/contact      | No | `{ name, email, message }` |

Send the JWT from login/register as `Authorization: Bearer <token>` on protected routes.

## Deploying

1. **Database**: create a free MongoDB Atlas cluster, allow network access from anywhere (or your host's IP), copy the connection string into `MONGO_URI`.
2. **Backend hosting**: Render, Railway, or Fly.io all have simple free/cheap tiers for Node apps. Set the same environment variables there (`MONGO_URI`, `JWT_SECRET`, `CLIENT_ORIGIN`, `PORT`).
3. **Frontend hosting**: Netlify or Vercel work well for the React app. Set `REACT_APP_API_URL` to your deployed backend's URL (see frontend README/`.env.example`).
4. Update `CLIENT_ORIGIN` on the backend to match your deployed frontend's URL so CORS allows it.

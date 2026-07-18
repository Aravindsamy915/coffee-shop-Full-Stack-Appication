# Aravind Coffee Cafe

Full-stack coffee shop app: React frontend + Node/Express/MongoDB backend.

```
coffee_shop/
├── coffee_shop_react_router/   ← React frontend (your original app, now wired to the API)
└── backend/                    ← New Express + MongoDB API
```

## Running locally

**1. Backend**
```bash
cd backend
npm install
cp .env.example .env   # fill in MONGO_URI and JWT_SECRET
npm run seed            # loads the coffee menu into MongoDB
npm run dev
```
Runs on `http://localhost:5000`.

**2. Frontend**
```bash
cd coffee_shop_react_router
npm install
cp .env.example .env   # REACT_APP_API_URL=http://localhost:5000/api
npm start
```
Runs on `http://localhost:3000`.

## What changed from the pure-frontend version

- **Home.js** — the login form now really authenticates against the backend (register + login), instead of accepting any username/password.
- **Menu.js / CoffeeDetail.js** — coffee data now comes from `GET /api/menu` instead of the hardcoded `src/data/coffees.js` file.
- **Order.js** — "Confirm Order" now sends a real `POST /api/orders` request and shows the saved order total, instead of just an `alert()`.
- **Contact.js** — the contact info page now has an actual form that saves messages via `POST /api/contact`.
- **Navbar.js** — shows who's logged in and a logout button.
- New **src/api.js** — small fetch wrapper for calling the backend.
- New **src/context/AuthContext.js** — holds the JWT token and user across the app, persisted in `localStorage`.

See `backend/README.md` for full API docs and deployment notes.

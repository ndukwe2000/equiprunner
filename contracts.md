# EquipRunner API Contracts

## Tech
- FastAPI + Motor (async MongoDB) + JWT auth (python-jose) + passlib[bcrypt]
- All routes under `/api/...`
- JSON fields use **camelCase** to match the existing frontend mocks (no field renaming needed in UI).
- Auth: `Authorization: Bearer <token>` header on protected endpoints.

## Data models (MongoDB collections)
- `users` — `{ id, email, passwordHash, name, createdAt }`
- `categories` — `{ id, name, img }`
- `stores` — `{ id, name, color, deliveryTime, deliveryFee, minOrder, rating, reviews, tags[], badge }`
- `products` — `{ id, storeId, categoryId, name, price, unit, img, oldPrice?, badge? }`
- `carts` — `{ userId, items: [{ productId, qty }], updatedAt }`
- `orders` — `{ id, userId, items[], subtotal, deliveryFee, serviceFee, tax, tip, total, deliveryOption, address, status, createdAt }`

## Endpoints

### Auth (public)
- `POST /api/auth/register` `{ email, password, name }` → `{ token, user }`
- `POST /api/auth/login` `{ email, password }` → `{ token, user }`
- `GET /api/auth/me` (auth) → `{ user }`

### Catalog (public)
- `GET /api/categories` → `[Category]`
- `GET /api/stores` → `[Store]`
- `GET /api/stores/{id}` → `Store`
- `GET /api/products` query: `storeId`, `categoryId`, `q`, `deals`, `limit` → `[Product]`
- `GET /api/products/{id}` → `Product`

### Cart (auth)
- `GET /api/cart` → `{ items: [{ ...product, qty }], summary }`
- `POST /api/cart/items` `{ productId, qty }` (upsert / increment)
- `PATCH /api/cart/items/{productId}` `{ qty }` (set qty; qty<=0 removes)
- `DELETE /api/cart/items/{productId}`
- `DELETE /api/cart` (clear)

### Orders (auth)
- `POST /api/orders` `{ tip, deliveryOption, address }` → places order from current cart, clears cart
- `GET /api/orders` → `[Order]`
- `GET /api/orders/{id}` → `Order`

## Frontend integration plan
1. Add `src/api.js` (axios instance with auth header injection) and `src/context/AuthContext.jsx`.
2. Add `Login` + `Register` pages (`/login`, `/register`). Header shows user avatar/menu when logged in.
3. Replace `src/mock.js` imports:
   - `Home`, `Stores`, `Store` pages → fetch from `/api/categories`, `/api/stores`, `/api/products`.
   - Keep `mock.js` initially as fallback during transition; remove after wiring.
4. Cart context: when logged in, sync with backend (`GET /api/cart` on mount, every mutation calls backend). When logged out, keep localStorage-only behavior.
5. Checkout posts to `/api/orders` (auth required — redirect to `/login` if not authed). On success show confirmation with real order id from backend.

## Seeding
On backend startup, if `stores` collection is empty, seed with the same 10 stores, 10 categories, 42 Home Depot products (with per-store price variance) — mirrors current `src/mock.js`.

## Calculation rules (server-side, authoritative)
- subtotal = sum(item.price * qty)
- deliveryFee = 0 if subtotal >= 45 else 3.99
- serviceFee = round(subtotal * 0.05, 2)
- tax = round(subtotal * 0.0875, 2)
- total = subtotal + deliveryFee + serviceFee + tax (+ tip if order)

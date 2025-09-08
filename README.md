# Kick Stream Backend

This is the backend for **Kick Stream **, a TikTok-style PWA for football content. It is built using Node.js, Express.js, and MongoDB, and is responsible for user management, content handling, authentication, and admin features, and media processing coordination.

---

## 🔧 Tech Stack

- Node.js + Express.js
- MongoDB with Mongoose
- Cookie-based JWT authentication
- AWS S3 + CloudFront (media handling)
- Structured routing (user + admin)
- Centralized validation, error handling, and encryption

---

## 🚀 Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/garywillcodeit/kick-stream-backend
cd kick-stream-backend
```

### 2. Install dependencies

```bash
npm install
```

### 3. Start the server (development mode)

```bash
npm run dev
```

---

## 🔐 Environment Variables (.env)

```env
PORT=5000
NODE_ENV=development
DB_ACCESS=<MongoDB URI>

FRONTEND_URL=http://192.168.1.31:5173

# CORS Origins
ORIGIN_1=http://192.168.1.31:5173
ORIGIN_2=http://192.168.1.31:5174
ORIGIN_3=http://192.168.1.31:4173
ORIGIN_4=
ORIGIN_5=
ORIGIN_6=

COOKIE_DOMAIN=192.168.1.31

# Encryption
CRYPTO_ALGO=
CRYPTO_KEY=
INIT_VECTOR=

# AWS + CloudFront
AWS_S3_BUCKET= (main content bucket)
AWS_S3_TMP_BUCKET= (temp bucket before media processing)
AWS_S3_REGION=
AWS_S3_ACCESS_ID=
AWS_S3_SECRET_KEY=
AWS_S3_TMP_ACCESS_ID=
AWS_S3_TMP_SECRET_KEY=
CDN_URL=
TMP_CDN_URL=
CLOUDFRONT_KEY_PAIR_ID=
CLOUDFRONT_PRIVATE_KEY=

# Upload and processing states
MEDIA_UPLOAD_STATE_ID=
MEDIA_PROCESS_STATE_ID=

# Misc
JWT_SECRET_KEY=
KICK_STREAM_CONTACT_EMAIL=
KICK_STREAM_CONTACT_PASSWORD=
KICK_STREAM_USER_ID=
MAINTENANCE_MODE=off
IPINFO_TOKEN=
EXCLUDE_VISIT_IPS='["..."]'
```

---

## 📂 Folder Structure (simplified)

```
kick-stream-backend/
├── config/            # .env validation & loading
├── controllers/       # Route logic
├── errors/            # Custom error classes (e.g., UserNotFoundError)
├── middlewares/       # Auth, validation, rate limiting
├── models/            # Mongoose schemas
├── public/            # Public files (e.g., sitemap.xml)
├── routers/           # Main routers (user/admin API)
├── routes/            # Route handlers
├── services/          # Business logic (create, update, delete)
├── utils/             # Helpers, encryption, validators, email templates
└── server.js          # App entry point
```

---

## 🛡️ Authentication & Security

- **JWT-based authentication** using HTTP-only cookies
- One JWT token is created **per device/session**
- Each token is stored in a **user document array** (`user.tokens[]`)
- On each protected request:
  - The JWT is verified (signature & expiry)
  - The token ID is matched against the database (`User.findOne({ _id, tokens: token })`)
  - This ensures the session is both valid and recognized
- A user can **logout from all devices** with a single action, by clearing the token array
- Secure cookie settings: `httpOnly`, `sameSite: Strict`, `secure` in production
- Middleware-based access control is applied across routes
- Rate limiting is enabled per route to prevent abuse

---

## 📊 API Routes

- User API: /api/v1
- Admin API: /api/admin/v1
- All routes protected via middleware when needed
- Rate limiting is applied per route

A full Postman Collection will be provided.

---

## 🧠 Notes

- Upload & processing permissions are handled via toggleable State documents in the DB
- AWS S3 is used to store media in temporary and permanent buckets
- Media delivery is signed via CloudFront for secure access
- A maintenance mode can be toggled via `.env` to disable uploads or media processing globally

---

## ✅ Project Status

- Backend is fully functional and production-ready
- Designed for scalability and modular extension

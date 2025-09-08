# Kick Stream Backend

[![Live API](https://img.shields.io/badge/api-online-green.svg)](https://api.kick-stream.agence-gvam.fr/api)

This is the backend for **KickStream**, a TikTok-style PWA dedicated to football content. It provides the core API for **user management, authentication, media upload & validation and processing workflow supervision**.

---

## 🔧 Tech Stack

- **Node.js + Express.js** → REST API (user, auth, upload, admin)
- **MongoDB + Mongoose** → data persistence (users, sessions, media metadata, states)
- **JWT authentication (HTTP-only cookies)** → secure session management per device
- **AWS S3 (temporary & permanent buckets)** → file storage with pre-signed uploads
- **AWS CloudFront + custom domain (cdn.kick-stream.agence-gvam.fr)** → CDN distribution with signed URLs
- **EC2 + Nginx** → backend deployment, reverse proxy, HTTPS
- **Local media pipeline (Python + FFmpeg + ClamAV) ([documented in separate repo](https://github.com/garywillcodeit/kick-stream-pipeline))** → processing & validation (runs outside the backend)
- **Centralized utilities** → validation, error handling, encryption

---

## 🚀 Getting Started

### 1. Prerequisites

- Node.js **>=22.18.0**
- MongoDB instance (local or cloud, e.g. MongoDB Atlas)
- AWS credentials with access to S3 & CloudFront
- A valid `.env` file in config folder

### 2. Clone the repository

```bash
git clone https://github.com/garywillcodeit/kick-stream-backend
cd kick-stream-backend
```

### 3. Install dependencies

```bash
npm install
```

## 4. Configure environment

Create a `.env` file inside the `config/` folder.  
You can use the provided [`.env.example`](./config/.env.example) as a reference.

```bash
cp config/.env.example config/.env
```

Then update it with your configuration (MongoDB URI, AWS keys, secrets, etc.).

---

## 🔐 Environment Variables

All environment variables are stored in `config/.env`.  
A template is provided in [`config/.env.example`](./config/.env.example).

### 🌐 Server

- `PORT` → API server port
- `NODE_ENV` → Environment (`development` | `production`)
- `MAINTENANCE_MODE` → Toggle uploads/processing globally (`on` | `off`)

### 🗄️ Database

- `DB_ACCESS` → MongoDB connection URI

### 🔗 Frontend & CORS

- `FRONTEND_URL` → Main frontend URL
- `ORIGIN_1`, `ORIGIN_2` → Allowed CORS origins
- `COOKIE_DOMAIN` → Domain used for cookies

### 🔑 Authentication & Security

- `JWT_SECRET_KEY` → Secret for signing JWTs
- `CRYPTO_ALGO` → Encryption algorithm
- `CRYPTO_KEY` → Encryption key
- `INIT_VECTOR` → Initialization vector

### ☁️ AWS S3 & AWS CloudFront

- `AWS_S3_REGION` → AWS region

**Permanent bucket** (processed media):

- `AWS_S3_BUCKET` → Permanent S3 bucket
- `AWS_S3_ACCESS_ID` / `AWS_S3_SECRET_KEY` → Credentials for permanent bucket

**Temporary bucket** (raw media before processing):

- `AWS_S3_TMP_BUCKET` → Temporary S3 bucket
- `AWS_S3_TMP_ACCESS_ID` / `AWS_S3_TMP_SECRET_KEY` → Credentials for temporary bucket

**CloudFront**:

- `CDN_URL` → CloudFront domain for permanent bucket (custom domain)
- `TMP_CDN_URL` → CloudFront domain for temporary bucket (custom domain)
- `CLOUDFRONT_KEY_PAIR_ID` → Key pair ID for signed URLs
- `CLOUDFRONT_PRIVATE_KEY` → Private key for signed URLs

### 📩 Contact & Notifications

- `CONTACT_EMAIL` → Email used for notifications
- `CONTACT_PASSWORD` → SMTP password

### ⚙️ Processing & States

- `MEDIA_UPLOAD_STATE_ID` → ID of the "upload" State document in MongoDB (collection: `State`)
- `MEDIA_PROCESS_STATE_ID` → ID of the "process" State document in MongoDB (collection: `State`)

### 🌍 Misc

- `IPINFO_TOKEN` → API token for IP geolocation
- `EXCLUDE_VISIT_IPS` → JSON array of IPs to ignore in logs

---

## 📂 Folder Structure (simplified)

```
kick-stream-backend/
├── config/            # Environment variables (.env) and configuration loaders
├── controllers/       # Request handlers (bridge between routes and services)
├── errors/            # Custom error classes (e.g., NotFoundError, AuthError)
├── middlewares/       # Express middlewares (auth, validation, rate limiting)
├── models/            # Mongoose schemas (User, Media, State, etc.)
├── public/            # Static public files (e.g., sitemap.xml, robots.txt)
├── routers/           # API routers (user, admin)
├── routes/            # Route definitions mapping endpoints to controllers
├── services/          # Business logic (DB operations, state management, S3 utils)
├── utils/             # Helpers (validators, encryption, email templates)
└── server.js          # App entry point (Express init, DB connection, middlewares)
```

---

## 🛡️ Authentication & Security

- **JWT authentication**

  - Issued at login, stored in **HTTP-only cookies** (protected from JS access).
  - One token is generated **per device/session**.
  - Each token is persisted in the DB inside `user.tokens[]`.

- **Session validation**

  - On each request, the JWT is verified (signature + expiry).
  - The token ID is cross-checked with the DB (`User.findOne({ _id, tokens: token })`).
  - This ensures the session is valid **and recognized by the backend**.

- **Logout**

  - A user can logout from a single device (removes one token).
  - Or logout from **all devices at once** (clears the full `tokens[]` array).

- **Secure cookies**

  - `httpOnly: true` → inaccessible to client-side JS.
  - `sameSite: Strict` → prevents CSRF.
  - `secure: true` → only over HTTPS (in production).

- **Access control**

  - Middleware-based RBAC (role-based access control) → user vs admin routes.
  - Sensitive routes are protected by layered middlewares (auth → validation → rate limiting).

- **Rate limiting**

  - Applied per route to prevent brute-force and abuse (login, media upload, etc.).

- **Infrastructure hardening (Nginx on EC2 + PM2)**
  - The backend runs as a **single PM2-managed process**.
  - Nginx sits in front, with **two `server {}` blocks**:
    - **Frontend server** → denies any request targeting admin route prefixes (ensuring users cannot reach admin endpoints).
    - **Backend admin server** → protected by IP filtering:
      ```nginx
      allow <my-ip>;
      deny all;
      ```
      This ensures that **only your IP** can reach the admin API, blocking all other clients at the network level.

## 📊 API Routes

The API is divided into **User routes** and **Admin routes**.  
All sensitive endpoints are protected by authentication, middleware validation, and rate limiting.

### 👤 User API (`/api/v1`)

- **Auth**

  - `POST /auth/signup` → Create new account
  - `POST /auth/login` → User login (cookie-based JWT)
  - `POST /auth/logout` → Logout from current session
  - `POST /auth/logout-all` → Logout from all devices
  - `POST /auth/forgot-password` → Request password reset
  - `POST /auth/reset-password` → Reset password with token

- **Media**
  - `POST /media/upload` → Request pre-signed S3 URL (after validation)
  - `GET /media/feed` → Get latest videos (infinite scroll)
  - `GET /media/:id` → Get single media metadata
  - `POST /media/:id/like` → Like/unlike a video
  - `POST /media/:id/comment` → Post a comment

### 🛠️ Admin API (`/api/admin/v1`)

- **User management**

  - `GET /users` → List users
  - `PATCH /users/:id` → Update user info/role
  - `DELETE /users/:id` → Delete a user

- **Media moderation**
  - `GET /media/pending` → List media waiting for approval
  - `PATCH /media/:id/approve` → Approve video for publishing
  - `DELETE /media/:id` → Remove video

> ⚠️ Admin API is additionally protected at **Nginx level**:
>
> - **Frontend server** denies access to `/api/admin/*` routes.
> - **Admin server** allows only specific IPs (`allow my-ip; deny all;`).

## 🧠 Notes

- **File uploads**

  - Files are never sent directly to the backend.
  - The backend validates file metadata (size, type, dimensions) and saves it in the database.
  - If valid, it returns a **pre-signed S3 URL** to the frontend.
  - The frontend uploads the file to a **temporary S3 bucket** using this URL.

- **Pipeline integration**

  - A separate media pipeline ([kick-stream-pipeline](https://github.com/garywillcodeit/kick-stream-pipeline)) polls the database every X seconds to check if a new media needs processing.
  - If found, the pipeline retrieves the file from the **temporary S3 bucket**, then:
    1. Scans the file with **ClamAV** (antivirus).
    2. Converts it to **H.264** with a maximum resolution of **HD** (to control size/quality).
    3. Saves the processed file into the **permanent S3 bucket**.
    4. Deletes the original file from the temporary bucket.
    5. Updates the DB status to mark the media as processed and published.
    6. Sends an **email notification** to the user informing them their video is live.

- **Secure delivery**

  - Processed media is served via **CloudFront signed URLs**, behind a **custom domain**.

- **State documents**

  - Upload & processing availability are controlled by dedicated documents in the `State` collection of MongoDB (`MEDIA_UPLOAD_STATE_ID`, `MEDIA_PROCESS_STATE_ID`).

- **Maintenance mode**
  - The backend can be switched into **maintenance mode** via `.env`, disabling uploads or processing globally.

## ✅ Project Status

- Backend is fully functional and production-ready.
- Deployed on **AWS EC2** with **Nginx** (reverse proxy, HTTPS) and managed via **PM2**.
- Integrated with **MongoDB, AWS S3 (temp + permanent buckets), and CloudFront (custom domain)**.
- 🔗 Live API available at: [https://api.kick-stream.agence-gvam.fr](https://api.kick-stream.agence-gvam.fr)

## 🔮 Future Improvements

- **Admin authentication refactor**

  - Replace current cookie-based encryption of `user._id` with proper **JWT session management**.
  - Add support for **logout from all devices** for admin accounts (similar to user accounts).

- **TypeScript migration**

  - Gradual migration of backend codebase to TypeScript for better type safety and maintainability.

- **Media pipeline cloud deployment**

  - Move the local pipeline to AWS (Lambda or ECS Fargate) to remove dependency on local execution.
  - Replace DB polling with **event-driven triggers** (S3 events, SQS).

- **Monitoring & logging**

  - Add centralized monitoring (CloudWatch / ELK stack) for better observability.
  - Track API performance, errors, and media processing status.

- **Enhanced moderation tools**
  - Extend admin API with advanced features (bulk moderation, reports, audit logs).

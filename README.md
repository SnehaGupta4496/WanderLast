# WanderLast

A full-stack web application built with Node.js, Express, MongoDB Atlas, and EJS for discovering, creating, and managing listings, user reviews, and authenticated accounts.

**Live Demo:** [https://wanderlast-y1tb.onrender.com](https://wanderlast-y1tb.onrender.com)  
*(Note: Hosted on Render's free tier, so the first request after inactivity may take 50+ seconds while the service wakes up.)*

---

## Features

- **Listings Management:** Browse all listings, view detailed listing pages, create new listings, and edit existing ones (`routes/listing.js`, `controllers/listings.js`).
- **Reviews & Ratings:** Post and manage reviews tied to individual listings with star rating styling (`routes/review.js`, `controllers/reviews.js`, `public/css/rating.css`).
- **User Authentication & Sessions:** User signup and login powered by Passport.js (`passport-local`), with encrypted MongoDB-backed sessions (`express-session` + `connect-mongo` using `createKrupteinAdapter`).
- **Maps & Location Support:** Map integration using `@mapbox/mapbox-sdk` and client-side mapping scripts (`public/js/map.js`).
- **Cloud Media Configuration:** Cloud-based media handling configured via `cloudConfig.js`.
- **Flash Notifications & Shared Layouts:** Consistent EJS layouts (`ejs-mate`) with navbar, footer, and flash feedback messages (`connect-flash`).
- **Validation & Error Handling:** Custom schema definitions (`Schema.js`), route middleware (`middleware.js`), async error wrapper (`utils/wrapAsync.js`), custom `ExpressError` class, and a dedicated error view (`views/error.ejs`).

---

## Tech Stack

- **Runtime & Server:** Node.js (v24.x), Express.js
- **Database:** MongoDB Atlas, Mongoose
- **Templating:** EJS, `ejs-mate`
- **Authentication & Sessions:** Passport.js (`passport-local`), `express-session`, `connect-mongo` (v6 with `createKrupteinAdapter`)
- **Utilities & Middleware:** `connect-flash`, `method-override`, `dotenv`
- **Maps:** `@mapbox/mapbox-sdk`
- **Deployment:** Render (Web Service)

---

## Project Structure

```text
WanderLast/
├── controllers/
│   ├── listings.js
│   ├── reviews.js
│   └── users.js
├── init/
│   ├── data.js
│   └── index.js
├── models/
│   ├── listing.js
│   ├── review.js
│   └── user.js
├── public/
│   ├── css/
│   │   ├── rating.css
│   │   └── style.css
│   └── js/
│       ├── map.js
│       └── script.js
├── routes/
│   ├── listing.js
│   ├── review.js
│   └── user.js
├── utils/
│   ├── ExpressError.js
│   └── wrapAsync.js
├── views/
│   ├── includes/
│   │   ├── flash.ejs
│   │   ├── footer.ejs
│   │   └── navbar.ejs
│   ├── layouts/
│   │   └── boilerplate.ejs
│   ├── listings/
│   │   ├── edit.ejs
│   │   ├── index.ejs
│   │   ├── new.ejs
│   │   └── show.ejs
│   ├── users/
│   │   ├── login.ejs
│   │   └── signup.ejs
│   └── error.ejs
├── .gitignore
├── cloudConfig.js
├── index.js
├── middleware.js
├── package.json
├── package-lock.json
└── Schema.js
```

---

## Route Overview

| Base Path | Router File | Purpose |
| :--- | :--- | :--- |
| `/listings` | `routes/listing.js` | Listing views and CRUD actions |
| `/listings/:id/reviews` | `routes/review.js` | Reviews associated with a listing |
| `/` | `routes/user.js` | User signup and login routes |

Unmatched routes pass through a catch-all 404 handler (`ExpressError`) and render `views/error.ejs`.

---

## Getting Started Locally

### Prerequisites

- Node.js (v24 recommended) and npm
- A [MongoDB Atlas](https://www.mongodb.com/atlas) cluster
- A [Mapbox](https://www.mapbox.com/) access token
- Credentials for the media storage service configured in `cloudConfig.js`

### Installation

1. **Clone the repository**
   ```bash
   git clone [https://github.com/SnehaGupta4496/WanderLast.git](https://github.com/SnehaGupta4496/WanderLast.git)
   cd WanderLast
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Create a `.env` file** in the project root (excluded from Git via `.gitignore`):
   ```env
   ATLASDB_URL=your_mongodb_atlas_connection_string
   SECRET=your_session_encryption_secret
   PORT=8080

   # Replace with the exact variable names used in controllers/listings.js and cloudConfig.js
   <MAPBOX_TOKEN_KEY>=your_mapbox_access_token
   <CLOUD_CONFIG_KEYS>=your_cloud_storage_credentials
   ```

   *(Optional)* Include a database name before the `?` in `ATLASDB_URL` so Mongoose writes to your chosen database instead of the default `test` database.

4. **Seed sample data (optional)**  
   Review the database connection setup in `init/index.js`, then run:
   ```bash
   node init/index.js
   ```

5. **Run the server**
   ```bash
   node index.js
   ```
   Open [http://localhost:8080/listings](http://localhost:8080/listings) in your browser.

---

## Deployment Notes (Render)

- `.env` is only loaded outside production (`if (process.env.NODE_ENV != "production")`). Add all required environment variables directly under **Environment → Environment Variables** in your Render Web Service dashboard.
- Make sure `index.js` listens on `process.env.PORT || 8080` so Render can bind traffic to the assigned port.
- In MongoDB Atlas under **Network Access**, allow access from Render (e.g., `0.0.0.0/0`).

### Troubleshooting

- **`querySrv ECONNREFUSED` on local networks:** `index.js` configures Node's DNS resolver to use public DNS servers (`8.8.8.8`, `1.1.1.1`) at startup. If your ISP or firewall still blocks SRV lookups, switch to a standard `mongodb://` URI from Atlas or test on another network.
- **`createKrupteinAdapter requires a non-empty secret`:** Ensure `SECRET` is set to a non-empty value in `.env` (locally) and in Render's **Environment Variables** (in production).

---

## Author

**Sneha Gupta** — [GitHub](https://github.com/SnehaGupta4496)

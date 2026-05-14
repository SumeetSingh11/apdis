# APDIS Backend API

Node.js/Express backend for the **Arunachal Pradesh Drainage Information System (APDIS)**.

## Stack

- **Runtime**: Node.js 20+
- **Framework**: Express 4
- **Database**: SQLite (via `better-sqlite3`)
- **Auth**: JWT (jsonwebtoken) + bcrypt
- **Email**: Nodemailer

## Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Create the database schema
node scripts/migrate.js

# 3. Seed admin user + layer records
node scripts/seed.js

# 4. Start the server
npm start          # production
npm run dev        # development (auto-reload with nodemon)
```

Server runs on **http://localhost:8084**

## Default Admin Credentials

| Field    | Value                  |
|----------|------------------------|
| Email    | admin@apdis.gov.in     |
| Password | Admin@1234             |

> Change this password immediately after first login.

## Environment Variables

Copy `.env.example` to `.env` and update values:

| Variable            | Description                              | Default                    |
|---------------------|------------------------------------------|----------------------------|
| `PORT`              | Server port                              | `8084`                     |
| `DATABASE_PATH`     | SQLite file path                         | `./database/apdis.db`      |
| `JWT_SECRET`        | Secret key for JWT signing               | *(change this!)*           |
| `JWT_EXPIRES_IN`    | Token expiry                             | `7d`                       |
| `SMTP_HOST`         | SMTP server host                         | `smtp.gmail.com`           |
| `SMTP_PORT`         | SMTP port                                | `587`                      |
| `SMTP_USER`         | SMTP username / email                    | —                          |
| `SMTP_PASS`         | SMTP password / app password             | —                          |
| `EMAIL_FROM`        | Sender address                           | `noreply@apdis.gov.in`     |
| `FRONTEND_URL`      | Frontend URL for reset links             | `http://localhost:3000`    |
| `MBTILES_DATA_PATH` | Path to the MBTiles data folder          | *(set to your data path)*  |
| `CORS_ORIGINS`      | Comma-separated allowed origins          | `http://localhost:3000,...` |

## API Endpoints

### Auth
| Method | Path                          | Auth | Description                  |
|--------|-------------------------------|------|------------------------------|
| POST   | `/api/login`                  | No   | Login with email + password  |
| POST   | `/api/logout`                 | Yes  | Logout (clears client token) |
| GET    | `/api/loggeduser`             | Yes  | Get current user info        |
| POST   | `/api/reset-password-email`   | No   | Send password reset email    |
| POST   | `/api/reset-password/:token`  | No   | Reset password with token    |
| POST   | `/api/change-password`        | Yes  | Change own password          |

### User Management (Admin only)
| Method | Path                              | Description         |
|--------|-----------------------------------|---------------------|
| GET    | `/api/logged-all-user`            | List all users      |
| POST   | `/api/create-new/user`            | Create a new user   |
| PUT    | `/api/change/user-details/:id`    | Update user details |
| DELETE | `/api/delete-user/:id`            | Delete a user       |

### Layers
| Method | Path                                      | Auth | Description              |
|--------|-------------------------------------------|------|--------------------------|
| GET    | `/api/layers`                             | Yes  | List all layers          |
| GET    | `/api/layers/:id`                         | Yes  | Get single layer details |
| GET    | `/api/layers/tiles/:filename/:z/:x/:y`    | No   | Serve tile from MBTiles  |

### Health
| Method | Path      | Description        |
|--------|-----------|--------------------|
| GET    | `/health` | Server health check |

## MBTiles Layers

The following layers are loaded from the data folder:

| Layer Name       | File                            | Size     |
|------------------|---------------------------------|----------|
| Aspect Map       | aspect_map.mbtiles              | ~427 MB  |
| DEM Colorized    | dem_colorized.mbtiles           | ~344 MB  |
| Slope (8-bit)    | slope_8bit_mbtiles.mbtiles      | ~26 MB   |
| Slope (Degree)   | slope_degree_8bit_full.mbtiles  | ~90 MB   |
| Slope (%)        | slope_percent.mbtiles           | ~53 MB   |

## Project Structure

```
backend/
├── database/
│   ├── schema.sql          # SQLite schema
│   └── apdis.db            # SQLite database (auto-created)
├── scripts/
│   ├── migrate.js          # Create database tables
│   └── seed.js             # Seed admin user + layers
├── src/
│   ├── db.js               # Database connection singleton
│   ├── middleware/
│   │   └── auth.js         # JWT authentication middleware
│   ├── routes/
│   │   ├── auth.js         # Auth endpoints
│   │   ├── users.js        # User management endpoints
│   │   └── layers.js       # Layer endpoints
│   └── services/
│       └── mailer.js       # Email service (Nodemailer)
├── .env                    # Environment variables
├── .env.example            # Example env file
├── package.json
└── server.js               # Entry point
```

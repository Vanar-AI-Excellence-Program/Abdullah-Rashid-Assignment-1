# AuthApp - Full-Stack Authentication System

A modern, secure, full-stack authentication application built with SvelteKit, PostgreSQL, and Drizzle ORM. Features email verification, password reset, and secure database sessions

![SvelteKit](https://img.shields.io/badge/SvelteKit-FF3E00?style=for-the-badge&logo=svelte&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-316192?style=for-the-badge&logo=postgresql&logoColor=white)
![TailwindCSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)
![Docker](https://img.shields.io/badge/Docker-2496ED?style=for-the-badge&logo=docker&logoColor=white)

---

## ✨ Features

### Authentication
- ✅ User Registration with email & password
- ✅ User Login with secure session management
- ✅ User Logout with session destruction
- ✅ Protected Routes (Dashboard, Profile)
- ✅ Database Sessions (NOT JWT)

### Email Features
- ✅ Email Verification during signup
- ✅ Resend Verification Email
- ✅ Password Reset via email
- ✅ Secure token-based verification

### User Management
- ✅ Profile viewing and editing
- ✅ Update name 
- ✅ View account creation date

### Security
- ✅ Password hashing with bcrypt 
- ✅ HTTP-only session cookies
- ✅ CSRF protection
- ✅ Secure session tokens
- ✅ Token expiration (24h for verification, 1h for password reset)

---

## 🛠️ Technology Stack

| Component | Technology |
|-----------|------------|
| Frontend Framework | SvelteKit (Svelte 5) |
| Language | TypeScript |
| Styling | TailwindCSS |
| Database | PostgreSQL 16 |
| ORM | Drizzle ORM |
| Authentication | Custom implementation with database sessions |
| Email | Nodemailer (SMTP) |
| Container | Docker & Docker Compose |
| Package Manager | npm |

---

## 📋 Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (v18 or higher) - [Download](https://nodejs.org/)
- **Docker Desktop** - [Download](https://www.docker.com/products/docker-desktop/)
- **Git** - [Download](https://git-scm.com/)
- **Gmail Account** with App Password (for email features)

---

## 🚀 Getting Started

### Step 1: Clone the Repository

```bash
git clone <your-repo-url>
cd my-app
```

### Step 2: Install Dependencies

```bash
npm install
```

### Step 3: Set Up Environment Variables

Create a `.env` file in the root directory:

```bash
# For Windows
notepad .env

# For Mac/Linux
nano .env
```

Add the following content:

```env
DATABASE_URL="postgresql://postgres:postgres@127.0.0.1:5433/auth_app"
AUTH_SECRET="your-super-secret-key-min-32-characters-long"
AUTH_TRUST_HOST=true

SMTP_HOST="smtp.gmail.com"
SMTP_PORT="587"
SMTP_USER="your-email@gmail.com"
SMTP_PASSWORD="your-gmail-app-password"
APP_URL="http://localhost:5173"
```

#### Getting Gmail App Password:

1. Go to [Google Account Security](https://myaccount.google.com/security)
2. Enable **2-Step Verification** if not already enabled
3. Go to [App Passwords](https://myaccount.google.com/apppasswords)
4. Select **Mail** and **Windows Computer**
5. Click **Generate**
6. Copy the 16-character password (remove spaces)
7. Use this as your `SMTP_PASSWORD`

### Step 4: Start the Database

Make sure Docker Desktop is running, then:

```bash
docker compose up -d
```

Verify the database is running:

```bash
docker ps
```

You should see `auth_app_db` container running.

### Step 5: Push Database Schema

```bash
npm run db:push
```

Select "Yes" when prompted.

### Step 6: Start the Development Server

```bash
npm run dev
```

### Step 7: Open the Application

Open your browser and go to: **http://localhost:5173**

---

## 📁 Project Structure

```
my-app/
├── src/
│   ├── lib/
│   │   ├── components/          # Reusable UI components
│   │   │   ├── Alert.svelte
│   │   │   ├── Button.svelte
│   │   │   └── Input.svelte
│   │   └── server/
│   │       ├── db/
│   │       │   ├── index.ts     # Database connection
│   │       │   └── schema.ts    # Database schema
│   │       ├── auth.ts          # Auth.js configuration
│   │       ├── email.ts         # Email service
│   │       └── session.ts       # Session management
│   ├── routes/
│   │   ├── api/
│   │   │   ├── auth/            # all the server.ts files connecting with frontend
│   │   │   │   ├── forgot-password/
│   │   │   │   ├── login/
│   │   │   │   ├── logout/
│   │   │   │   ├── register/
│   │   │   │   ├── resend-verification/
│   │   │   │   ├── reset-password/
│   │   │   │   └── verify-email/
│   │   │   └── user/           # user logic
│   │   │       └── profile/
│   │   ├── auth/                # all the files here contain +page.svelte(UI)
│   │   │   ├── forgot-password/
│   │   │   ├── reset-password/
│   │   │   ├── signin/
│   │   │   ├── signout/        # server.ts files with page.svelte
│   │   │   ├── signup/         
│   │   │   └── verify-email/
│   │   ├── dashboard/          # conatains dashboard page.svelte and sever.ts file
│   │   ├── profile/            # contains profile server.ts file and layout/page.svelte
│   │   ├── +layout.server.ts
│   │   ├── +layout.svelte
│   │   └── +page.svelte
│   ├── app.d.ts                 # Type definitions
│   └── hooks.server.ts          # Server hooks (auth middleware)
├── drizzle/                     # Database migrations
├── .env                         # Environment variables
├── compose.yaml                 # Docker Compose config
├── drizzle.config.ts            # Drizzle ORM config
├── package.json                 # pacakage.json
├── svelte.config.js             # svelte.config
├── tailwind.config.js           # tailwing config
└── tsconfig.json                # tsconfig
```

---


---

## 🔌 API Endpoints

### Authentication

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/register` | Register a new user |
| POST | `/api/auth/login` | Login user |
| POST | `/api/auth/logout` | Logout user |
| POST | `/api/auth/verify-email` | Verify email address |
| POST | `/api/auth/resend-verification` | Resend verification email |
| POST | `/api/auth/forgot-password` | Request password reset |
| POST | `/api/auth/reset-password` | Reset password |

### User

| Method | Endpoint | Description |
|--------|----------|-------------|
| PUT | `/api/user/profile` | Update user profile |

---

## 🧪 Testing the Application

### Registration Flow
1. Go to `/auth/signup`
2. Enter name, email, and password
3. Check your email for verification link
4. Click the link to verify your email

### Login Flow
1. Go to `/auth/signin`
2. Enter email and password
3. You'll be redirected to the dashboard

### Password Reset Flow
1. Go to `/auth/forgot-password`
2. Enter your email
3. Check your email for reset link
4. Click the link and enter a new password

---

## 📜 Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run db:push` | Push schema to database |
| `npm run db:generate` | Generate migrations |
| `npm run db:studio` | Open Drizzle Studio |

---

## 🐳 Docker Commands

| Command | Description |
|---------|-------------|
| `docker compose up -d` | Start database container |
| `docker compose down` | Stop database container |
| `docker compose down -v` | Stop and remove volumes |
| `docker ps` | List running containers |
| `docker logs auth_app_db` | View database logs |

---


---

## 🔒 Security Considerations

- **Passwords** are hashed using bcrypt with 12 salt rounds
- **Sessions** are stored in the database, not as JWTs
- **Cookies** are HTTP-only and secure in production
- **Tokens** expire after a set time (24h for verification, 1h for password reset)
- **Email enumeration** is prevented in forgot password flow

---


---

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

---


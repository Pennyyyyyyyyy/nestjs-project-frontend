# My Project Frontend

A React SPA for the [my-project](https://github.com/Pennyyyyyyyyy/my-project) NestJS API.  
Demonstrates user registration, login, JWT-based session, and protected routes.

## Tech Stack

| Layer | Choice |
|---|---|
| Framework | React 19 + TypeScript |
| Build tool | Vite |
| Routing | React Router v7 |
| HTTP client | Axios |
| Styling | Tailwind CSS v3 |
| Linter | Oxlint |

## Features

- User registration with email / password / optional display name
- Login with JWT — token stored in `sessionStorage`
- Axios request interceptor auto-attaches the `Authorization` header
- Protected routes redirect unauthenticated users to `/login`
- Session persists across reloads; cleared on logout or tab close

## Prerequisites

- Node.js 18+
- The [backend API](https://github.com/YOUR_USERNAME/my-project) running locally (defaults to `http://localhost:3000`)

## Getting Started

```bash
# 1. Install dependencies
npm install

# 2. Configure environment
cp .env.example .env
# Edit .env if your backend runs on a different URL

# 3. Start the dev server
npm run dev

src/
├── api/
│   ├── client.ts          # Axios instance + JWT request interceptor
│   └── auth.ts            # Typed register() / login() functions
├── components/
│   └── ProtectedRoute.tsx # Redirects to /login when unauthenticated
├── context/
│   └── AuthContext.tsx    # Global auth state (user, token, signIn, signOut)
├── pages/
│   ├── LoginPage.tsx
│   ├── RegisterPage.tsx
│   └── HomePage.tsx
├── App.tsx                # Route definitions
└── main.tsx               # Entry point (wraps app with BrowserRouter + AuthProvider)
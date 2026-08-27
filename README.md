# Cherry's Kitchen

A production-ready restaurant ordering platform for a Nigerian food brand.

## Features
- Customer browsing, cart, checkout, order tracking and review flow
- Secure Express + Prisma backend
- SQLite development database for local setup
- Admin dashboard API and protected routes
- Responsive React frontend

## Stack
- Frontend: React + Vite + Tailwind CSS + React Router + Framer Motion
- Backend: Node.js + Express + Prisma
- Database: SQLite (development), PostgreSQL ready for production

## Local setup

### 1. Backend
```bash
cd backend
cp .env.example .env
npm install
npx prisma generate
npx prisma db push
npm run db:seed
npm run dev
```

### 2. Frontend
```bash
cd frontend
cp .env.example .env
npm install
npm run dev
```

## Environment variables
- DATABASE_URL
- JWT_SECRET
- ADMIN_EMAIL
- ADMIN_PASSWORD
- PORT
- CLIENT_URL
- PAYSTACK_SECRET_KEY
- PAYSTACK_PUBLIC_KEY
- VITE_API_URL

## Admin credentials
Default seeded admin email is `admin@cherryskitchen.com` and password `Admin@123` unless changed in `.env`.

## Deployment notes
- Frontend: Vercel
- Backend: Render or Railway
- Database: PostgreSQL in production

## Notes
This project uses a SQLite development database so it works on local machines without Docker. Replace the database URL with PostgreSQL in production.

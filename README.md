# Multi-Tenant SaaS Notes Application

A secure, scalable multi-tenant SaaS Notes application built with Next.js 14, featuring role-based access control, subscription-based feature gating, and complete tenant isolation.

## Features

- 🏢 **Multi-Tenant Architecture**: Complete data isolation between tenants
- 🔐 **JWT Authentication**: Secure authentication with HTTP-only cookies
- 👥 **Role-Based Access Control**: Admin and Member roles with different permissions
- 📊 **Subscription Plans**: Free (3 notes limit) and Pro (unlimited) plans
- 🚀 **Next.js 14**: Built with the latest Next.js App Router
- 💾 **PostgreSQL + Prisma**: Type-safe database operations
- 🎨 **Tailwind CSS**: Modern, responsive design
- 📝 **Notes Management**: Full CRUD operations for notes
- 🔄 **Real-time Updates**: Live updates for notes and user management

## Tech Stack

- **Frontend**: Next.js 14, React 18, TypeScript, Tailwind CSS
- **Backend**: Next.js API Routes, Prisma ORM
- **Database**: PostgreSQL
- **Authentication**: JWT with HTTP-only cookies
- **Deployment**: Vercel (optimized)

## Quick Start

### Prerequisites

- Node.js 18+ 
- PostgreSQL database
- Git

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd multi-tenant-saas-notes
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Environment Setup**
   ```bash
   cp .env.example .env.local
   ```

   Update `.env.local` with your database credentials and secrets.

4. **Database Setup**
   ```bash
   # Push schema to database
   npm run db:push

   # Seed with test data
   npm run db:seed
   ```

5. **Start Development Server**
   ```bash
   npm run dev
   ```

Visit `http://localhost:3000` to see the application.

## Test Accounts

The application comes with pre-seeded test accounts:

### Acme Corp (FREE Plan)
- **Admin**: `admin@acme.test` / `password`
- **Member**: `user@acme.test` / `password`

### Globex Inc (PRO Plan)
- **Admin**: `admin@globex.test` / `password`
- **Member**: `user@globex.test` / `password`

## API Documentation

### Authentication Endpoints

- `POST /api/auth/login` - User login
- `POST /api/auth/register` - User registration
- `POST /api/auth/logout` - User logout

### Notes Endpoints

- `GET /api/notes` - List notes (paginated)
- `POST /api/notes` - Create note
- `GET /api/notes/[id]` - Get specific note
- `PUT /api/notes/[id]` - Update note
- `DELETE /api/notes/[id]` - Delete note

### Tenant Management

- `POST /api/tenants/[slug]/upgrade` - Upgrade tenant plan (Admin only)

### Health Check

- `GET /api/health` - Application health status

## Deployment

### Vercel Deployment

1. **Connect to Vercel**
   ```bash
   npm i -g vercel
   vercel login
   vercel
   ```

2. **Environment Variables**
   Set the following in Vercel dashboard:
   - `DATABASE_URL`
   - `JWT_SECRET`
   - `NEXTAUTH_SECRET`

3. **Database Setup**
   ```bash
   # After deployment
   vercel env pull .env.local
   npm run db:push
   npm run db:seed
   ```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `npm run db:push` - Push Prisma schema to database
- `npm run db:generate` - Generate Prisma client
- `npm run db:studio` - Open Prisma Studio
- `npm run db:seed` - Seed database with test data

## License

This project is licensed under the MIT License.

## Support

For questions and support, please open an issue in the repository.
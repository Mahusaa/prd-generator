# PRD Generator - Setup Instructions

This guide will help you set up and run the PRD Generator application.

## Prerequisites

- Node.js 20+ or Bun runtime
- A Neon PostgreSQL database
- OpenAI API key (optional, for AI PRD generation)

## Installation

1. **Clone the repository** (if applicable) and navigate to the project directory:

```bash
cd prd-gen
```

2. **Install dependencies**:

```bash
bun install
# or
npm install
```

3. **Set up environment variables**:

Copy the `.env.example` file to `.env`:

```bash
cp .env.example .env
```

Edit `.env` and fill in your credentials:

```env
# Database - Get this from your Neon dashboard
DATABASE_URL=postgresql://user:password@host/database

# Better Auth - Generate a random secret
BETTER_AUTH_SECRET=your_random_secret_here
BETTER_AUTH_URL=http://localhost:3000
NEXT_PUBLIC_APP_URL=http://localhost:3000

# Social Auth (Optional)
GOOGLE_CLIENT_ID=
GOOGLE_CLIENT_SECRET=
GITHUB_CLIENT_ID=
GITHUB_CLIENT_SECRET=

# AI - Get this from OpenAI
OPENAI_API_KEY=sk-...
```

### Getting a Neon Database

1. Go to [Neon](https://neon.tech) and create a free account
2. Create a new project
3. Copy the connection string from your dashboard
4. Paste it as the `DATABASE_URL` in your `.env` file

### Generating BETTER_AUTH_SECRET

Run this command to generate a secure random secret:

```bash
openssl rand -base64 32
```

## Database Setup

### ⚠️ Important: Safe Migration Process

Drizzle Kit has two modes:

1. **`db:push`** - Directly applies schema changes (⚠️ **CAN DELETE DATA** - use only for empty/development databases)
2. **`db:migrate`** - Uses migration files (✅ **SAFE** - preserves existing data)

### For Production/Existing Database (SAFE):

```bash
# 1. Generate migration files from schema
bun run db:generate

# 2. Review the generated SQL in drizzle/ folder
# Check that it won't delete your existing tables

# 3. Apply migrations safely
bun run db:migrate
```

### For Fresh/Development Database Only:

```bash
# ⚠️ WARNING: This can drop tables and delete data
bun run db:push
```

**Recommendation:** Since you have existing data, always use `db:generate` → review → `db:migrate`

### Seed Test User (Optional)

Create a test user for development:

```bash
bun run db:seed
```

This creates:
- **Email:** test@example.com
- **Password:** password123

⚠️ Only use this in development! Remove test accounts before production.

## Running the Application

### Development Mode

```bash
bun dev
# or
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Production Build

```bash
bun run build
bun start
# or
npm run build
npm start
```

## Database Commands

Here are useful Drizzle commands for managing your database:

```bash
# Generate migrations from schema changes
bun run drizzle-kit generate

# Push schema directly to database (development)
bun run drizzle-kit push

# Run migrations
bun run drizzle-kit migrate

# Open Drizzle Studio (database GUI)
bun run drizzle-kit studio
```

Add these scripts to your `package.json` if needed:

```json
{
  "scripts": {
    "db:generate": "drizzle-kit generate",
    "db:push": "drizzle-kit push",
    "db:migrate": "drizzle-kit migrate",
    "db:studio": "drizzle-kit studio",
    "db:seed": "tsx lib/db/seed.ts"
  }
}
```

## Features

### 1. Authentication

- Email/password authentication using better-auth
- Optional social login (Google, GitHub)
- Secure session management

### 2. Project Management

- Create new projects with guided questions
- Save and continue projects later
- View all projects in dashboard
- Delete projects

### 3. PRD Generation

- Answer 24 questions across 9 categories
- AI-powered PRD generation using OpenAI GPT-4
- Professional, developer-ready PRD output
- Export PRD as Markdown

### 4. Responsive Design

- Fully responsive on mobile, tablet, and desktop
- Modern, clean light theme
- Optimized for all device sizes

## Troubleshooting

### Database Connection Issues

- Ensure your `DATABASE_URL` is correct
- Check if your Neon database is active
- Verify your IP is allowed in Neon's settings

### AI Generation Not Working

- Verify your `OPENAI_API_KEY` is correct
- Check if you have credits in your OpenAI account
- Look for error messages in the browser console or server logs

### Build Errors

- Clear Next.js cache: `rm -rf .next`
- Delete node_modules and reinstall: `rm -rf node_modules && bun install`
- Check for TypeScript errors: `bun run lint`

## Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Database**: PostgreSQL (Neon)
- **ORM**: Drizzle ORM
- **Auth**: better-auth
- **AI**: Vercel AI SDK + OpenAI
- **UI**: shadcn/ui + Tailwind CSS
- **Styling**: Tailwind CSS v4

## Support

For issues or questions:
1. Check the error logs in your terminal
2. Review the `CLAUDE.md` file for architecture details
3. Check the Drizzle and better-auth documentation

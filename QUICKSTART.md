# Quick Start Guide

Get your AI Bot running in 5 minutes!

## Step 1: Prerequisites

Make sure you have:
- Node.js 18+ installed
- PostgreSQL running locally or access to a PostgreSQL database
- OpenAI API key from https://platform.openai.com/api-keys

## Step 2: Clone & Install

```bash
# Install dependencies
pnpm install
```

## Step 3: Setup Environment

Create `.env.local`:

```bash
cp .env.example .env.local
```

Generate an auth secret:

```bash
openssl rand -base64 32
```

Edit `.env.local`:

```env
# Your PostgreSQL connection string
DATABASE_URL=postgresql://user:password@localhost:5432/ai_bot

# Paste the generated secret here
BETTER_AUTH_SECRET=<generated-secret-from-above>

# Your OpenAI API key
OPENAI_API_KEY=sk-<your-key-here>
```

## Step 4: Start the App

```bash
pnpm dev
```

Visit http://localhost:3000

## Step 5: Create Account & Chat!

1. Click "Sign Up"
2. Create your account
3. Start chatting with your AI assistant!

## Common Setup Issues

### Database Connection Error

If you see "ECONNREFUSED" on port 5432:
- Make sure PostgreSQL is running: `brew services start postgresql` (macOS)
- Or use a cloud database like Neon: https://console.neon.tech/

### OpenAI API Error

- Check your API key is correct in `.env.local`
- Visit https://platform.openai.com/account/billing/overview to verify you have credits

### Port 3000 Already in Use

```bash
# Use a different port
PORT=3001 pnpm dev
```

## Using a Cloud Database

Don't have PostgreSQL locally? No problem!

### Option 1: Neon (Recommended)

1. Go to https://console.neon.tech/
2. Create a free project
3. Copy the connection string
4. Paste it as `DATABASE_URL` in `.env.local`

### Option 2: Supabase

1. Create project at https://supabase.com/
2. Go to Settings > Database
3. Copy the connection string
4. Update `.env.local`

## Next Steps

- Customize the landing page in `/app/page.tsx`
- Add more AI features in `/app/api/chat/route.ts`
- Deploy to Vercel for free: https://vercel.com

## Documentation

Full documentation available in [README.md](./README.md)

## Deployment

Deploy to Vercel in one click:

1. Push to GitHub
2. Go to https://vercel.com
3. Import your repository
4. Add environment variables
5. Deploy!

## Support

Need help? Check out:
- [Next.js Documentation](https://nextjs.org/docs)
- [OpenAI Documentation](https://platform.openai.com/docs)
- [PostgreSQL Documentation](https://www.postgresql.org/docs/)

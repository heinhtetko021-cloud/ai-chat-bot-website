# AI Bot Installation & Setup Guide

## Download & Extract

1. **Download the project archive** (ai-bot-chatgpt.tar.gz or .zip)
2. **Extract the files:**
   ```bash
   tar -xzf ai-bot-chatgpt.tar.gz
   cd v0-project
   ```

## Prerequisites

Make sure you have installed:
- **Node.js** (v18 or higher) - [Download](https://nodejs.org/)
- **pnpm** (v8 or higher) - [Install](https://pnpm.io/installation)
  ```bash
  npm install -g pnpm
  ```

## Step 1: Install Dependencies

```bash
pnpm install
```

This installs all required packages including:
- Next.js, React, TypeScript
- Drizzle ORM, PostgreSQL driver
- OpenAI SDK, Vercel AI SDK
- Authentication libraries (jose, bcryptjs)
- UI components and utilities

## Step 2: Set Up Environment Variables

### Create `.env.local` file

1. Copy the example file:
   ```bash
   cp .env.example .env.local
   ```

2. Open `.env.local` and fill in the values:

```
# Database Connection (PostgreSQL)
DATABASE_URL=postgresql://user:password@localhost:5432/ai_bot

# Authentication Secret (generate with: openssl rand -base64 32)
BETTER_AUTH_SECRET=your_secret_key_here

# OpenAI API Key (get from https://platform.openai.com/api-keys)
OPENAI_API_KEY=sk-your_api_key_here

# Optional: For production
NODE_ENV=development
```

### Get Required Credentials

#### PostgreSQL Database
- **Local**: Install PostgreSQL and create a database
- **Cloud**: Use Neon, Supabase, Railway, or similar
- Connection string format: `postgresql://user:password@host:port/database`

#### OpenAI API Key
- Visit https://platform.openai.com/api-keys
- Create a new API key
- Paste it in `.env.local` as `OPENAI_API_KEY`

#### Auth Secret
Generate a secure secret:
```bash
openssl rand -base64 32
```
Paste the output as `BETTER_AUTH_SECRET`

## Step 3: Initialize Database

The database tables will be created automatically on first run, but you can manually run migrations:

```bash
# Tables will auto-create when the app starts
# No manual migration needed!
```

## Step 4: Start Development Server

```bash
pnpm dev
```

The app will start at **http://localhost:3000**

```
  ▲ Next.js 16.0.0
  - Local:        http://localhost:3000
```

## Step 5: Test the Application

1. Open http://localhost:3000 in your browser
2. Click **"Sign Up"** to create an account
3. Fill in your email and password
4. Click **"Register"**
5. You'll be redirected to the chat interface
6. Start chatting with the AI!

## Troubleshooting

### Issue: "Cannot find module" error
**Solution**: Run `pnpm install` again and clear cache:
```bash
rm -rf node_modules .pnpm-store
pnpm install
```

### Issue: "DATABASE_URL not set"
**Solution**: Make sure `.env.local` exists and has `DATABASE_URL` configured

### Issue: "OPENAI_API_KEY is missing"
**Solution**: Add your OpenAI API key to `.env.local`

### Issue: Database connection fails
**Solution**: 
- Verify PostgreSQL is running
- Check connection string format
- Test connection: `psql <DATABASE_URL>`

### Issue: Port 3000 already in use
**Solution**: Use a different port:
```bash
pnpm dev -- -p 3001
```

## Production Deployment

### Deploy to Vercel (Recommended)

1. Push your code to GitHub
2. Go to https://vercel.com and connect your repository
3. Add environment variables in Vercel dashboard:
   - `DATABASE_URL`
   - `BETTER_AUTH_SECRET`
   - `OPENAI_API_KEY`
4. Click **Deploy**
5. Your app is live!

### Deploy to Other Platforms

See `DEPLOYMENT.md` for detailed instructions for:
- AWS
- Heroku
- Railway
- Docker
- Others

## File Structure

```
ai-bot/
├── app/                          # Next.js App Router
│   ├── api/                      # Backend API routes
│   │   ├── auth/                 # Authentication endpoints
│   │   ├── chat/                 # Chat streaming endpoint
│   │   └── conversations/        # Conversation CRUD
│   ├── auth/                     # Auth pages (login, register)
│   ├── chat/                     # Chat interface page
│   ├── layout.tsx                # Root layout
│   ├── page.tsx                  # Landing page
│   └── globals.css               # Global styles
├── components/                   # React components
│   ├── chat-input.tsx           # Message input box
│   ├── message.tsx              # Message display
│   ├── sidebar.tsx              # Conversation sidebar
│   └── ui/                      # UI components
├── lib/                         # Utilities & helpers
│   ├── auth.ts                  # Authentication logic
│   ├── db/                      # Database
│   │   ├── client.ts            # Drizzle client
│   │   ├── schema.ts            # Database schema
│   │   └── migrate.ts           # Migrations
│   ├── hooks/                   # React hooks
│   │   └── use-auth.ts          # Auth hook
│   ├── init.ts                  # App initialization
│   └── utils.ts                 # Helper functions
├── middleware.ts                # Next.js middleware
├── package.json                 # Dependencies
├── tsconfig.json                # TypeScript config
├── next.config.mjs              # Next.js config
├── README.md                    # Full documentation
├── QUICKSTART.md                # 5-minute setup
├── DEPLOYMENT.md                # Deployment guide
└── BUILD_SUMMARY.md             # Technical overview
```

## Technology Stack

| Layer | Technology |
|-------|-----------|
| **Frontend** | Next.js 16, React 19, TypeScript |
| **Styling** | Tailwind CSS v4 |
| **UI** | shadcn/ui, Lucide React |
| **Backend** | Next.js API Routes |
| **Database** | PostgreSQL, Drizzle ORM |
| **AI** | OpenAI GPT-4, Vercel AI SDK |
| **Auth** | JWT, bcryptjs |
| **Deployment** | Vercel, Docker, AWS, etc. |

## Key Features

- ✅ User authentication (register, login, logout)
- ✅ Persistent conversation history
- ✅ Real-time message streaming
- ✅ GPT-4 AI responses
- ✅ Conversation management (create, view, delete)
- ✅ Dark theme UI
- ✅ Mobile responsive
- ✅ Production-ready security

## Next Steps

1. **Customize**: Edit colors, fonts, and text in the code
2. **Add Features**: Extend with file uploads, voice chat, etc.
3. **Deploy**: Push to production using DEPLOYMENT.md
4. **Monitor**: Add analytics and error tracking

## Support

- Check `README.md` for full documentation
- See `QUICKSTART.md` for common tasks
- Review `DEPLOYMENT.md` for deployment help
- Check error logs: `pnpm dev` shows detailed errors

## Environment Variables Reference

```env
# Required
DATABASE_URL=postgresql://...      # PostgreSQL connection string
BETTER_AUTH_SECRET=...             # JWT secret (openssl rand -base64 32)
OPENAI_API_KEY=sk-...              # OpenAI API key

# Optional
NODE_ENV=development               # development or production
```

## License

This project is open source. Feel free to use, modify, and deploy it!

---

**Ready to go?** Run `pnpm dev` and start chatting! 🚀

# AI Bot - ChatGPT-like AI Assistant

A modern, production-ready ChatGPT-like AI assistant web application built with Next.js 16, React 19, and OpenAI's GPT-4 model.

## Features

- **User Authentication**: Secure login and registration with JWT tokens
- **Persistent Conversations**: Save and manage multiple conversations with history
- **Real-time AI Responses**: Streaming responses from OpenAI's GPT-4 model
- **Modern Dark UI**: Clean, professional dark-themed interface inspired by ChatGPT
- **Responsive Design**: Works seamlessly on desktop and mobile devices
- **Conversation Management**: Create, view, and delete conversations
- **Secure Database**: PostgreSQL database with Drizzle ORM for data persistence

## Tech Stack

- **Frontend**: Next.js 16, React 19, TypeScript, Tailwind CSS
- **Backend**: Next.js API Routes, Node.js
- **Database**: PostgreSQL with Drizzle ORM
- **Authentication**: JWT tokens with bcrypt password hashing
- **AI**: OpenAI API (GPT-4 model)
- **HTTP Client**: SWR for client-side data fetching
- **UI Components**: Lucide React icons

## Prerequisites

- Node.js 18+ and pnpm
- PostgreSQL database
- OpenAI API key

## Setup Instructions

### 1. Install Dependencies

```bash
pnpm install
```

### 2. Configure Environment Variables

Copy `.env.example` to `.env.local` and fill in your credentials:

```bash
cp .env.example .env.local
```

Edit `.env.local` with:

```env
# Database URL (PostgreSQL)
DATABASE_URL=postgresql://username:password@localhost:5432/ai_bot

# Authentication Secret (generate with: openssl rand -base64 32)
BETTER_AUTH_SECRET=your-generated-secret-key

# OpenAI API Key
OPENAI_API_KEY=sk-your-openai-api-key
```

### 3. Generate Auth Secret

Generate a secure secret key for JWT authentication:

```bash
openssl rand -base64 32
```

Copy the output and paste it into `BETTER_AUTH_SECRET` in your `.env.local` file.

### 4. Database Setup

The app will automatically create tables on first run. Make sure your PostgreSQL database exists and is accessible via the `DATABASE_URL`.

### 5. Start the Development Server

```bash
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Usage

### Creating an Account

1. Click "Sign Up" on the landing page
2. Enter your name, email, and password
3. Click "Create account"

### Starting a Chat

1. After logging in, click "New Chat" to start a conversation
2. Type your message in the input box
3. Press Enter or click the send button
4. The AI will respond in real-time (streaming)

### Managing Conversations

- View all past conversations in the left sidebar
- Click a conversation to view its history
- Hover over a conversation and click the trash icon to delete it

### Logging Out

- Click the "Logout" button in the sidebar

## Project Structure

```
├── app/
│   ├── api/
│   │   ├── auth/              # Authentication endpoints
│   │   ├── chat/              # Chat AI endpoint
│   │   └── conversations/     # Conversation management
│   ├── auth/                  # Auth pages (login, register)
│   ├── chat/                  # Chat interface pages
│   ├── layout.tsx             # Root layout
│   ├── page.tsx               # Landing page
│   └── globals.css            # Global styles
├── components/
│   ├── chat-input.tsx         # Chat message input
│   ├── message.tsx            # Message display
│   └── sidebar.tsx            # Sidebar navigation
├── lib/
│   ├── auth.ts                # Auth utilities
│   ├── db/
│   │   ├── client.ts          # Database client
│   │   ├── schema.ts          # Database schema
│   │   └── migrate.ts         # Database migrations
│   └── hooks/
│       └── use-auth.ts        # Auth hook
├── middleware.ts              # Authentication middleware
└── package.json
```

## API Endpoints

### Authentication

- `POST /api/auth/register` - Create new account
- `POST /api/auth/login` - Login user
- `POST /api/auth/logout` - Logout user
- `GET /api/auth/me` - Get current user

### Chat

- `POST /api/chat` - Send message and get AI response (streaming)

### Conversations

- `GET /api/conversations` - Get all user conversations
- `POST /api/conversations` - Create new conversation
- `GET /api/conversations/[id]` - Get conversation with messages
- `DELETE /api/conversations/[id]` - Delete conversation

## Security Features

- Password hashing with bcrypt
- JWT-based authentication
- HTTP-only secure cookies
- CSRF protection via middleware
- SQL injection prevention with parameterized queries
- Input validation and sanitization

## Deployment

### Deploy to Vercel

1. Push your code to GitHub
2. Connect your repository to Vercel
3. Add environment variables in Vercel settings
4. Deploy!

```bash
# Or deploy directly from CLI
vercel
```

### Environment Variables on Vercel

Set these in your Vercel project settings:

- `DATABASE_URL`
- `BETTER_AUTH_SECRET`
- `OPENAI_API_KEY`

## Development

### Running Tests

```bash
pnpm lint
```

### Building for Production

```bash
pnpm build
pnpm start
```

## Troubleshooting

### Database Connection Error

- Ensure PostgreSQL is running
- Check `DATABASE_URL` is correct
- Verify database exists

### Authentication Issues

- Clear cookies and localStorage
- Regenerate `BETTER_AUTH_SECRET`
- Check auth token expiration

### OpenAI API Errors

- Verify `OPENAI_API_KEY` is correct
- Check OpenAI account has available credits
- Ensure GPT-4 model access is enabled

## Performance Optimization

- Server-side rendering for faster initial load
- Client-side caching with SWR
- Database query optimization with indexes
- Streaming responses for real-time feedback
- Code splitting and lazy loading

## Future Enhancements

- User profile customization
- Conversation sharing and collaboration
- File upload and analysis
- Code syntax highlighting
- Markdown rendering
- Message editing and regeneration
- Custom AI model selection
- Usage analytics and statistics

## License

MIT

## Support

For issues or questions, please open an issue on GitHub or contact support.

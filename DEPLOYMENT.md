# Deployment Guide

Complete instructions for deploying your AI Bot to production.

## Prerequisites

- GitHub account
- Vercel account (free)
- PostgreSQL database (cloud or local)
- OpenAI API key

## Option 1: Deploy to Vercel (Recommended)

Vercel is the best choice for Next.js applications and offers seamless integration.

### Step 1: Push to GitHub

```bash
git init
git add .
git commit -m "Initial commit: AI Bot ChatGPT-like application"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/ai-bot.git
git push -u origin main
```

### Step 2: Connect to Vercel

1. Go to [vercel.com](https://vercel.com)
2. Click "New Project"
3. Select "Import Git Repository"
4. Choose your `ai-bot` repository
5. Click "Import"

### Step 3: Configure Environment Variables

In Vercel Dashboard:

1. Go to Settings > Environment Variables
2. Add the following variables:

```
DATABASE_URL = postgresql://user:password@host:5432/ai_bot
BETTER_AUTH_SECRET = (your generated secret)
OPENAI_API_KEY = sk-your-key-here
NODE_ENV = production
```

### Step 4: Deploy

Click the "Deploy" button. Vercel will automatically:
- Install dependencies
- Build your Next.js app
- Deploy to production
- Set up automatic CI/CD

Your app will be live at `your-project.vercel.app`

## Option 2: Deploy to AWS

### Using Elastic Beanstalk

1. Install AWS CLI: `aws configure`
2. Create EB application:
   ```bash
   eb create ai-bot-env
   eb setenv DATABASE_URL=... BETTER_AUTH_SECRET=... OPENAI_API_KEY=...
   eb deploy
   ```

### Using EC2

1. Launch Ubuntu 22.04 instance
2. Install Node.js: `curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash - && sudo apt-get install -y nodejs`
3. Install PostgreSQL client
4. Clone repository
5. Install dependencies: `pnpm install`
6. Build: `pnpm build`
7. Start: `pnpm start`
8. Set up Nginx as reverse proxy

## Option 3: Deploy to Docker

### Create Dockerfile

```dockerfile
FROM node:18-alpine

WORKDIR /app

COPY pnpm-lock.yaml ./
RUN npm install -g pnpm
RUN pnpm install --frozen-lockfile

COPY . .
RUN pnpm build

EXPOSE 3000

CMD ["pnpm", "start"]
```

### Build and Run

```bash
docker build -t ai-bot .
docker run -p 3000:3000 \
  -e DATABASE_URL=... \
  -e BETTER_AUTH_SECRET=... \
  -e OPENAI_API_KEY=... \
  ai-bot
```

### Deploy to Docker Hub

```bash
docker tag ai-bot YOUR_USERNAME/ai-bot
docker push YOUR_USERNAME/ai-bot
```

## Database Setup

### Option A: Neon (Recommended)

Free PostgreSQL hosting with generous limits.

1. Go to [neon.tech](https://neon.tech)
2. Create account
3. Create project
4. Copy connection string
5. Use as `DATABASE_URL`

Benefits:
- Free tier: 3 projects, 5GB storage
- Automatic backups
- Serverless scaling
- No credit card required

### Option B: Supabase

PostgreSQL + more features like Auth, Storage.

1. Go to [supabase.com](https://supabase.com)
2. Create project
3. Get connection string from settings
4. Use as `DATABASE_URL`

### Option C: Self-Hosted PostgreSQL

For production, consider AWS RDS, DigitalOcean, or managed services.

## SSL/HTTPS Certificate

### On Vercel
Automatic - included with deployment

### On AWS/Self-hosted
Use Let's Encrypt with Certbot:

```bash
sudo apt-get install certbot python3-certbot-nginx
sudo certbot certonly --standalone -d yourdomain.com
sudo certbot renew --dry-run
```

## Environment Variables Checklist

Before deploying, ensure you have:

- [ ] `DATABASE_URL` - PostgreSQL connection string
- [ ] `BETTER_AUTH_SECRET` - Generated with `openssl rand -base64 32`
- [ ] `OPENAI_API_KEY` - From platform.openai.com
- [ ] `NODE_ENV` - Set to `production`

## Performance Optimization

### Database Indexes

Indexes are created automatically by migrations. To verify:

```sql
SELECT * FROM information_schema.statistics 
WHERE table_name = 'conversations';
```

### Caching

Update `next.config.mjs` for better caching:

```javascript
export default {
  // ... other config
  headers: async () => [
    {
      source: '/api/:path*',
      headers: [
        {
          key: 'Cache-Control',
          value: 'no-store, must-revalidate'
        }
      ]
    }
  ]
}
```

### CDN Configuration

For static assets, use CDN:

1. Store images in Vercel Blob or AWS S3
2. Configure CloudFront/Cloudflare in front
3. Set long cache headers

## Monitoring & Logging

### Vercel Analytics

Automatically enabled. View at Vercel Dashboard.

### Error Tracking

Add Sentry for production errors:

```bash
pnpm add @sentry/nextjs
```

Configure in `next.config.mjs`:

```javascript
import * as Sentry from "@sentry/nextjs";

export default Sentry.withSentryConfig({
  // ... config
}, {
  org: "your-org",
  project: "your-project",
});
```

### Logging

Environment logs available at:
- **Vercel**: Dashboard > Deployments > Logs
- **AWS**: CloudWatch
- **Docker**: `docker logs <container-id>`

## Updating & Maintenance

### Update Dependencies

```bash
pnpm update
pnpm audit fix
```

### Database Migrations

Migrations run automatically on startup. For manual migration:

```bash
ts-node lib/db/migrate.ts
```

### Rolling Back

On Vercel:
1. Go to Deployments
2. Click previous deployment
3. Click "Redeploy"

## Custom Domain

### On Vercel

1. Dashboard > Settings > Domains
2. Add your domain
3. Update DNS records as shown
4. Wait for verification

### On AWS/Self-hosted

1. Purchase domain (Route 53, GoDaddy, etc.)
2. Update DNS to point to server
3. Set up SSL certificate

## Troubleshooting

### Database Connection Error

```
Error: Failed to connect to database
```

Solution:
- Check `DATABASE_URL` format
- Verify database is running
- Check firewall rules allow connection

### OpenAI API Error

```
Error: Unauthorized - Invalid API Key
```

Solution:
- Verify `OPENAI_API_KEY` is correct
- Check account has credits
- Ensure GPT-4 access is enabled

### Out of Memory

Solution:
- Upgrade instance size
- Enable Node.js memory optimization
- Clear old conversation data

## Security Hardening

### Enable HTTPS Only

```javascript
// next.config.mjs
const securityHeaders = [
  {
    key: 'Strict-Transport-Security',
    value: 'max-age=63072000; includeSubDomains; preload'
  }
];
```

### Rate Limiting

Add rate limiting middleware:

```bash
pnpm add ratelimit
```

### CORS

Configure CORS properly:

```javascript
headers: {
  'Access-Control-Allow-Origin': 'https://yourdomain.com'
}
```

## Support

- Vercel Support: https://vercel.com/help
- Next.js Docs: https://nextjs.org/docs
- OpenAI API Docs: https://platform.openai.com/docs
- PostgreSQL Docs: https://www.postgresql.org/docs/

## Success Checklist

After deployment, verify:

- [ ] Landing page loads at custom domain
- [ ] Sign up creates new user
- [ ] Login works and redirects to chat
- [ ] Chat sends messages to AI
- [ ] Messages are saved in database
- [ ] Conversation history displays
- [ ] Logout clears session
- [ ] Error handling works
- [ ] Performance is acceptable (< 2s load time)
- [ ] HTTPS certificate is valid

Congratulations! Your AI Bot is live! 🎉

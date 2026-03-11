# EmpathLink Setup and Installation Guide

## Table of Contents
1. [Prerequisites](#prerequisites)
2. [Backend Setup](#backend-setup)
3. [Frontend Setup](#frontend-setup)
4. [Supabase Configuration](#supabase-configuration)
5. [Google OAuth Setup](#google-oauth-setup)
6. [Database Initialization](#database-initialization)
7. [Running the Application](#running-the-application)
8. [Environment Variables](#environment-variables)

## Prerequisites

### Required Tools
- **Python 3.9+** - For backend
- **Node.js 18+** - For frontend
- **PostgreSQL 12+** or Supabase account (cloud hosted)
- **Git** - Version control
- **Docker** (optional) - For containerization

### Installation

#### macOS
```bash
# Using Homebrew
brew install python@3.11 node
```

#### Ubuntu/Debian
```bash
sudo apt update
sudo apt install python3.11 python3.11-venv nodejs npm
```

#### Windows
Download and install from:
- Python: https://www.python.org/downloads/
- Node.js: https://nodejs.org/

## Backend Setup

### Step 1: Create Python Virtual Environment

```bash
cd backend
python3.11 -m venv venv

# Activate virtual environment
# On macOS/Linux:
source venv/bin/activate

# On Windows:
venv\Scripts\activate
```

### Step 2: Install Python Dependencies

```bash
pip install -r requirements.txt
```

### Step 3: Configure Environment Variables

```bash
cp .env.example .env
# Edit .env with your Supabase and Google OAuth credentials
```

Required environment variables:
```
SUPABASE_URL=your_supabase_url
SUPABASE_ANON_KEY=your_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key
GOOGLE_OAUTH_CLIENT_ID=your_client_id
GOOGLE_OAUTH_CLIENT_SECRET=your_client_secret
JWT_SECRET_KEY=your_jwt_secret
```

### Step 4: Run Migrations

```bash
# Execute SQL migrations in Supabase SQL editor
# 1. Go to Supabase dashboard
# 2. Navigate to SQL Editor
# 3. Create a new query
# 4. Copy and paste content from backend/migrations/003_complete_schema_with_rls.sql
# 5. Run the query
```

## Frontend Setup

### Step 1: Install Dependencies

```bash
cd frontend
npm install
```

### Step 2: Configure Environment Variables

```bash
cp .env.example .env.local

# Edit .env.local with your Supabase and Google OAuth credentials
```

Required environment variables:
```
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_ANON_KEY=your_anon_key
VITE_GOOGLE_CLIENT_ID=your_google_client_id
VITE_API_BASE_URL=http://localhost:8000/api/v1
```

### Step 3: Install Additional Frontend Dependencies

The frontend is already set up with Tailwind CSS, React Router, Redux Toolkit, and Supabase JS client. Additional dependencies may be needed for specific features:

```bash
# Already included in package.json:
# - @supabase/supabase-js - Supabase JavaScript client
# - @reduxjs/toolkit - Redux state management
# - react-router-dom - Client-side routing
# - axios - HTTP client
# - lucide-react - Icon library
# - framer-motion - Animation library
# - Tailwind CSS - Styling framework
```

## Supabase Configuration

### Step 1: Create Supabase Project

1. Go to https://supabase.com
2. Click "Sign Up" and create an account
3. Create a new project (Select PostgreSQL)
4. Wait for initialization (2-3 minutes)
5. Copy your project URL and API keys

### Step 2: API Keys

In Supabase Dashboard, go to **Settings > API**:
- `SUPABASE_URL` - Project URL
- `SUPABASE_ANON_KEY` - Anonymous API Key (for client)
- `SUPABASE_SERVICE_ROLE_KEY` - Service Role Key (for server only)

### Step 3: Configure Auth

In Supabase Dashboard:

1. **Enable Google OAuth:**
   - Go to **Authentication > Providers**
   - Click on "Google"
   - Enable it
   - Add your Google OAuth credentials
   - Set redirect URL: `https://your-project.supabase.co/auth/v1/callback`

2. **Email Configuration:**
   - Go to **Authentication > Email**
   - Configure SMTP (optional, Supabase provides default)
   - Enable email confirmation

3. **Security Settings:**
   - Go to **Authentication > User Management**
   - Enable email confirmation
   - Set session expiry: 1 hour
   - Enable logout on password change

### Step 4: Create Storage Buckets

In Supabase Dashboard, go to **Storage > Buckets**:

Create three buckets:
```
1. public-media (Public)
   - For feed images and videos
   - CORS: *

2. private-media (Private)
   - For DM attachments
   - CORS: Your frontend URLs only

3. ephemeral-recordings (Private)
   - For listening circle recordings
   - Set lifecycle policy: Auto-delete after 72 hours
```

## Google OAuth Setup

### Step 1: Create Google Cloud Project

1. Go to https://console.cloud.google.com
2. Click **Create Project**
3. Fill in project name and organization
4. Click **Create**

### Step 2: Configure OAuth Consent Screen

1. In Google Cloud Console, go to **APIs & Services > OAuth consent screen**
2. Select **External** and click **Create**
3. Fill in:
   - **App name**: EmpathLink
   - **User support email**: your-email@example.com
   - **Developer contact**: your-email@example.com
4. Click **Save and Continue**
5. On **Scopes**, add:
   - `email`
   - `profile`
6. Click **Save and Continue**
7. On **Test users**, add your development email
8. Click **Save and Continue**

### Step 3: Create OAuth Credential

1. Go to **APIs & Services > Credentials**
2. Click **Create Credentials > OAuth Client ID**
3. Select **Web application**
4. Name it: "EmpathLink Development"
5. **Authorized JavaScript origins**:
   ```
   http://localhost:5173
   http://localhost:3000
   ```
6. **Authorized redirect URIs**:
   ```
   http://localhost:5173/auth/callback
   http://localhost:3000/auth/callback
   https://your-project.supabase.co/auth/v1/callback
   ```
7. Copy your **Client ID** and **Client Secret**

### Step 4: Update Environment Variables

Update both backend and frontend .env files with:
```
GOOGLE_OAUTH_CLIENT_ID=YOUR_CLIENT_ID.apps.googleusercontent.com
GOOGLE_OAUTH_CLIENT_SECRET=YOUR_CLIENT_SECRET
```

## Database Initialization

### Step 1: Execute Migrations

```bash
# Option 1: Using Supabase Dashboard (Recommended for first time)
# 1. Go to Supabase Dashboard > SQL Editor
# 2. Click "New Query"
# 3. Copy content from backend/migrations/003_complete_schema_with_rls.sql
# 4. Click "Run"

# Option 2: Using psql (if you have PostgreSQL installed)
psql -h your-supabase-host -U postgres -d postgres -f backend/migrations/003_complete_schema_with_rls.sql
```

### Step 2: Verify Schema

In Supabase Dashboard, go to **SQL Editor** and run:

```sql
-- Verify tables exist
SELECT table_name FROM information_schema.tables 
WHERE table_schema = 'public' 
ORDER BY table_name;

-- Verify RLS is enabled
SELECT tablename FROM pg_tables 
WHERE schemaname = 'public';
```

### Step 3: Create Sample Data (Optional)

```sql
-- Create test user
INSERT INTO users (auth_uid, display_name, email_hash, locale, roles)
VALUES (
  'test-user-123',
  'Test User',
  'hash',
  'en',
  ARRAY['user']
);

-- Create test profile
INSERT INTO profiles (user_id, bio, languages)
SELECT id, 'Test user profile', ARRAY['en']
FROM users WHERE auth_uid = 'test-user-123';
```

## Running the Application

### Backend

```bash
cd backend

# Activate virtual environment
source venv/bin/activate  # On macOS/Linux

# Run development server
python -m uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

The API will be available at: http://localhost:8000

API Documentation: http://localhost:8000/api/docs

### Frontend

```bash
cd frontend

# Install dependencies if not done
npm install

# Run development server
npm run dev
```

The frontend will be available at: http://localhost:5173

### Both (Using run-dev.sh)

```bash
# From project root
bash run-dev.sh
```

This starts both backend and frontend in parallel.

## Environment Variables

### Backend (.env)

```ini
# Supabase
SUPABASE_URL=https://your-project.supabase.co
SUPABASE_ANON_KEY=eyJhbGc...
SUPABASE_SERVICE_ROLE_KEY=eyJhbGc...

# OAuth
GOOGLE_OAUTH_CLIENT_ID=your-id.apps.googleusercontent.com
GOOGLE_OAUTH_CLIENT_SECRET=your-secret
GOOGLE_OAUTH_REDIRECT_URI=http://localhost:3000/auth/callback

# JWT
JWT_SECRET_KEY=your-secret-key
JWT_ALGORITHM=HS256
JWT_EXPIRATION_HOURS=24
REFRESH_TOKEN_EXPIRATION_DAYS=30

# CORS
CORS_ORIGINS=http://localhost:5173,http://localhost:3000

# Storage
STORAGE_BUCKET_PUBLIC=public-media
STORAGE_BUCKET_PRIVATE=private-media
STORAGE_BUCKET_EPHEMERAL=ephemeral-recordings

# Environment
ENVIRONMENT=development
```

### Frontend (.env.local)

```ini
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=eyJhbGc...
VITE_GOOGLE_CLIENT_ID=your-id.apps.googleusercontent.com
VITE_API_BASE_URL=http://localhost:8000/api/v1
VITE_APP_ENVIRONMENT=development
```

## Troubleshooting

### Backend Issues

**Port already in use:**
```bash
# Change port
python -m uvicorn app.main:app --port 8001
```

**Database connection error:**
- Verify SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY
- Check if Supabase project is running
- Ensure database migration has run

**CORS errors:**
- Verify CORS_ORIGINS includes your frontend URL
- Update CORS_ORIGINS in .env if needed

### Frontend Issues

**Import errors:**
```bash
# Clear node_modules and reinstall
rm -rf node_modules
npm install
```

**Port already in use:**
```bash
# Vite will prompt to use next available port
# Or use: npm run dev -- --port 3000
```

**API connection errors:**
- Verify VITE_API_BASE_URL is correct
- Ensure backend is running
- Check browser console for CORS errors

## Production Deployment

### Backend (Example with Railway/Heroku)

```bash
# Create Procfile
echo "web: uvicorn app.main:app --host 0.0.0.0 --port $PORT" > Procfile

# Deploy
git push heroku main
```

### Frontend (Example with Vercel/Netlify)

```bash
# Build for production
npm run build

# Deploy (Vercel)
vercel deploy --prod

# Or deploy to Netlify
netlify deploy --prod --dir=dist
```

### Environment Variables in Production

Update all environment variables in your hosting platform's GUI:
- Set production URLs for Google OAuth redirect URIs
- Use production API URLs
- Rotate JWT_SECRET_KEY regularly
- Use strong, unique passwords

## Next Steps

1. **Customize Styling**: Modify Tailwind CSS configuration
2. **Add Features**: Implement DMs, Stories, Comments
3. **Integrate WebRTC**: Set up listening circle audio/video
4. **Configure Email**: Set up transactional emails in Supabase
5. **Add Analytics**: Integrate PostHog or Matomo
6. **Security Audit**: Regular penetration testing
7. **Scale Database**: Configure backups and monitoring

## Support

For issues:
1. Check the troubleshooting section
2. Review console logs (backend and browser)
3. Check Supabase status
4. Create an issue on GitHub

## Resources

- [Supabase Documentation](https://supabase.com/docs)
- [FastAPI Documentation](https://fastapi.tiangolo.com/)
- [React Documentation](https://react.dev)
- [Redux Toolkit](https://redux-toolkit.js.org/)
- [Tailwind CSS](https://tailwindcss.com/)

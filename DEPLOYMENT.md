# Deployment Guide

## Vercel Deployment

This guide covers deploying the Real Estate Buyer Portal to Vercel.

### Step 1: Deploy Backend First

The backend needs to be deployed to a service that supports Node.js/Express:

**Recommended options:**
- Railway (https://railway.app) - Free tier available
- Render (https://render.com) - Free tier available
- Heroku alternatives

**Using Railway:**
1. Go to https://railway.app
2. Click "Start a New Project"
3. Select "Deploy from GitHub"
4. Connect your GitHub account
5. Select the `real-estate` repository
6. Choose the `backend` root directory
7. Add environment variables if needed
8. Deploy
9. Copy the deployed backend URL (e.g., `https://api-xxx.railway.app`)

### Step 2: Update Frontend Environment

In `frontend/.env`:
```
VITE_API_URL=https://your-backend-url.railway.app
```

Also update in `frontend/src/pages/Dashboard.jsx` and `frontend/src/pages/Login.jsx` if they have hardcoded URLs.

### Step 3: Deploy Frontend to Vercel

**Option A: Using Vercel CLI**
```bash
# Install Vercel CLI
npm install -g vercel

# Navigate to project root
cd c:\Users\Rahul\Desktop\Real-estate

# Deploy
vercel
```

**Option B: Using GitHub Integration**
1. Go to https://vercel.com
2. Sign in with GitHub
3. Click "Add New Project"
4. Select the `real-estate` repository
5. Configure:
   - **Framework Preset**: Vite
   - **Root Directory**: `./frontend`
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
   - **Install Command**: `npm install`
6. Add environment variables:
   - `VITE_API_URL`: Your backend URL
7. Click "Deploy"

### Step 4: Configure CORS on Backend

Make sure your backend has CORS enabled for your Vercel frontend URL:

In `backend/index.js`:
```javascript
const cors = require('cors');
app.use(cors({
  origin: [
    'http://localhost:3001',
    'https://your-vercel-url.vercel.app'
  ],
  credentials: true
}));
```

### Step 5: Update API Calls (If Needed)

Check that all API calls use the environment variable:

In `frontend/src/pages/Login.jsx`:
```javascript
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000';

// Use API_URL in fetch calls:
const response = await fetch(`${API_URL}/auth/login`, { ... });
```

In `frontend/src/pages/Dashboard.jsx`:
```javascript
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000';

// Use API_URL in fetch calls:
const response = await fetch(`${API_URL}/favourites`, { ... });
```

## Deployment URLs

Once deployed, you'll have:
- **Frontend**: `https://your-project.vercel.app`
- **Backend**: `https://api-xxx.railway.app` (or similar)

## Local Development

To test locally with the deployed backend:

```bash
# Frontend
cd frontend
VITE_API_URL=https://your-backend-url npm run dev
```

## Troubleshooting

**CORS Errors**: Make sure backend is configured to accept requests from your Vercel URL

**404 on page refresh**: The `vercel.json` file handles this by routing all requests to `index.html`

**Environment variables not loading**: Check that they're set correctly in Vercel project settings

## Update Deployment After Changes

After making changes:
1. Push to GitHub: `git push origin main`
2. Vercel will auto-deploy on push
3. Railway/Render will auto-deploy on push (if configured)

## Rollback

If you need to rollback a deployment:
- In Vercel: Go to Deployments tab and click "Promote to Production"
- In Railway/Render: Use the deployment history

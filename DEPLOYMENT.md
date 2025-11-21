# Smart Waste Segregation Helper - Deployment Guide

## Deploy as Single Application on Render

### Prerequisites
1. Push your code to GitHub
2. Have a MongoDB Atlas account with connection string
3. Have a Render account

### Deployment Steps

1. **Go to Render Dashboard**
   - Click "New" → "Web Service"

2. **Connect Repository**
   - Connect your GitHub repository
   - Select the Smart_Waste repository

3. **Configure Web Service**
   
   **Basic Settings:**
   - **Name**: `smart-waste-app`
   - **Region**: Choose nearest region
   - **Branch**: `main` (or your default branch)
   - **Root Directory**: `backend`
   - **Environment**: `Node`
   
   **Build & Deploy:**
   - **Build Command**: 
     ```
     npm install && npm run build
     ```
   
   - **Start Command**: 
     ```
     npm start
     ```

4. **Add Environment Variables**
   
   Click "Advanced" → "Add Environment Variable":
   
   - **Key**: `MONGODB_URI`  
     **Value**: `mongodb+srv://reeshackoli_db_user:UeNwr414IEU9dhZx@cluster0.7jdwtwl.mongodb.net/?appName=Cluster0`
   
   - **Key**: `NODE_ENV`  
     **Value**: `production`
   
   - **Key**: `PORT`  
     **Value**: `10000` (or leave empty, Render assigns automatically)

5. **Create Web Service**
   - Click "Create Web Service"
   - Wait for the build and deployment to complete (5-10 minutes)

6. **Access Your App**
   - Your app will be available at: `https://smart-waste-app.onrender.com`
   - Both frontend and backend are served from the same URL

### How It Works

- The backend builds the React frontend during deployment
- Express serves the static React files in production
- API calls go to `/api/*` routes
- All other routes serve the React app
- Everything runs on one URL - no CORS issues!

### Testing After Deployment

1. Visit your Render URL
2. Check if the frontend loads with proper styling
3. Try searching for items (plastic bottle, banana peel, etc.)
4. Test adding/editing/deleting items

### Troubleshooting

**If build fails:**
- Check build logs in Render dashboard
- Ensure both backend and frontend package.json are correct
- Verify MongoDB connection string is valid

**If app loads but no styling:**
- Check if build created `frontend/dist` folder
- Verify `NODE_ENV=production` is set
- Check browser console for errors

**If API doesn't work:**
- Verify MongoDB Atlas IP whitelist includes `0.0.0.0/0`
- Check environment variables are set correctly
- Review logs in Render dashboard

### Local Testing (Combined)

To test the combined setup locally:

```powershell
# Build frontend
cd frontend
npm run build
cd ..

# Start backend (serves frontend)
cd backend
$env:NODE_ENV="production"
npm start
```

Visit http://localhost:5001 (or your PORT)

### Seed Database on Production

After deployment, you can seed the database:

1. Go to Render dashboard → Your service
2. Click "Shell" tab
3. Run: `node seedData.js`

Or create a one-time job in Render to run the seed script.

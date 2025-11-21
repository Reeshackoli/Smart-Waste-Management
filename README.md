# Smart Waste Segregation Helper

A full-stack web application to help users segregate waste into appropriate categories: Recyclable, Wet (Organic), and Dry waste.

## Features

- **Check Item Category**: Search for an item to find its waste category
- **Add New Items**: Add new waste items to the database
- **Manage Items**: View, edit, and delete items from the database
- Clean and minimal UI with color-coded categories:
  - 🟢 Green for Recyclable
  - 🟤 Brown for Wet/Organic waste
  - 🔵 Blue for Dry waste

## Tech Stack

### Frontend
- React 18 with Vite
- React Router for navigation
- Axios for API calls
- Pure CSS (no frameworks)

### Backend
- Node.js with Express
- MongoDB with Mongoose
- CORS enabled
- RESTful API

## Project Structure

```
Smart_Waste/
├── backend/
│   ├── models/
│   │   └── Item.js
│   ├── routes/
│   │   └── items.js
│   ├── .env
│   ├── .env.example
│   ├── server.js
│   ├── package.json
│   └── vercel.json
└── frontend/
    ├── src/
    │   ├── api/
    │   │   └── api.js
    │   ├── components/
    │   │   └── Navbar.jsx
    │   ├── pages/
    │   │   ├── Home.jsx
    │   │   ├── AddItem.jsx
    │   │   └── ItemsList.jsx
    │   ├── App.jsx
    │   ├── App.css
    │   └── main.jsx
    ├── .env
    ├── .env.example
    ├── index.html
    ├── vite.config.js
    └── package.json
```

## Local Development Setup

### Prerequisites
- Node.js (v16 or higher)
- MongoDB (local installation or MongoDB Atlas account)
- npm or yarn

### Backend Setup

1. Navigate to the backend directory:
   ```powershell
   cd backend
   ```

2. Install dependencies:
   ```powershell
   npm install
   ```

3. Create `.env` file (copy from `.env.example`):
   ```powershell
   cp .env.example .env
   ```

4. Update `.env` with your MongoDB connection string:
   ```
   MONGODB_URI=mongodb://localhost:27017/smart_waste
   PORT=5000
   ```
   
   For MongoDB Atlas, use:
   ```
   MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/smart_waste
   ```

5. Start the backend server:
   ```powershell
   npm run dev
   ```
   
   The backend will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to the frontend directory:
   ```powershell
   cd frontend
   ```

2. Install dependencies:
   ```powershell
   npm install
   ```

3. Create `.env` file (copy from `.env.example`):
   ```powershell
   cp .env.example .env
   ```

4. Update `.env` with your backend URL:
   ```
   VITE_API_URL=http://localhost:5000
   ```

5. Start the frontend development server:
   ```powershell
   npm run dev
   ```
   
   The frontend will run on `http://localhost:3000`

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/items` | Get all items |
| GET | `/api/items/:name` | Get item by name |
| POST | `/api/items` | Add new item |
| PUT | `/api/items/:id` | Update item |
| DELETE | `/api/items/:id` | Delete item |

### Sample API Requests

**Add Item:**
```json
POST /api/items
{
  "name": "plastic bottle",
  "category": "recyclable"
}
```

**Check Item:**
```
GET /api/items/plastic%20bottle
```

## Deployment

### Backend Deployment (Render/Railway)

#### Render:
1. Create a new Web Service on [Render](https://render.com)
2. Connect your GitHub repository
3. Set the following:
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
   - **Environment Variables**:
     - `MONGODB_URI`: Your MongoDB Atlas connection string
     - `PORT`: 5000 (or leave default)
4. Deploy

#### Railway:
1. Create a new project on [Railway](https://railway.app)
2. Connect your GitHub repository
3. Add environment variables:
   - `MONGODB_URI`: Your MongoDB Atlas connection string
4. Deploy

### Frontend Deployment (Vercel/Netlify)

#### Vercel:
1. Install Vercel CLI:
   ```powershell
   npm install -g vercel
   ```

2. Navigate to frontend directory and deploy:
   ```powershell
   cd frontend
   vercel
   ```

3. Set environment variable in Vercel dashboard:
   - `VITE_API_URL`: Your deployed backend URL

#### Netlify:
1. Build the frontend:
   ```powershell
   cd frontend
   npm run build
   ```

2. Deploy the `dist` folder to Netlify
3. Set environment variable in Netlify dashboard:
   - `VITE_API_URL`: Your deployed backend URL

### MongoDB Atlas Setup

1. Create a free account at [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a new cluster
3. Create a database user
4. Whitelist IP addresses (use `0.0.0.0/0` for all IPs in development)
5. Get your connection string and update the `.env` file

## Usage

1. **Check Waste Category**:
   - Go to the home page
   - Enter an item name (e.g., "plastic bottle")
   - Click "Check Category"
   - View the result in a color-coded box

2. **Add New Item**:
   - Click "Add Item" in the navigation
   - Enter item name
   - Select category (Recyclable, Wet, or Dry)
   - Click "Add Item"

3. **Manage Items**:
   - Click "Items List" in the navigation
   - View all items in a table
   - Edit or delete items as needed

## Sample Data

You can add these items to get started:

| Item | Category |
|------|----------|
| plastic bottle | recyclable |
| newspaper | recyclable |
| glass jar | recyclable |
| banana peel | wet |
| vegetable scraps | wet |
| food waste | wet |
| paper towel | dry |
| styrofoam | dry |
| broken ceramics | dry |

## Troubleshooting

**MongoDB Connection Error:**
- Verify your MongoDB URI is correct
- Check if MongoDB is running (for local setup)
- Ensure IP is whitelisted in MongoDB Atlas

**CORS Error:**
- Verify backend URL in frontend `.env`
- Check if CORS is enabled in backend

**Port Already in Use:**
- Change the port in `.env` files
- Kill the process using the port

## License

MIT License - Feel free to use this project for learning and development.

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

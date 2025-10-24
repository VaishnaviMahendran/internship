# How to Run the Task Management Application

This guide provides step-by-step instructions to run both the backend and frontend of the Task Management Application.

## 📋 Table of Contents
1. [Prerequisites](#prerequisites)
2. [MongoDB Setup](#mongodb-setup)
3. [Running the Backend](#running-the-backend)
4. [Running the Frontend](#running-the-frontend)
5. [Accessing the Application](#accessing-the-application)
6. [Stopping the Application](#stopping-the-application)
7. [Running in Production](#running-in-production)

---

## Prerequisites

Ensure you have the following installed:

### Required Software
- **Node.js** (v14 or higher)
  - Check: `node --version`
  - Download: https://nodejs.org/

- **npm** (comes with Node.js)
  - Check: `npm --version`

- **MongoDB** (v4.4 or higher)
  - Check: `mongosh` or `mongo`
  - Download: https://www.mongodb.com/try/download/community
  - See [MONGODB_SETUP.md](./MONGODB_SETUP.md) for detailed installation

### Optional Tools
- **MongoDB Compass** - GUI for MongoDB
- **Postman** - API testing
- **Git** - Version control

---

## MongoDB Setup

### Option 1: Local MongoDB (Recommended for Development)

#### Windows

1. **Start MongoDB Service:**
   ```powershell
   # If installed as a service
   net start MongoDB
   
   # Verify it's running
   sc query MongoDB
   ```

2. **Or run manually:**
   ```powershell
   # Create data directory if it doesn't exist
   mkdir C:\data\db
   
   # Start MongoDB
   mongod --dbpath="C:\data\db"
   ```

3. **Verify connection:**
   ```powershell
   # Open new terminal and connect
   mongosh
   ```

#### macOS

```bash
# Start MongoDB service
brew services start mongodb-community@7.0

# Verify it's running
brew services list | grep mongodb

# Connect to verify
mongosh
```

#### Linux

```bash
# Start MongoDB service
sudo systemctl start mongod

# Enable auto-start on boot
sudo systemctl enable mongod

# Check status
sudo systemctl status mongod

# Connect to verify
mongosh
```

### Option 2: MongoDB Atlas (Cloud)

1. Create account at https://www.mongodb.com/cloud/atlas
2. Create a free cluster
3. Create database user
4. Whitelist your IP (or use 0.0.0.0/0 for development)
5. Get connection string
6. Update `MONGODB_URI` in backend `.env` file

See [MONGODB_SETUP.md](./MONGODB_SETUP.md) for detailed Atlas setup.

---

## Running the Backend

### Step 1: Navigate to Backend Directory

```bash
cd backend
```

### Step 2: Install Dependencies (First Time Only)

```bash
npm install
```

This will install:
- express
- mongoose
- bcryptjs
- jsonwebtoken
- cors
- dotenv
- helmet
- morgan
- express-rate-limit
- nodemon (dev dependency)

### Step 3: Configure Environment Variables

The `.env` file should already exist with default values:

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/taskmanagement
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production_12345
JWT_EXPIRE=7d
NODE_ENV=development
CLIENT_URL=http://localhost:5173
```

**For MongoDB Atlas**, update `MONGODB_URI`:
```env
MONGODB_URI=mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/taskmanagement?retryWrites=true&w=majority
```

### Step 4: Start the Backend Server

**Development Mode (with auto-restart):**
```bash
npm run dev
```

**Production Mode:**
```bash
npm start
```

### Step 5: Verify Backend is Running

You should see output like:
```
[nodemon] starting `node server.js`
MongoDB connected successfully
Database: taskmanagement
Server running on port 5000
Environment: development
```

**Test the health endpoint:**
```bash
# In a new terminal
curl http://localhost:5000/api/health
```

Expected response:
```json
{
  "status": "OK",
  "message": "Server is running",
  "timestamp": "2024-01-01T00:00:00.000Z"
}
```

---

## Running the Frontend

### Step 1: Open New Terminal

**Important:** Keep the backend terminal running and open a NEW terminal window.

### Step 2: Navigate to Frontend Directory

```bash
cd frontend
```

### Step 3: Install Dependencies (First Time Only)

```bash
npm install
```

This will install:
- react
- react-dom
- react-router-dom
- axios
- @heroicons/react
- tailwindcss
- vite
- And other dev dependencies

### Step 4: Configure Environment (Optional)

Create a `.env` file in the frontend directory if you need custom API URL:

```env
VITE_API_BASE_URL=http://localhost:5000/api
```

The default value works for local development.

### Step 5: Start the Frontend Development Server

```bash
npm run dev
```

### Step 6: Verify Frontend is Running

You should see output like:
```
VITE v4.x.x  ready in 500 ms

➜  Local:   http://localhost:5173/
➜  Network: use --host to expose
➜  press h to show help
```

---

## Accessing the Application

### 1. Open Your Browser

Navigate to: **http://localhost:5173**

### 2. Register a New Account

- Click **Sign up** or go to http://localhost:5173/register
- Fill in:
  - **Name**: Your full name
  - **Email**: Valid email address
  - **Password**: At least 6 characters
- Click **Create Account**

### 3. Login (if already registered)

- Go to http://localhost:5173/login
- Enter your email and password
- Click **Sign in**

### 4. Start Using the App

After login, you'll see the dashboard where you can:
- Create new tasks
- View all your tasks
- Edit tasks
- Delete tasks
- Mark tasks as complete
- Filter and sort tasks

---

## Stopping the Application

### Stop Frontend

In the frontend terminal:
- Press `Ctrl + C`
- Confirm with `Y` if prompted

### Stop Backend

In the backend terminal:
- Press `Ctrl + C`
- Confirm with `Y` if prompted

### Stop MongoDB (if running manually)

In the MongoDB terminal:
- Press `Ctrl + C`

**Or stop the service:**

**Windows:**
```powershell
net stop MongoDB
```

**macOS:**
```bash
brew services stop mongodb-community@7.0
```

**Linux:**
```bash
sudo systemctl stop mongod
```

---

## Running in Production

### Backend Production Setup

1. **Update Environment Variables:**
   ```env
   NODE_ENV=production
   MONGODB_URI=<your-production-mongodb-uri>
   JWT_SECRET=<strong-random-secret>
   CLIENT_URL=<your-frontend-production-url>
   ```

2. **Install Production Dependencies:**
   ```bash
   npm install --production
   ```

3. **Start with PM2 (Process Manager):**
   ```bash
   npm install -g pm2
   pm2 start server.js --name task-backend
   pm2 save
   pm2 startup
   ```

### Frontend Production Build

1. **Build the Frontend:**
   ```bash
   cd frontend
   npm run build
   ```

2. **Preview the Build:**
   ```bash
   npm run preview
   ```

3. **Deploy:**
   - The `dist` folder contains production-ready files
   - Deploy to Netlify, Vercel, or any static hosting
   - Or serve with nginx/Apache

### Deployment Options

**Backend:**
- Heroku
- Railway
- Render
- DigitalOcean
- AWS EC2
- Google Cloud

**Frontend:**
- Netlify (recommended)
- Vercel
- GitHub Pages
- Cloudflare Pages
- AWS S3 + CloudFront

**Database:**
- MongoDB Atlas (recommended)
- Self-hosted MongoDB
- AWS DocumentDB

---

## Quick Reference Commands

### Backend Commands
```bash
cd backend
npm install              # Install dependencies
npm run dev             # Start development server
npm start               # Start production server
```

### Frontend Commands
```bash
cd frontend
npm install              # Install dependencies
npm run dev             # Start development server
npm run build           # Build for production
npm run preview         # Preview production build
npm run lint            # Run ESLint
```

### MongoDB Commands
```bash
# Start MongoDB
mongod                  # Manual start
net start MongoDB       # Windows service
brew services start mongodb-community@7.0  # macOS
sudo systemctl start mongod                # Linux

# Connect to MongoDB
mongosh                 # MongoDB Shell
mongo                   # Legacy shell

# Stop MongoDB
net stop MongoDB        # Windows
brew services stop mongodb-community@7.0   # macOS
sudo systemctl stop mongod                 # Linux
```

---

## Troubleshooting

### Backend Won't Start

**Issue:** Port 5000 already in use
```bash
# Windows
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# macOS/Linux
lsof -i :5000
kill -9 <PID>
```

**Issue:** MongoDB connection error
- Ensure MongoDB is running: `mongosh`
- Check `MONGODB_URI` in `.env`
- Verify MongoDB service status

### Frontend Won't Start

**Issue:** Port 5173 already in use
- Vite will automatically use next available port
- Or kill the process using port 5173

**Issue:** API connection errors
- Ensure backend is running on port 5000
- Check browser console for CORS errors
- Verify `VITE_API_BASE_URL` if using custom .env

### Application Issues

**Issue:** Can't login/register
- Check backend console for errors
- Verify MongoDB is connected
- Clear browser localStorage: `localStorage.clear()`
- Check Network tab in browser DevTools

**Issue:** Tasks not loading
- Check if user is authenticated
- Verify JWT token in localStorage
- Check backend logs for errors
- Test API endpoints with curl or Postman

---

## Development Workflow

### Typical Development Session

1. **Start MongoDB:**
   ```bash
   # Windows
   net start MongoDB
   
   # macOS/Linux
   brew services start mongodb-community@7.0
   # or
   sudo systemctl start mongod
   ```

2. **Start Backend (Terminal 1):**
   ```bash
   cd backend
   npm run dev
   ```

3. **Start Frontend (Terminal 2):**
   ```bash
   cd frontend
   npm run dev
   ```

4. **Open Browser:**
   - Navigate to http://localhost:5173
   - Start developing!

5. **Make Changes:**
   - Backend: Files auto-reload with nodemon
   - Frontend: Hot Module Replacement (HMR) with Vite

6. **Test:**
   - Test in browser
   - Check console for errors
   - Use MongoDB Compass to view database

7. **Stop Everything:**
   - `Ctrl + C` in both terminals
   - Optionally stop MongoDB

---

## Additional Resources

- **Main Documentation:** [README.md](./README.md)
- **MongoDB Setup:** [MONGODB_SETUP.md](./MONGODB_SETUP.md)
- **Quick Start:** [QUICK_START.md](./QUICK_START.md)

---

## Support

If you encounter issues:

1. Check the [Troubleshooting](#troubleshooting) section above
2. Review the [README.md](./README.md) troubleshooting section
3. Check MongoDB connection with [MONGODB_SETUP.md](./MONGODB_SETUP.md)
4. Verify all prerequisites are installed
5. Check console logs for specific errors

---

**Happy Coding! 🚀**

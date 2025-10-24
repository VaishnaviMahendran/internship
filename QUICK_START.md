# Quick Start Guide

Get the Task Management Application running in 5 minutes!

## ⚡ Prerequisites Check

Before starting, verify you have:
- [ ] Node.js installed (v14+) - Run `node --version`
- [ ] MongoDB installed and running - Run `mongosh` or `mongo`
- [ ] npm installed - Run `npm --version`

## 🚀 Quick Setup (5 Steps)

### Step 1: Install MongoDB (if not installed)

**Windows:**
```powershell
# Download and install from: https://www.mongodb.com/try/download/community
# OR use Chocolatey:
choco install mongodb
```

**macOS:**
```bash
brew tap mongodb/brew
brew install mongodb-community@7.0
brew services start mongodb-community@7.0
```

**Linux (Ubuntu/Debian):**
```bash
sudo apt-get install -y mongodb-org
sudo systemctl start mongod
```

**Or use MongoDB Atlas (Cloud):**
- Sign up at https://www.mongodb.com/cloud/atlas
- Create a free cluster
- Get connection string
- See [MONGODB_SETUP.md](./MONGODB_SETUP.md) for details

### Step 2: Start MongoDB

**Windows:**
```powershell
net start MongoDB
# OR
mongod --dbpath="C:\data\db"
```

**macOS/Linux:**
```bash
# Already started if using brew/systemctl above
# OR manually:
mongod
```

### Step 3: Setup Backend

```bash
# Navigate to backend folder
cd backend

# Install dependencies
npm install

# Verify .env file exists with correct settings
# Default settings should work for local MongoDB

# Start backend server
npm run dev
```

You should see:
```
MongoDB connected successfully
Database: taskmanagement
Server running on port 5000
```

### Step 4: Setup Frontend

**Open a NEW terminal window:**

```bash
# Navigate to frontend folder
cd frontend

# Install dependencies
npm install

# Start frontend development server
npm run dev
```

You should see:
```
VITE v4.x.x  ready in xxx ms

➜  Local:   http://localhost:5173/
➜  Network: use --host to expose
```

### Step 5: Open Application

1. Open your browser
2. Go to: **http://localhost:5173**
3. Click **Sign up** to create an account
4. Start managing your tasks!

## ✅ Verification Checklist

- [ ] MongoDB is running (check with `mongosh` or MongoDB Compass)
- [ ] Backend server is running on port 5000
- [ ] Frontend dev server is running on port 5173
- [ ] Can access http://localhost:5173 in browser
- [ ] Can register a new user
- [ ] Can create a task

## 🎯 First Time Usage

### 1. Register Account
- Navigate to http://localhost:5173/register
- Enter your name, email, and password (min 6 characters)
- Click "Create Account"

### 2. Create Your First Task
- You'll be redirected to the dashboard
- Fill in the "Create New Task" form:
  - **Title**: e.g., "Complete project documentation"
  - **Description**: e.g., "Write comprehensive README and setup guides"
  - **Priority**: Choose Low, Medium, or High
  - **Due Date**: Select a date
- Click "Create Task"

### 3. Manage Tasks
- **Complete**: Click the circle icon ⭕
- **Edit**: Click the pencil icon ✏️
- **Delete**: Click the trash icon 🗑️
- **Expand**: Click the chevron icon to see full description

### 4. Filter & Sort
- Use dropdowns to filter by status or priority
- Sort by newest, oldest, due date, or priority

## 🔧 Default Configuration

### Backend (.env)
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/taskmanagement
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production_12345
JWT_EXPIRE=7d
NODE_ENV=development
CLIENT_URL=http://localhost:5173
```

### Frontend
- Runs on: http://localhost:5173
- API URL: http://localhost:5000/api

## 🐛 Common Quick Fixes

### MongoDB Not Running
```bash
# Windows
net start MongoDB

# macOS
brew services start mongodb-community@7.0

# Linux
sudo systemctl start mongod
```

### Port Already in Use

**Backend (Port 5000):**
```bash
# Windows
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# macOS/Linux
lsof -i :5000
kill -9 <PID>
```

**Frontend (Port 5173):**
- Vite will automatically use next available port
- Or change in `vite.config.js`

### Can't Login/Register
1. Check backend console for errors
2. Verify MongoDB is connected
3. Clear browser localStorage: `localStorage.clear()`
4. Try registering a new user

### CORS Errors
- Ensure both backend and frontend are running
- Check `CLIENT_URL` in backend `.env` matches frontend URL

## 📱 Test API Endpoints

### Health Check
```bash
curl http://localhost:5000/api/health
```

### Register User
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"Test User","email":"test@example.com","password":"password123"}'
```

### Login
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"password123"}'
```

## 🎨 What You'll See

### Login Page
- Beautiful gradient background (blue to indigo)
- Clean, modern form
- Smooth animations

### Register Page
- Gradient background (green to teal)
- Simple registration form
- Instant validation

### Dashboard
- Header with user info and logout button
- Task list with filtering and sorting
- Task creation form on the right
- Color-coded priority badges
- Responsive design

## 📚 Next Steps

1. ✅ Read the full [README.md](./README.md) for detailed information
2. ✅ Check [MONGODB_SETUP.md](./MONGODB_SETUP.md) for MongoDB details
3. ✅ Explore the codebase structure
4. ✅ Customize the design and features
5. ✅ Deploy to production (see deployment guides)

## 🆘 Need Help?

### Check Logs

**Backend:**
- Look at the terminal where `npm run dev` is running
- Check for MongoDB connection errors
- Verify port 5000 is available

**Frontend:**
- Look at browser console (F12)
- Check Network tab for API errors
- Verify API calls are going to correct URL

### Useful Commands

```bash
# Check Node.js version
node --version

# Check npm version
npm --version

# Check if MongoDB is running
mongosh
# or
mongo

# View MongoDB logs (Linux/macOS)
tail -f /var/log/mongodb/mongod.log

# Check running processes
# Windows
tasklist | findstr node
# macOS/Linux
ps aux | grep node
```

### Still Having Issues?

1. Check the [Troubleshooting section](./README.md#-troubleshooting) in README.md
2. Review [MONGODB_SETUP.md](./MONGODB_SETUP.md) for database issues
3. Ensure all prerequisites are installed
4. Try restarting both servers
5. Clear browser cache and localStorage

## 🎉 Success!

If you can:
- ✅ Register and login
- ✅ Create tasks
- ✅ Edit and delete tasks
- ✅ Filter and sort tasks

**Congratulations! Your Task Management App is running perfectly!**

---

**Happy Task Managing! 🚀**

For detailed documentation, see [README.md](./README.md)

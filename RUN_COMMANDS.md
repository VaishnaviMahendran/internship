# 🎯 Run Commands - Copy & Paste Guide

This is a simple copy-paste guide to run your Task Management Application.

---

## 🔴 STEP 1: Start MongoDB

### Windows (PowerShell)
```powershell
# Option A: If MongoDB is installed as a service
net start MongoDB

# Option B: If running manually
mongod --dbpath="C:\data\db"
```

### macOS (Terminal)
```bash
# Start MongoDB service
brew services start mongodb-community@7.0
```

### Linux (Terminal)
```bash
# Start MongoDB service
sudo systemctl start mongod
```

**✅ Verify MongoDB is running:**
```bash
mongosh
# You should see MongoDB shell prompt
# Type 'exit' to close
```

---

## 🟢 STEP 2: Start Backend Server

### Open Terminal/PowerShell #1

```bash
# Navigate to backend folder
cd backend

# Install dependencies (FIRST TIME ONLY)
npm install

# Start development server
npm run dev
```

**✅ You should see:**
```
MongoDB connected successfully
Database: taskmanagement
Server running on port 5000
Environment: development
```

**Keep this terminal open!**

---

## 🔵 STEP 3: Start Frontend Server

### Open NEW Terminal/PowerShell #2

```bash
# Navigate to frontend folder
cd frontend

# Install dependencies (FIRST TIME ONLY)
npm install

# Start development server
npm run dev
```

**✅ You should see:**
```
VITE v4.x.x  ready in xxx ms

➜  Local:   http://localhost:5173/
```

**Keep this terminal open!**

---

## 🌐 STEP 4: Open Browser

**Navigate to:** http://localhost:5173

---

## 🎉 That's It!

You now have:
- ✅ MongoDB running on port 27017
- ✅ Backend API running on port 5000
- ✅ Frontend app running on port 5173

---

## 🛑 To Stop Everything

### Stop Frontend (Terminal #2)
```
Press: Ctrl + C
```

### Stop Backend (Terminal #1)
```
Press: Ctrl + C
```

### Stop MongoDB (Optional)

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

## 🔄 To Restart

Just repeat STEP 1, 2, and 3 above!

---

## 🧪 Quick Test Commands

### Test Backend Health
```bash
curl http://localhost:5000/api/health
```

### Test MongoDB Connection
```bash
mongosh
use taskmanagement
show collections
exit
```

### Check Running Processes

**Windows:**
```powershell
# Check if Node.js is running
tasklist | findstr node

# Check if MongoDB is running
sc query MongoDB
```

**macOS/Linux:**
```bash
# Check if Node.js is running
ps aux | grep node

# Check if MongoDB is running
ps aux | grep mongod
```

---

## 📝 Environment Variables Quick Reference

### Backend (.env)
Located at: `backend/.env`

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/taskmanagement
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production_12345
JWT_EXPIRE=7d
NODE_ENV=development
CLIENT_URL=http://localhost:5173
```

### Frontend (.env) - Optional
Located at: `frontend/.env`

```env
VITE_API_BASE_URL=http://localhost:5000/api
```

---

## 🚨 Common Issues & Quick Fixes

### Issue: "Port 5000 is already in use"

**Windows:**
```powershell
netstat -ano | findstr :5000
taskkill /PID <PID_NUMBER> /F
```

**macOS/Linux:**
```bash
lsof -i :5000
kill -9 <PID_NUMBER>
```

### Issue: "MongoDB connection error"

**Check if MongoDB is running:**
```bash
mongosh
```

**If not running, start it:**
```bash
# Windows
net start MongoDB

# macOS
brew services start mongodb-community@7.0

# Linux
sudo systemctl start mongod
```

### Issue: "Cannot find module"

**Solution:**
```bash
# In backend folder
cd backend
rm -rf node_modules
npm install

# In frontend folder
cd frontend
rm -rf node_modules
npm install
```

### Issue: "CORS error" in browser

**Solution:**
1. Make sure backend is running
2. Check `CLIENT_URL` in backend `.env` matches frontend URL
3. Restart backend server

### Issue: Can't login/register

**Solution:**
```bash
# Clear browser storage
# Open browser console (F12) and run:
localStorage.clear()

# Then refresh page
```

---

## 📚 Need More Help?

- **Quick Start:** [QUICK_START.md](./QUICK_START.md)
- **Detailed Guide:** [HOW_TO_RUN.md](./HOW_TO_RUN.md)
- **MongoDB Setup:** [MONGODB_SETUP.md](./MONGODB_SETUP.md)
- **Full Documentation:** [README.md](./README.md)

---

## 🎯 First Time User Flow

1. **Start all servers** (Steps 1-3 above)
2. **Open browser** → http://localhost:5173
3. **Click "Sign up"** → Create account
4. **You'll be redirected** to dashboard
5. **Create your first task** using the form on the right
6. **Start managing tasks!**

---

**Happy Task Managing! 🚀**

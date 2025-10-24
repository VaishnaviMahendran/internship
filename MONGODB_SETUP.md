# MongoDB Setup Guide

This guide will help you set up MongoDB for the Task Management Application on Windows, macOS, and Linux.

## Table of Contents
- [Windows Setup](#windows-setup)
- [macOS Setup](#macos-setup)
- [Linux Setup](#linux-setup)
- [MongoDB Atlas (Cloud)](#mongodb-atlas-cloud)
- [Verification](#verification)
- [Common Issues](#common-issues)

---

## Windows Setup

### Method 1: MongoDB Community Edition (Recommended)

#### Step 1: Download MongoDB

1. Visit [MongoDB Download Center](https://www.mongodb.com/try/download/community)
2. Select:
   - **Version**: Latest (e.g., 7.0.x)
   - **Platform**: Windows
   - **Package**: MSI
3. Click **Download**

#### Step 2: Install MongoDB

1. Run the downloaded `.msi` file
2. Choose **Complete** installation
3. **Install MongoDB as a Service** (recommended)
   - Check "Install MongoDB as a Service"
   - Service Name: `MongoDB`
   - Data Directory: `C:\Program Files\MongoDB\Server\<version>\data`
   - Log Directory: `C:\Program Files\MongoDB\Server\<version>\log`
4. **Install MongoDB Compass** (optional GUI tool)
5. Click **Install**

#### Step 3: Add MongoDB to PATH (if not automatic)

1. Open **Environment Variables**:
   - Right-click **This PC** → **Properties**
   - Click **Advanced system settings**
   - Click **Environment Variables**
2. Under **System Variables**, find **Path**
3. Click **Edit** → **New**
4. Add: `C:\Program Files\MongoDB\Server\<version>\bin`
5. Click **OK** on all windows

#### Step 4: Create Data Directory (if not created)

```powershell
# Open PowerShell as Administrator
mkdir C:\data\db
```

#### Step 5: Start MongoDB

**If installed as a service:**
```powershell
# Start the service
net start MongoDB

# Check status
sc query MongoDB
```

**If NOT installed as a service:**
```powershell
# Start MongoDB manually
mongod --dbpath="C:\data\db"
```

### Method 2: Using Chocolatey

```powershell
# Install Chocolatey first (if not installed)
# Then install MongoDB
choco install mongodb

# Start MongoDB
mongod --dbpath="C:\data\db"
```

---

## macOS Setup

### Method 1: Using Homebrew (Recommended)

#### Step 1: Install Homebrew (if not installed)

```bash
/bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"
```

#### Step 2: Install MongoDB

```bash
# Tap the MongoDB Homebrew Tap
brew tap mongodb/brew

# Install MongoDB Community Edition
brew install mongodb-community@7.0
```

#### Step 3: Start MongoDB

```bash
# Start MongoDB as a service
brew services start mongodb-community@7.0

# OR run MongoDB manually
mongod --config /usr/local/etc/mongod.conf
```

#### Step 4: Verify Installation

```bash
# Check if MongoDB is running
brew services list | grep mongodb

# Connect to MongoDB
mongosh
```

### Method 2: Manual Installation

1. Download from [MongoDB Download Center](https://www.mongodb.com/try/download/community)
2. Extract the archive
3. Move to `/usr/local/mongodb`
4. Add to PATH in `~/.zshrc` or `~/.bash_profile`:
   ```bash
   export PATH="/usr/local/mongodb/bin:$PATH"
   ```
5. Create data directory:
   ```bash
   sudo mkdir -p /usr/local/var/mongodb
   sudo mkdir -p /usr/local/var/log/mongodb
   sudo chown -R $(whoami) /usr/local/var/mongodb
   sudo chown -R $(whoami) /usr/local/var/log/mongodb
   ```
6. Start MongoDB:
   ```bash
   mongod --dbpath /usr/local/var/mongodb
   ```

---

## Linux Setup

### Ubuntu/Debian

#### Step 1: Import MongoDB GPG Key

```bash
curl -fsSL https://www.mongodb.org/static/pgp/server-7.0.asc | \
   sudo gpg -o /usr/share/keyrings/mongodb-server-7.0.gpg --dearmor
```

#### Step 2: Add MongoDB Repository

```bash
echo "deb [ arch=amd64,arm64 signed-by=/usr/share/keyrings/mongodb-server-7.0.gpg ] https://repo.mongodb.org/apt/ubuntu jammy/mongodb-org/7.0 multiverse" | \
   sudo tee /etc/apt/sources.list.d/mongodb-org-7.0.list
```

#### Step 3: Install MongoDB

```bash
sudo apt-get update
sudo apt-get install -y mongodb-org
```

#### Step 4: Start MongoDB

```bash
# Start MongoDB service
sudo systemctl start mongod

# Enable MongoDB to start on boot
sudo systemctl enable mongod

# Check status
sudo systemctl status mongod
```

### CentOS/RHEL/Fedora

#### Step 1: Create Repository File

```bash
sudo nano /etc/yum.repos.d/mongodb-org-7.0.repo
```

Add the following:
```
[mongodb-org-7.0]
name=MongoDB Repository
baseurl=https://repo.mongodb.org/yum/redhat/$releasever/mongodb-org/7.0/x86_64/
gpgcheck=1
enabled=1
gpgkey=https://www.mongodb.org/static/pgp/server-7.0.asc
```

#### Step 2: Install MongoDB

```bash
sudo yum install -y mongodb-org
```

#### Step 3: Start MongoDB

```bash
sudo systemctl start mongod
sudo systemctl enable mongod
sudo systemctl status mongod
```

---

## MongoDB Atlas (Cloud)

MongoDB Atlas is a cloud-hosted MongoDB service (free tier available).

### Step 1: Create Account

1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas/register)
2. Sign up for a free account
3. Verify your email

### Step 2: Create a Cluster

1. Click **Build a Database**
2. Choose **FREE** tier (M0 Sandbox)
3. Select a cloud provider and region
4. Click **Create Cluster**

### Step 3: Create Database User

1. Go to **Database Access** (left sidebar)
2. Click **Add New Database User**
3. Choose **Password** authentication
4. Set username and password (save these!)
5. Set **Database User Privileges** to **Read and write to any database**
6. Click **Add User**

### Step 4: Whitelist IP Address

1. Go to **Network Access** (left sidebar)
2. Click **Add IP Address**
3. Click **Allow Access from Anywhere** (for development)
   - Or add your specific IP
4. Click **Confirm**

### Step 5: Get Connection String

1. Go to **Database** (left sidebar)
2. Click **Connect** on your cluster
3. Choose **Connect your application**
4. Copy the connection string
5. Replace `<password>` with your database user password

Example:
```
mongodb+srv://username:<password>@cluster0.xxxxx.mongodb.net/taskmanagement?retryWrites=true&w=majority
```

### Step 6: Update Backend .env

```env
MONGODB_URI=mongodb+srv://username:yourpassword@cluster0.xxxxx.mongodb.net/taskmanagement?retryWrites=true&w=majority
```

---

## Verification

### Test MongoDB Connection

#### Using MongoDB Shell (mongosh)

```bash
# Connect to local MongoDB
mongosh

# Or connect to Atlas
mongosh "mongodb+srv://cluster0.xxxxx.mongodb.net/taskmanagement" --username youruser
```

#### Test Commands

```javascript
// Show databases
show dbs

// Create/switch to taskmanagement database
use taskmanagement

// Create a test collection
db.test.insertOne({ message: "Hello MongoDB!" })

// Find the document
db.test.find()

// Clean up
db.test.drop()
```

### Test with the Application

1. Start the backend server:
   ```bash
   cd backend
   npm run dev
   ```

2. Look for the success message:
   ```
   MongoDB connected successfully
   Database: taskmanagement
   Server running on port 5000
   ```

3. Test the health endpoint:
   ```bash
   curl http://localhost:5000/api/health
   ```

---

## Common Issues

### Issue 1: MongoDB Service Won't Start (Windows)

**Solution:**
```powershell
# Check if data directory exists
mkdir C:\data\db

# Run MongoDB with explicit dbpath
mongod --dbpath="C:\data\db"

# Check Windows Event Viewer for errors
eventvwr.msc
```

### Issue 2: Permission Denied (Linux/macOS)

**Solution:**
```bash
# Fix data directory permissions
sudo chown -R mongodb:mongodb /var/lib/mongodb
sudo chown -R mongodb:mongodb /var/log/mongodb

# Restart service
sudo systemctl restart mongod
```

### Issue 3: Port 27017 Already in Use

**Solution:**

**Windows:**
```powershell
netstat -ano | findstr :27017
taskkill /PID <PID> /F
```

**Linux/macOS:**
```bash
lsof -i :27017
kill -9 <PID>
```

### Issue 4: Connection Timeout (Atlas)

**Solutions:**
- Check your internet connection
- Verify IP whitelist in Atlas Network Access
- Ensure firewall isn't blocking outbound connections
- Try using `0.0.0.0/0` to allow all IPs (development only)

### Issue 5: Authentication Failed

**Solution:**
```bash
# For local MongoDB, you might need to disable auth temporarily
mongod --dbpath="C:\data\db" --noauth

# Or create an admin user
mongosh
use admin
db.createUser({
  user: "admin",
  pwd: "password",
  roles: ["root"]
})
```

### Issue 6: Database Not Found

**Solution:**
- MongoDB creates databases automatically when you first write data
- The database will appear after creating your first user or task
- No need to manually create the database

---

## MongoDB Compass (GUI Tool)

MongoDB Compass is a graphical interface for MongoDB.

### Installation

**Windows/macOS:**
- Download from [MongoDB Compass](https://www.mongodb.com/try/download/compass)
- Install and run

**Linux:**
```bash
wget https://downloads.mongodb.com/compass/mongodb-compass_1.40.4_amd64.deb
sudo dpkg -i mongodb-compass_1.40.4_amd64.deb
```

### Connect to Database

1. Open MongoDB Compass
2. Connection string for local: `mongodb://localhost:27017`
3. Connection string for Atlas: (use the one from Atlas)
4. Click **Connect**

---

## Useful MongoDB Commands

```javascript
// Show all databases
show dbs

// Switch to taskmanagement database
use taskmanagement

// Show all collections
show collections

// View all users
db.users.find().pretty()

// View all tasks
db.tasks.find().pretty()

// Count documents
db.tasks.countDocuments()

// Delete all tasks (be careful!)
db.tasks.deleteMany({})

// Drop entire database (be very careful!)
db.dropDatabase()

// Create index for better performance
db.tasks.createIndex({ user: 1, createdAt: -1 })

// View indexes
db.tasks.getIndexes()
```

---

## Next Steps

After setting up MongoDB:

1. ✅ Verify MongoDB is running
2. ✅ Update backend `.env` file with correct `MONGODB_URI`
3. ✅ Start the backend server
4. ✅ Register a user in the application
5. ✅ Create some tasks
6. ✅ Use MongoDB Compass to view your data

---

**Need Help?** Check the main [README.md](./README.md) for troubleshooting or create an issue in the repository.

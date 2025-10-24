# 🔄 Application Flow Diagram

## System Architecture Overview

```
┌─────────────────────────────────────────────────────────────────┐
│                         USER BROWSER                             │
│                    http://localhost:5173                         │
└────────────────────────┬────────────────────────────────────────┘
                         │
                         │ HTTP Requests
                         ▼
┌─────────────────────────────────────────────────────────────────┐
│                    FRONTEND (React + Vite)                       │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │  Pages: Login, Register, Dashboard                        │  │
│  │  Components: TaskList, TaskForm, TaskItem, Header        │  │
│  │  Context: AuthContext, TaskContext                        │  │
│  │  Services: authService, taskService, api (axios)         │  │
│  └──────────────────────────────────────────────────────────┘  │
└────────────────────────┬────────────────────────────────────────┘
                         │
                         │ API Calls (axios)
                         │ http://localhost:5000/api
                         ▼
┌─────────────────────────────────────────────────────────────────┐
│                  BACKEND (Node.js + Express)                     │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │  Middleware: CORS, Helmet, Rate Limit, Auth              │  │
│  │  Routes: /api/auth, /api/tasks                           │  │
│  │  Controllers: authController, taskController             │  │
│  │  Models: User, Task (Mongoose)                           │  │
│  │  Utils: JWT generation & verification                    │  │
│  └──────────────────────────────────────────────────────────┘  │
└────────────────────────┬────────────────────────────────────────┘
                         │
                         │ MongoDB Driver (Mongoose)
                         │ mongodb://localhost:27017
                         ▼
┌─────────────────────────────────────────────────────────────────┐
│                    DATABASE (MongoDB)                            │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │  Database: taskmanagement                                 │  │
│  │  Collections:                                             │  │
│  │    - users (name, email, password)                       │  │
│  │    - tasks (title, description, priority, dueDate, etc)  │  │
│  └──────────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────────┘
```

---

## 🔐 Authentication Flow

```
┌──────────┐
│  User    │
└────┬─────┘
     │
     │ 1. Opens /register
     ▼
┌─────────────────┐
│ Register Page   │
└────┬────────────┘
     │
     │ 2. Submits form (name, email, password)
     ▼
┌──────────────────────┐
│ AuthContext.register │
└────┬─────────────────┘
     │
     │ 3. POST /api/auth/register
     ▼
┌──────────────────────┐
│ authController       │
│ - Hash password      │
│ - Create user        │
│ - Generate JWT       │
└────┬─────────────────┘
     │
     │ 4. Save to MongoDB
     ▼
┌──────────────────┐
│ MongoDB          │
│ users collection │
└────┬─────────────┘
     │
     │ 5. Return user + token
     ▼
┌──────────────────────┐
│ Frontend             │
│ - Store token        │
│ - Set user state     │
│ - Redirect to /      │
└────┬─────────────────┘
     │
     │ 6. User logged in
     ▼
┌──────────────┐
│  Dashboard   │
└──────────────┘
```

---

## 📝 Task Creation Flow

```
┌──────────┐
│  User    │
└────┬─────┘
     │
     │ 1. Fills task form
     ▼
┌─────────────────┐
│ TaskForm        │
│ Component       │
└────┬────────────┘
     │
     │ 2. Submits form
     ▼
┌──────────────────────┐
│ TaskContext          │
│ .createTask()        │
└────┬─────────────────┘
     │
     │ 3. POST /api/tasks
     │    Headers: { Authorization: Bearer <token> }
     ▼
┌──────────────────────┐
│ authMiddleware       │
│ - Verify JWT         │
│ - Extract user ID    │
└────┬─────────────────┘
     │
     │ 4. Valid token
     ▼
┌──────────────────────┐
│ taskController       │
│ .createTask()        │
│ - Validate data      │
│ - Add user ID        │
└────┬─────────────────┘
     │
     │ 5. Save to MongoDB
     ▼
┌──────────────────┐
│ MongoDB          │
│ tasks collection │
└────┬─────────────┘
     │
     │ 6. Return new task
     ▼
┌──────────────────────┐
│ Frontend             │
│ - Update task list   │
│ - Clear form         │
│ - Show success       │
└──────────────────────┘
```

---

## 🔄 Data Flow Summary

### 1. User Registration/Login
```
Browser → React Form → AuthContext → API Service → Backend Controller
  → MongoDB → Backend Response → AuthContext → LocalStorage → Dashboard
```

### 2. Fetching Tasks
```
Dashboard → useEffect → TaskContext.getTasks() → API Service
  → Backend (with JWT) → MongoDB Query → Backend Response
  → TaskContext State → TaskList Component → UI Render
```

### 3. Creating Task
```
TaskForm → Submit → TaskContext.createTask() → API Service (with JWT)
  → Backend Validation → MongoDB Insert → Backend Response
  → TaskContext State Update → UI Re-render
```

### 4. Updating Task
```
TaskItem → Edit → TaskContext.updateTask() → API Service (with JWT)
  → Backend Validation → MongoDB Update → Backend Response
  → TaskContext State Update → UI Re-render
```

### 5. Deleting Task
```
TaskItem → Delete → Confirm → TaskContext.deleteTask()
  → API Service (with JWT) → Backend → MongoDB Delete
  → Backend Response → TaskContext State Update → UI Re-render
```

---

## 🔑 JWT Token Flow

```
┌─────────────────────────────────────────────────────────────┐
│                    LOGIN/REGISTER                            │
└────────────────────────┬────────────────────────────────────┘
                         │
                         │ User credentials
                         ▼
                  ┌──────────────┐
                  │   Backend    │
                  │  Validates   │
                  └──────┬───────┘
                         │
                         │ Generates JWT
                         ▼
                  ┌──────────────┐
                  │  JWT Token   │
                  │  {           │
                  │   id: userId │
                  │   exp: 7d    │
                  │  }           │
                  └──────┬───────┘
                         │
                         │ Returns to frontend
                         ▼
                  ┌──────────────┐
                  │ localStorage │
                  │ .setItem()   │
                  └──────┬───────┘
                         │
                         │ Stored for future requests
                         ▼
┌─────────────────────────────────────────────────────────────┐
│              SUBSEQUENT API REQUESTS                         │
└────────────────────────┬────────────────────────────────────┘
                         │
                         │ axios interceptor adds:
                         │ Authorization: Bearer <token>
                         ▼
                  ┌──────────────┐
                  │   Backend    │
                  │ authMiddleware│
                  └──────┬───────┘
                         │
                         │ Verifies JWT
                         ▼
                  ┌──────────────┐
                  │  Valid? Yes  │──────► Process Request
                  │  Valid? No   │──────► 401 Unauthorized
                  └──────────────┘
```

---

## 🎯 Component Hierarchy

```
App.jsx
│
├── AuthProvider (Context)
│   │
│   └── TaskProvider (Context)
│       │
│       └── Router
│           │
│           ├── /login
│           │   └── Login.jsx
│           │
│           ├── /register
│           │   └── Register.jsx
│           │
│           └── / (Protected)
│               └── Dashboard.jsx
│                   │
│                   ├── Header.jsx
│                   │   ├── Logo
│                   │   ├── User Info
│                   │   └── Logout Button
│                   │
│                   ├── TaskList.jsx
│                   │   ├── Filter Dropdown
│                   │   ├── Sort Dropdown
│                   │   └── TaskItem.jsx (multiple)
│                   │       ├── Complete Button
│                   │       ├── Edit Button
│                   │       ├── Delete Button
│                   │       └── Expand Button
│                   │
│                   └── TaskForm.jsx
│                       ├── Title Input
│                       ├── Description Textarea
│                       ├── Priority Select
│                       ├── Due Date Input
│                       └── Submit Button
```

---

## 📡 API Request/Response Examples

### Register User
```
REQUEST:
POST /api/auth/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}

RESPONSE:
{
  "success": true,
  "message": "User registered successfully",
  "data": {
    "_id": "507f1f77bcf86cd799439011",
    "email": "john@example.com",
    "name": "John Doe",
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
}
```

### Create Task
```
REQUEST:
POST /api/tasks
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
Content-Type: application/json

{
  "title": "Complete project",
  "description": "Finish the task management app",
  "priority": "high",
  "dueDate": "2024-12-31"
}

RESPONSE:
{
  "success": true,
  "message": "Task created successfully",
  "data": {
    "_id": "507f1f77bcf86cd799439012",
    "title": "Complete project",
    "description": "Finish the task management app",
    "priority": "high",
    "dueDate": "2024-12-31T00:00:00.000Z",
    "completed": false,
    "user": "507f1f77bcf86cd799439011",
    "createdAt": "2024-01-01T00:00:00.000Z",
    "updatedAt": "2024-01-01T00:00:00.000Z"
  }
}
```

### Get All Tasks
```
REQUEST:
GET /api/tasks
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...

RESPONSE:
{
  "success": true,
  "count": 2,
  "data": [
    {
      "_id": "507f1f77bcf86cd799439012",
      "title": "Complete project",
      "description": "Finish the task management app",
      "priority": "high",
      "dueDate": "2024-12-31T00:00:00.000Z",
      "completed": false,
      "user": "507f1f77bcf86cd799439011",
      "createdAt": "2024-01-01T00:00:00.000Z",
      "updatedAt": "2024-01-01T00:00:00.000Z"
    },
    {
      "_id": "507f1f77bcf86cd799439013",
      "title": "Review code",
      "description": "Review pull requests",
      "priority": "medium",
      "dueDate": "2024-12-25T00:00:00.000Z",
      "completed": true,
      "user": "507f1f77bcf86cd799439011",
      "createdAt": "2024-01-01T00:00:00.000Z",
      "updatedAt": "2024-01-02T00:00:00.000Z"
    }
  ]
}
```

---

## 🔒 Security Layers

```
┌─────────────────────────────────────────────────────────────┐
│                    INCOMING REQUEST                          │
└────────────────────────┬────────────────────────────────────┘
                         │
                         ▼
                  ┌──────────────┐
                  │   Helmet     │ ◄── Security Headers
                  └──────┬───────┘
                         │
                         ▼
                  ┌──────────────┐
                  │ Rate Limiter │ ◄── Prevent Brute Force
                  └──────┬───────┘
                         │
                         ▼
                  ┌──────────────┐
                  │     CORS     │ ◄── Origin Validation
                  └──────┬───────┘
                         │
                         ▼
                  ┌──────────────┐
                  │ JWT Verify   │ ◄── Token Validation
                  └──────┬───────┘
                         │
                         ▼
                  ┌──────────────┐
                  │   Mongoose   │ ◄── Input Validation
                  │  Validation  │
                  └──────┬───────┘
                         │
                         ▼
                  ┌──────────────┐
                  │   Process    │
                  │   Request    │
                  └──────────────┘
```

---

## 📊 State Management Flow

```
┌─────────────────────────────────────────────────────────────┐
│                      AuthContext                             │
│  ┌───────────────────────────────────────────────────────┐  │
│  │  State:                                                │  │
│  │    - user: { _id, name, email }                       │  │
│  │    - loading: boolean                                 │  │
│  │    - isAuthenticated: boolean                         │  │
│  │                                                        │  │
│  │  Actions:                                             │  │
│  │    - login(email, password)                           │  │
│  │    - register(name, email, password)                  │  │
│  │    - logout()                                         │  │
│  │    - checkAuthStatus()                                │  │
│  └───────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────┐
│                      TaskContext                             │
│  ┌───────────────────────────────────────────────────────┐  │
│  │  State:                                                │  │
│  │    - tasks: Array<Task>                               │  │
│  │    - loading: boolean                                 │  │
│  │    - error: string | null                             │  │
│  │                                                        │  │
│  │  Actions:                                             │  │
│  │    - getTasks()                                       │  │
│  │    - createTask(taskData)                             │  │
│  │    - updateTask(id, taskData)                         │  │
│  │    - deleteTask(id)                                   │  │
│  └───────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────┘
```

---

## 🎨 UI Rendering Flow

```
User Action → Event Handler → Context Action → API Call
    ↓
Backend Processing → Database Operation → Response
    ↓
Context State Update → Component Re-render → UI Update
```

**Example: Marking Task as Complete**
```
1. User clicks complete button
2. TaskItem.handleToggleComplete() called
3. TaskContext.updateTask(id, { completed: true })
4. API: PUT /api/tasks/:id with JWT
5. Backend validates and updates MongoDB
6. Response: Updated task object
7. TaskContext updates tasks array
8. React re-renders TaskItem with new state
9. UI shows task as completed (strikethrough, green icon)
```

---

## 🔄 Complete User Journey

```
1. User visits http://localhost:5173
   └─► Redirected to /login (not authenticated)

2. User clicks "Sign up"
   └─► Navigates to /register

3. User fills registration form
   └─► Submits → Backend creates user → Returns token

4. Frontend stores token in localStorage
   └─► Sets user in AuthContext → Redirects to /

5. Dashboard loads
   └─► useEffect triggers getTasks()
   └─► Fetches tasks from backend
   └─► Displays tasks in TaskList

6. User creates new task
   └─► Fills TaskForm → Submits
   └─► Backend creates task → Returns task
   └─► TaskContext adds to state → UI updates

7. User edits task
   └─► Clicks edit → Inline form appears
   └─► Updates fields → Saves
   └─► Backend updates → Returns updated task
   └─► TaskContext updates state → UI refreshes

8. User marks task complete
   └─► Clicks complete icon
   └─► Backend updates completed field
   └─► UI shows strikethrough and green icon

9. User filters tasks
   └─► Selects "High Priority" filter
   └─► TaskList filters array locally
   └─► Only high priority tasks shown

10. User logs out
    └─► Clicks logout → Clears localStorage
    └─► Clears AuthContext → Redirects to /login
```

---

**This diagram shows the complete flow of your Task Management Application!**

For implementation details, see:
- [README.md](./README.md) - Full documentation
- [HOW_TO_RUN.md](./HOW_TO_RUN.md) - Running instructions
- [SETUP_SUMMARY.md](./SETUP_SUMMARY.md) - Technical overview

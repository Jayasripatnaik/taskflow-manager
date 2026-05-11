========================================================
  TASKFLOW — Team Task Manager
  Full-Stack Web Application
========================================================

LIVE URL: https://taskflow-production.up.railway.app
GITHUB:   https://github.com/YOUR_USERNAME/taskflow

--------------------------------------------------------
PROJECT OVERVIEW
--------------------------------------------------------
TaskFlow is a full-stack team task management web app
where users can create projects, assign tasks to team
members, and track progress — all with role-based access
control (Admin / Member).

--------------------------------------------------------
TECH STACK
--------------------------------------------------------
Backend:
  - Node.js + Express.js (REST API)
  - MongoDB + Mongoose (Database)
  - JWT (JSON Web Tokens) for Authentication
  - bcryptjs for password hashing
  - express-validator for input validation

Frontend:
  - Vanilla HTML, CSS, JavaScript (Single Page App)
  - Served as static files by the Express server
  - Responsive, dark-themed UI

Deployment:
  - Railway (backend + frontend served together)
  - MongoDB Atlas (cloud database)

--------------------------------------------------------
FEATURES
--------------------------------------------------------
AUTHENTICATION
  - User Signup with name, email, password, role
  - User Login with JWT token (7-day expiry)
  - Protected routes via Bearer token middleware
  - Role assignment: Admin or Member at signup

PROJECTS
  - Create, edit, delete projects
  - Custom color labels and due dates
  - Project status: Active / Completed / Archived
  - Only project owners can delete projects
  - Project admins can edit settings

TEAM MANAGEMENT
  - Add members to projects by email
  - Assign roles: Admin or Member per project
  - Remove members (admins only, cannot remove owner)
  - View all team members with their roles

TASK MANAGEMENT
  - Create tasks with title, description, priority, due date
  - Assign tasks to project members
  - Status tracking: To Do → In Progress → Review → Done
  - Tag system for categorization
  - Comments on tasks (all members can comment)
  - Admins: full edit access to all task fields
  - Members: can update status and add comments

DASHBOARD
  - Personal stats: total, in-progress, done, overdue tasks
  - Recent tasks list
  - Overdue tasks highlighted in red

PROJECT BOARD
  - Kanban view with 4 columns (To Do / In Progress / Review / Done)
  - List/table view
  - Filter by priority and assignee
  - Per-project stats panel

ROLE-BASED ACCESS CONTROL
  - Global role: Admin or Member (set at registration)
  - Project-level role: each member has a role per project
  - Admins: full CRUD on tasks, members, project settings
  - Members: can update task status, add comments, view board

--------------------------------------------------------
API ENDPOINTS
--------------------------------------------------------
AUTH
  POST   /api/auth/register    — Register new user
  POST   /api/auth/login       — Login, returns JWT
  GET    /api/auth/me          — Get current user

PROJECTS
  GET    /api/projects         — List user's projects
  POST   /api/projects         — Create project
  GET    /api/projects/:id     — Get project detail
  PUT    /api/projects/:id     — Update project (admin)
  DELETE /api/projects/:id     — Delete project (owner)
  GET    /api/projects/:id/stats        — Project stats
  POST   /api/projects/:id/members     — Add member
  DELETE /api/projects/:id/members/:uid — Remove member

TASKS
  GET    /api/tasks            — List tasks (filter by project, assignee, status)
  GET    /api/tasks/dashboard  — My task dashboard stats
  POST   /api/tasks            — Create task
  GET    /api/tasks/:id        — Get task detail
  PUT    /api/tasks/:id        — Update task
  DELETE /api/tasks/:id        — Delete task
  POST   /api/tasks/:id/comments — Add comment

USERS
  GET    /api/users            — Search users by name/email
  GET    /api/users/:id        — Get user profile

--------------------------------------------------------
DATABASE SCHEMA
--------------------------------------------------------
User:
  name, email, password (hashed), role, createdAt

Project:
  name, description, owner (ref User), members [{user, role}],
  status, dueDate, color, createdAt

Task:
  title, description, project (ref Project), assignedTo (ref User),
  createdBy (ref User), status, priority, dueDate, tags,
  comments [{user, text, createdAt}], createdAt, updatedAt

--------------------------------------------------------
SETUP & DEPLOYMENT
--------------------------------------------------------
LOCAL DEVELOPMENT:
  1. Clone the repository
  2. cd backend && cp .env.example .env
  3. Fill in MONGODB_URI and JWT_SECRET in .env
  4. npm install && node server.js
  5. Open http://localhost:5000

RAILWAY DEPLOYMENT:
  1. Create account at railway.app
  2. New Project → Deploy from GitHub repo
  3. Add MongoDB plugin (or use MongoDB Atlas)
  4. Set environment variables:
       MONGODB_URI = your MongoDB connection string
       JWT_SECRET  = any long random string
       NODE_ENV    = production
       PORT        = (Railway sets automatically)
  5. Deploy — Railway runs: cd backend && npm install && node server.js

MongoDB Atlas (free tier):
  1. Create cluster at mongodb.com/atlas
  2. Create database user
  3. Whitelist 0.0.0.0/0 for Railway IPs
  4. Copy connection string to MONGODB_URI

--------------------------------------------------------
VALIDATIONS IMPLEMENTED
--------------------------------------------------------
- Email format validation on signup/login
- Password minimum 6 characters
- Required field checks (name, title, etc.)
- Duplicate email prevention
- JWT token expiry and invalid token handling
- Member already-exists check on project invite
- Cannot remove project owner from members
- Members cannot perform admin actions
- Task status can only be one of: todo/in_progress/review/done
- Priority can only be: low/medium/high/urgent

--------------------------------------------------------
FOLDER STRUCTURE
--------------------------------------------------------
taskflow/
├── backend/
│   ├── config/
│   │   └── db.js              (MongoDB connection)
│   ├── middleware/
│   │   └── auth.js            (JWT protect + adminOnly)
│   ├── models/
│   │   ├── User.js
│   │   ├── Project.js
│   │   └── Task.js
│   ├── routes/
│   │   ├── auth.js
│   │   ├── projects.js
│   │   ├── tasks.js
│   │   └── users.js
│   ├── server.js
│   ├── .env.example
│   └── package.json
├── frontend/
│   └── public/
│       └── index.html         (Single Page App)
├── .gitignore
├── package.json
├── Procfile
└── README.txt

--------------------------------------------------------
AUTHOR
--------------------------------------------------------
Built as a full-stack assessment project.
Technologies: Node.js, Express, MongoDB, Vanilla JS.
Deployment: Railway + MongoDB Atlas.

========================================================

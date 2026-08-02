# CRM360 - SaaS Customer Relationship Management Platform

A feature-complete MERN Stack SaaS CRM platform designed for small and medium businesses to streamline customer data management, sales lead tracking, role-based access control, sales pipelines, task assignments, and business analytics.

---

## 🚀 Key Features

1. **User Authentication & Role Management (RBAC)**
   - Secure Registration, Login, JWT authorization.
   - Roles: **Admin**, **Sales Manager**, **Sales Executive**.
   - Demo Role Switcher for instant permission testing.

2. **Customer Management**
   - Customer directory with search, status filtering, contact details, edit & delete capabilities.

3. **Lead Management & 1-Click Lead Conversion**
   - Create and track leads with value, probability, contact details, and follow-up notes.
   - **1-Click Convert**: Effortlessly convert qualified leads into full customer accounts.

4. **Interactive Sales Pipeline**
   - Visual stage progression across 6 key pipeline phases: `New` ➔ `Contacted` ➔ `Qualified` ➔ `Proposal Sent` ➔ `Won` ➔ `Lost`.

5. **Task Management**
   - Assign tasks with due dates and priority tags (`High`, `Medium`, `Low`).
   - Filter by status (`Pending`, `In Progress`, `Completed`) and mark done with instant sync.

6. **Executive Dashboard & Analytics**
   - Real-time KPI metrics: Total Customers, Active Leads, Pending Tasks, Closed Deals.
   - Interactive sales analytics and pipeline charts.

7. **Notification Hub**
   - System alerts for assigned tasks, lead updates, and upcoming deadlines.

---

## 🛠️ Project Structure (Visual Studio / VS Code)

```text
CRM360 Workspace
├── .vscode/                 # Visual Studio / VS Code configuration & launch tasks
├── server/                  # Node.js + Express REST API Backend
│   ├── config/              # DB connector with hybrid memory fallback
│   ├── middleware/          # JWT & Role Access Control middleware
│   ├── models/              # User, Customer, Lead, Task, Notification schemas
│   ├── routes/              # Auth, Customer, Lead, Task, Dashboard, Notification APIs
│   └── index.js             # Express server entry point & seed data generator
└── client/                  # React.js SPA Frontend (Vite)
    └── src/
        ├── components/      # Navbar, Sidebar, StatCard, Modal, Toast
        ├── context/         # AuthContext & DataContext
        ├── pages/           # Dashboard, Leads, Pipeline, Customers, Tasks, Notifications, Profile, Auth
        └── index.css        # Premium Glassmorphic Design System
```

---

## ⚙️ How to Run in Visual Studio / VS Code

### Option 1: Run both Server & Client with One Command
```bash
npm install
cd server && npm install
cd client && npm install
cd ..
npm run dev
```

### Option 2: Open in Visual Studio / VS Code Tasks
- Press `Ctrl + Shift + B` (or `Cmd + Shift + B` on macOS) to run the `Run CRM360 (Client + Server)` build task.

---

## 🌐 API Endpoint Reference

- **Auth**: `POST /api/auth/login`, `POST /api/auth/register`, `GET /api/auth/me`
- **Customers**: `GET /api/customers`, `POST /api/customers`, `PUT /api/customers/:id`, `DELETE /api/customers/:id`
- **Leads**: `GET /api/leads`, `POST /api/leads`, `PUT /api/leads/:id`, `POST /api/leads/:id/convert`
- **Tasks**: `GET /api/tasks`, `POST /api/tasks`, `PUT /api/tasks/:id`
- **Dashboard**: `GET /api/dashboard/stats`
- **Notifications**: `GET /api/notifications`

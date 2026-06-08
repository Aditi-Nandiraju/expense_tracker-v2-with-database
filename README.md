# 💸 Spendwise — Student Expense Tracker

A full-stack expense tracking web app built with Express.js, MongoDB, and vanilla HTML/CSS/JS.

**Live App:** `https://expense-tracker-mongodb.netlify.app`  
**API:** `https://expense-tracker-v2-with-database.onrender.com`

---

## 🗂 Project Structure

```
expense-tracker/
├── backend/
│   ├── server.js         ← Express API + Mongoose model
│   ├── .env              ← Environment variables (never commit this!)
│   ├── .env.example      ← Template for .env
│   └── package.json
├── frontend/
│   └── index.html        ← Full UI (HTML + CSS + JS)
└── README.md
```

---

## ✨ Features

- Add daily expenses with title, amount, category, date, and note
- View all expenses sorted by newest first
- Delete expenses
- Filter by category (Food, Coffee, Travel, Shopping, Entertainment, Other)
- Summary cards showing total spent, expense count, and average
- Fully responsive design

---

## 🛠 Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | HTML, CSS, Vanilla JS |
| Backend | Node.js, Express.js |
| Database | MongoDB (Atlas in production) |
| ODM | Mongoose |
| Hosting (Frontend) | Netlify |
| Hosting (Backend) | Render.com |
| Database (Cloud) | MongoDB Atlas |

---

## ⚙️ Local Development Setup

### Prerequisites
- Node.js v18+
- MongoDB Community (local) or MongoDB Atlas account

### Step 1 — Clone the repo
```bash
git clone https://github.com/YOUR_USERNAME/expense-tracker.git
cd expense-tracker
```

### Step 2 — Setup backend
```bash
cd backend
npm install
```

### Step 3 — Create .env file
```bash
# backend/.env
PORT=5000
MONGO_URI=mongodb://localhost:27017/expense_tracker
```

### Step 4 — Start MongoDB locally
```bash
# macOS/Linux
mongod --dbpath /usr/local/var/mongodb

# Windows
"C:\Program Files\MongoDB\Server\7.0\bin\mongod.exe"
```

### Step 5 — Start the backend
```bash
npm run dev
# → Connecting to: mongodb://localhost:27017/expense_tracker
# → ✅ MongoDB connected to expense_tracker
# → 🚀 Server running on http://localhost:5000
```

### Step 6 — Open the frontend
Open `frontend/index.html` in your browser directly.  
Or use VS Code Live Server extension.

---

## 🔌 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/api/expenses` | Get all expenses (sorted newest first) |
| `GET` | `/api/expenses/:id` | Get single expense |
| `POST` | `/api/expenses` | Create new expense |
| `DELETE` | `/api/expenses/:id` | Delete expense |

### POST /api/expenses — Request Body
```json
{
  "title": "Chai from canteen",
  "amount": 20,
  "category": "Coffee",
  "note": "Extra cutting chai",
  "date": "2026-06-08"
}
```

### Categories
`Food` · `Coffee` · `Travel` · `Shopping` · `Entertainment` · `Other`

---

## 🚀 Deployment Guide

### Step 1 — MongoDB Atlas (Cloud Database)
1. Sign up at [mongodb.com/atlas](https://mongodb.com/atlas)
2. Create a free cluster
3. Go to **Database Access** → Add user with Atlas Admin role
4. Go to **Network Access** → Allow access from anywhere (`0.0.0.0/0`)
5. Click **Connect** → **Drivers** → copy connection string
6. Add `/expense_tracker` before the `?` in the URI

### Step 2 — Deploy Backend to Render.com
1. Push code to GitHub
2. Go to [render.com](https://render.com) → New → **Web Service**
3. Connect your GitHub repo with these settings:
```
Root Directory:  backend
Build Command:   npm install
Start Command:   node server.js
```
4. Add environment variables:
```
MONGO_URI = mongodb+srv://user:pass@cluster0.xxxxx.mongodb.net/expense_tracker?retryWrites=true&w=majority
PORT      = 5000
```
5. Deploy → get your Render URL

### Step 3 — Update Frontend API URL
In `frontend/index.html`, find and update:
```js
const API = "https://YOUR-RENDER-URL.onrender.com/api/expenses";
```

### Step 4 — Deploy Frontend to Netlify
1. Go to [netlify.com](https://netlify.com)
2. Drag and drop the `frontend` folder
3. Done! Get your live Netlify URL

---

## 🔧 Making Changes & Redeploying

### Backend changes
```bash
cd backend
# make your changes
git add backend/
git commit -m "describe your change"
git push
# Render auto-redeploys in 2-3 minutes
```

### Frontend changes
```bash
# make your changes to frontend/index.html
git add frontend/
git commit -m "describe your change"
git push
# Then drag and drop frontend folder to Netlify again
# OR connect Netlify to GitHub for auto-deploy
```

### Making a copy/branch for experiments
```bash
git checkout -b new-feature-branch
# make changes safely
# to go back to original:
git checkout main
```

---

## 🌿 How to Make a Safe Copy (Branch)

Before making any big changes:
```bash
git checkout -b experiment
# now you're on a safe copy
# make changes freely
# to go back to working version:
git checkout main
```

---

## 📦 Environment Variables Reference

| Variable | Description | Example |
|----------|-------------|---------|
| `MONGO_URI` | MongoDB connection string | `mongodb+srv://...` |
| `PORT` | Server port | `5000` |

---

## ⚠️ Common Issues & Fixes

| Issue | Fix |
|-------|-----|
| `ENOENT package.json` | Run `cd backend` first |
| `EADDRINUSE port 5000` | Kill existing process: `taskkill /PID xxxx /F` |
| `querySrv ECONNREFUSED` | Network blocking Atlas SRV; change DNS to 8.8.8.8 |
| Data not showing in Compass | Click the correct database → refresh ↻ |
| CORS error on deployed app | Add `app.use(cors({ origin: "*" }))` |
| Render using localhost | Fix MONGO_URI environment variable in Render dashboard |

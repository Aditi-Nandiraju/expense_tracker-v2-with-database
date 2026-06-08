# 💸 Student Expense Tracker

A full-stack web app — Express + MongoDB backend, vanilla HTML/CSS/JS frontend.

---

## 🗂 Project Structure

```
expense-tracker/
├── backend/
│   ├── server.js       ← Express API + Mongoose model
│   ├── .env            ← MongoDB connection string & port
│   └── package.json
└── frontend/
    └── index.html      ← Full UI (HTML + CSS + JS)
```

---

## ⚙️ Prerequisites

| Tool | Download |
|------|----------|
| Node.js (v18+) | https://nodejs.org |
| MongoDB Community | https://www.mongodb.com/try/download/community |

---

## 🚀 Setup (3 steps)

### Step 1 — Start MongoDB
```bash
# macOS / Linux
mongod --dbpath /usr/local/var/mongodb

# Windows
"C:\Program Files\MongoDB\Server\7.0\bin\mongod.exe"
```

### Step 2 — Start the Backend
```bash
cd backend
npm install
npm start
# → Server running on http://localhost:5000
```

### Step 3 — Open the Frontend
Just open `frontend/index.html` in your browser.  
*(No build step needed — it's plain HTML!)*

---

## 🔌 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/api/expenses` | Get all expenses |
| `GET` | `/api/expenses/:id` | Get one expense |
| `POST` | `/api/expenses` | Add new expense |
| `DELETE` | `/api/expenses/:id` | Delete expense |

### POST body example
```json
{
  "title": "Chai from canteen",
  "amount": 20,
  "category": "Coffee",
  "note": "Extra cutting chai",
  "date": "2025-06-07"
}
```

---

## 🏷 Categories
`Food` · `Coffee` · `Travel` · `Shopping` · `Entertainment` · `Other`

---

## 🛠 Development Mode (auto-restart on save)
```bash
npm run dev   # uses nodemon
```

---

## 📦 MongoDB Atlas (Cloud) — Optional
Replace `MONGO_URI` in `.env` with your Atlas connection string:
```
MONGO_URI=mongodb+srv://<user>:<pass>@cluster0.xxxxx.mongodb.net/expense_tracker
```

# 🎉 LocalVibe — Full Stack Event Discovery App

A full-stack local event discovery platform built with **Next.js**, **Node.js/Express**, **MongoDB**, and **Tailwind CSS**.

---

## 📁 Project Structure

```
localvibe/
├── backend/          ← Express + MongoDB API
│   ├── models/
│   ├── routes/
│   ├── middleware/
│   ├── uploads/      ← auto-created on first image upload
│   ├── server.js
│   └── .env
└── frontend/         ← Next.js + Tailwind CSS
    ├── pages/
    ├── components/
    ├── context/
    ├── styles/
    ├── utils/
    └── .env.local
```

---

## ⚙️ Prerequisites

Make sure you have these installed:
- **Node.js** v18+ — https://nodejs.org
- **MongoDB** (local) — https://www.mongodb.com/try/download/community  
  OR use **MongoDB Atlas** (free cloud) — https://cloud.mongodb.com

---

## 🚀 Setup & Run (Step-by-Step)

### 1. Open two terminals in VS Code

### Terminal 1 — Backend

```bash
cd localvibe/backend
npm install
npm run dev
```

You should see:
```
✅ MongoDB connected successfully
🚀 Server running on http://localhost:5000
```

### Terminal 2 — Frontend

```bash
cd localvibe/frontend
npm install
npm run dev
```

You should see:
```
▲ Next.js 14.0.4
- Local: http://localhost:3000
```

### 3. Open your browser at http://localhost:3000

---

## 🌐 Using MongoDB Atlas (Cloud) — Optional

1. Go to https://cloud.mongodb.com and create a free cluster
2. Click **Connect** → **Drivers** → copy the connection string
3. In `backend/.env`, replace `MONGODB_URI` with your Atlas URI:

```
MONGODB_URI=mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/localvibe?retryWrites=true&w=majority
```

---

## 📋 Environment Files

### `backend/.env`
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/localvibe
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
NODE_ENV=development
```

### `frontend/.env.local`
```
NEXT_PUBLIC_API_URL=http://localhost:5000
```

---

## 🔑 Features

| Feature | Description |
|---|---|
| 🏠 Home Page | Hero section, category grid, featured events |
| 🔍 Browse Events | Search, filter by category/date/location, sort, pagination |
| 📋 Event Details | Full event info + RSVP toggle + share |
| ➕ Submit Event | Form with image upload & client-side validation |
| 🔐 Auth | Register & Login with JWT tokens |
| 🌙 Dark Mode | Persisted dark mode toggle |
| 📱 Responsive | Mobile-first, hamburger menu |

---

## 🛠️ Tech Stack

**Frontend:** Next.js 14, React 18, Tailwind CSS, Axios, React Hot Toast, React Icons, date-fns

**Backend:** Node.js, Express.js, MongoDB, Mongoose, JWT, bcryptjs, Multer (image upload)

---

## 🔌 API Endpoints

| Method | Endpoint | Description | Auth |
|---|---|---|---|
| GET | `/api/events` | Get all events (with filters) | No |
| GET | `/api/events/featured` | Get featured events | No |
| GET | `/api/events/:id` | Get single event | No |
| POST | `/api/events` | Create event (with image) | ✅ |
| DELETE | `/api/events/:id` | Delete event | ✅ |
| POST | `/api/auth/register` | Register user | No |
| POST | `/api/auth/login` | Login user | No |
| GET | `/api/auth/me` | Get current user | ✅ |
| POST | `/api/rsvp/:eventId` | Toggle RSVP | ✅ |
| GET | `/api/rsvp/:eventId/status` | Check RSVP status | ✅ |

---

## 🐛 Troubleshooting

**MongoDB not connecting?**
- Make sure MongoDB service is running: `mongod` (or start from MongoDB Compass)
- Or switch to MongoDB Atlas (cloud)

**Port already in use?**
- Change `PORT=5000` in `backend/.env`
- Update `NEXT_PUBLIC_API_URL` in `frontend/.env.local` to match

**Images not showing?**
- Backend must be running for images to load from `/uploads/`
- Ensure `uploads/events/` folder gets created (auto on first upload)

**CORS errors?**
- Make sure both servers are running (backend on 5000, frontend on 3000)
- The CORS origin in `backend/server.js` is set to `http://localhost:3000`

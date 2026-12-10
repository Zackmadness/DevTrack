# 🚀 DevTrack

DevTrack is a full-stack project management application built with React, Go, PostgreSQL, and JWT authentication. Users can create accounts, securely log in, and manage their own projects through a modern dashboard interface.

## 🌐 Live Demo

Frontend:
https://dev-track-zeta-bice.vercel.app

Backend API:
https://devtrack-998a.onrender.com

---

## ✨ Features

- User Registration
- User Login & Authentication
- JWT Protected Routes
- Personal Project Dashboard
- Create Projects
- Edit Projects
- Delete Projects
- Project Status Tracking
- Dashboard Analytics
- Responsive UI
- Cloud Deployment

---

## 🛠️ Tech Stack

### Frontend

- React
- Vite
- React Router
- Tailwind CSS

### Backend

- Go
- Gin Framework
- JWT Authentication

### Database

- PostgreSQL
- Supabase

### Deployment

- Vercel
- Render

---

## 📸 Screenshots

### Landing Page

![Landing Page](assets/landingpage.png)

### Login Page

![Login Page](assets/login.png)

### Dashboard

![Dashboard Page](assets/dashboard.png)



## 📊 Project Status System

Projects can be categorized as:

- In Progress
- Completed
- On Hold

The dashboard automatically calculates:

- Total Projects
- Completed Projects
- Active Projects
- On Hold Projects

---

## 🔒 Authentication

DevTrack uses JSON Web Tokens (JWT) for authentication.

Features include:

- Secure Registration
- Password Hashing with bcrypt
- JWT Token Generation
- Protected API Routes
- User-Specific Project Ownership

---

## 📂 Project Structure

```text
DevTrack
│
├── client
│   ├── src
│   │   ├── components
│   │   ├── pages
│   │   ├── services
│   │   └── App.jsx
│   │
│   └── package.json
│
├── server
│   ├── auth
│   ├── database
│   ├── middleware
│   ├── models
│   └── main.go
│
└── README.md
```

---

## ⚙️ Installation

### Clone Repository

```bash
git clone https://github.com/Zackmadness/DevTrack.git
cd DevTrack
```

---

### Frontend Setup

```bash
cd client

npm install

npm run dev
```

Runs on:

```text
http://localhost:5173
```

---

### Backend Setup

```bash
cd server

go mod tidy

go run main.go
```

Runs on:

```text
http://localhost:8080
```

---

### Environment Variables

Create a `.env` file inside the server directory:

```env
DATABASE_URL=your_supabase_connection_string

JWT_SECRET=your_secret_key
```

---

## 🗄️ Database Schema

### Users

```sql
id
email
password
```

### Projects

```sql
id
name
description
status
user_id
due_date
category
```

---

## 🔮 Future Improvements

- Project Categories
- Due Date Reminders
- Search & Filtering
- Profile Settings
- Dark/Light Theme Toggle
- Kanban Board
- Team Collaboration
- Activity Feed

---

## 👨‍💻 Author

Zack Clayton

GitHub:
https://github.com/Zackmadness

---

## 📄 License

This project is open source and available under the MIT License.
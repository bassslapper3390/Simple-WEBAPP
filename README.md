# Auth Webapp

A simple Node.js webapp with authentication, authorization, and session management using MySQL on XAMPP.

## Features

- **Authentication**: Register, login, logout
- **Session management**: 24-hour sessions with express-session
- **Authorization**: Role-based access (user vs admin)
- **Protected routes**: Dashboard (logged-in users), Admin (admins only)

## Setup

### 1. Start MySQL in XAMPP

Open XAMPP Control Panel and start **MySQL**.

### 2. Create the database

In phpMyAdmin (`http://localhost/phpmyadmin`) or MySQL CLI, run the contents of `database.sql`:

```sql
CREATE DATABASE IF NOT EXISTS auth_webapp;
USE auth_webapp;

CREATE TABLE users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  email VARCHAR(255) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  role ENUM('user', 'admin') DEFAULT 'user',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### 3. Configure database (if needed)

Edit `config.js` if your MySQL settings differ from XAMPP defaults:

- Host: `localhost`
- User: `root`
- Password: `` (empty)
- Database: `auth_webapp`

### 4. Install and run

```bash
npm install
npm start
```

Open http://localhost:3000

### 5. Create an admin user

1. Register a new account via the webapp
2. In phpMyAdmin or MySQL, run:
   ```sql
   UPDATE users SET role = 'admin' WHERE email = 'your@email.com';
   ```
3. Log in again to access the Admin panel

## Project structure

```
├── app.js           # Main entry, Express setup
├── config.js        # DB and session config
├── db.js            # MySQL connection pool
├── database.sql     # Schema to run in MySQL
├── middleware/
│   └── auth.js      # requireAuth, requireAdmin
├── routes/
│   └── auth.js      # Login, register, logout, dashboard, admin
└── views/           # EJS templates
```

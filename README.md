# 💰 Expense Tracker

A full-stack expense tracker application built with **React.js**, **Node.js**, **Express.js**, and **MongoDB**. Features JWT authentication, interactive charts, and a modern dark-themed UI.

![Tech Stack](https://img.shields.io/badge/React-18-61DAFB?style=flat-square&logo=react)
![Tech Stack](https://img.shields.io/badge/Node.js-24-339933?style=flat-square&logo=node.js)
![Tech Stack](https://img.shields.io/badge/MongoDB-8-47A248?style=flat-square&logo=mongodb)
![Tech Stack](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?style=flat-square&logo=tailwindcss)

---

## ✨ Features

- **Authentication** — Register, Login, Logout with JWT tokens
- **Dashboard** — Summary cards, Income vs Expense bar chart, Category pie chart
- **Transactions** — Full CRUD with search, filter by type/category/date, pagination
- **Security** — Password hashing (bcrypt), JWT-protected APIs, user data isolation
- **Responsive** — Mobile-friendly with collapsible sidebar
- **Dark Theme** — Modern, professional UI with glassmorphism effects

---

## 🗂️ Project Structure

```
expense-tracker/
├── client/                    # React Frontend
│   ├── src/
│   │   ├── components/        # Reusable UI components
│   │   │   ├── Navbar.jsx
│   │   │   ├── Sidebar.jsx
│   │   │   ├── Layout.jsx
│   │   │   ├── SummaryCard.jsx
│   │   │   ├── TransactionTable.jsx
│   │   │   ├── TransactionForm.jsx
│   │   │   ├── ExpenseChart.jsx
│   │   │   ├── IncomeExpenseChart.jsx
│   │   │   └── ProtectedRoute.jsx
│   │   ├── pages/             # Page components
│   │   │   ├── Login.jsx
│   │   │   ├── Register.jsx
│   │   │   ├── Dashboard.jsx
│   │   │   ├── Transactions.jsx
│   │   │   ├── AddTransaction.jsx
│   │   │   ├── EditTransaction.jsx
│   │   │   └── Profile.jsx
│   │   ├── context/           # React Context
│   │   │   └── AuthContext.jsx
│   │   ├── services/          # API service
│   │   │   └── api.js
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── index.html
│   ├── vite.config.js
│   └── package.json
│
├── server/                    # Node.js Backend
│   ├── config/
│   │   └── db.js              # MongoDB connection
│   ├── controllers/
│   │   ├── authController.js
│   │   └── transactionController.js
│   ├── middleware/
│   │   └── auth.js            # JWT middleware
│   ├── models/
│   │   ├── User.js
│   │   └── Transaction.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   └── transactionRoutes.js
│   ├── server.js
│   ├── .env
│   └── package.json
│
├── .env.example
└── README.md
```

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** (v18 or higher) — [Download](https://nodejs.org/)
- **MongoDB** (v6 or higher) — [Download](https://www.mongodb.com/try/download/community) or use [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) (free cloud option)

### Step 1: Clone / Navigate to the Project

```bash
cd "expense tracker project"
```

### Step 2: Configure Environment Variables

Create a `.env` file in the `server/` directory (a default one is already created):

```env
MONGO_URI=mongodb://localhost:27017/expense-tracker
JWT_SECRET=your_super_secret_jwt_key_change_this
PORT=5000
```

> **MongoDB Atlas (Cloud):** If using Atlas, replace `MONGO_URI` with your Atlas connection string:
> ```
> MONGO_URI=mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/expense-tracker?retryWrites=true&w=majority
> ```

### Step 3: Install Backend Dependencies

```bash
cd server
npm install
```

### Step 4: Install Frontend Dependencies

```bash
cd ../client
npm install
```

### Step 5: Start MongoDB

If using local MongoDB, ensure the MongoDB service is running:

```bash
# Windows (if installed as a service)
net start MongoDB

# Or start mongod manually
mongod
```

### Step 6: Start the Backend Server

```bash
cd server
npm run dev
```

The backend runs at: `http://localhost:5000`

### Step 7: Start the Frontend Dev Server

Open a **new terminal**:

```bash
cd client
npm run dev
```

The frontend runs at: `http://localhost:3000`

---

## 🧪 Testing the Application

### 1. Register a New User

1. Open `http://localhost:3000/register`
2. Fill in Name, Email, Password, Confirm Password
3. Click **Create Account**
4. You'll be redirected to the Dashboard

### 2. Login

1. Open `http://localhost:3000/login`
2. Enter your email and password
3. Click **Sign In**

### 3. Add Transactions

1. Click **Add Transaction** in the sidebar
2. Select **Income** or **Expense**
3. Fill in Title, Amount, Category, Date
4. Click **Add Transaction**

### 4. View & Manage Transactions

1. Click **Transactions** in the sidebar
2. Use the search bar to find transactions
3. Click **Filters** to filter by type, category, or date
4. Click the ✏️ icon to edit a transaction
5. Click the 🗑️ icon to delete a transaction

### 5. Dashboard Charts

1. Click **Dashboard** in the sidebar
2. View summary cards (Income, Expenses, Balance)
3. View the Income vs Expense bar chart
4. View the Expense by Category pie chart

### 6. Page Refresh Persistence

1. After logging in, refresh the page (F5)
2. You should remain logged in (JWT is stored in localStorage)

### 7. User Isolation

1. Register a second user with a different email
2. Add transactions with the second user
3. Switch back to the first user — each user only sees their own data

---

## 📡 API Endpoints

| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| POST | `/api/auth/register` | Register new user | ❌ |
| POST | `/api/auth/login` | Login user | ❌ |
| GET | `/api/auth/profile` | Get user profile | ✅ |
| GET | `/api/transactions` | List transactions (with filters) | ✅ |
| POST | `/api/transactions` | Add transaction | ✅ |
| PUT | `/api/transactions/:id` | Update transaction | ✅ |
| DELETE | `/api/transactions/:id` | Delete transaction | ✅ |
| GET | `/api/transactions/summary` | Financial summary | ✅ |
| GET | `/api/transactions/category-summary` | Category breakdown | ✅ |

---

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 18, Tailwind CSS 4, Recharts, React Router 6 |
| Backend | Node.js, Express.js |
| Database | MongoDB, Mongoose |
| Auth | JWT, bcrypt |
| HTTP | Axios |
| Build | Vite |

---

## 📝 Expense Categories

**Expense:** Food, Transport, Shopping, Education, Bills, Entertainment, Health, Other

**Income:** Salary, Freelance, Investment, Other

---

## 📄 License

This project is for educational purposes (college placement project).


# – Modern MERN E-Commerce Platform

> A scalable, full-stack e-commerce platform engineered with performance, clean UI, and real-world functionality in mind.

Built from scratch using the MERN stack, this project simulates a production-ready online store with authentication, order flow, admin control, and responsive UI.

---

## ✨ Why This Project Is Different

Unlike basic CRUD e-commerce demos, this project focuses on:

* 🔐 Secure JWT-based authentication
* 🧠 Clean component architecture
* ⚡ Optimized API structure
* 🎯 Real-world order lifecycle (Pending → Shipped → Delivered)
* 💎 Modern UI with smooth UX interactions

This is not just a practice app — it’s structured like a real deployable product.

---

## 🧩 Core Features

### 🧑‍💼 User Experience

* Account Registration & Login
* Browse Products
* Add to Cart / Remove from Cart
* Wishlist Management
* Place Orders
* View Order History
* Track Order Status

### 🛠 Admin Control Panel

* Product Management (Create / Update / Delete)
* Order Monitoring
* Update Order Status
* Manage Users

---

## 🧱 Architecture Overview

```
Client (React + Tailwind)
        ↓
REST API (Express.js)
        ↓
MongoDB Database
```

* Frontend handles UI & state management
* Backend handles authentication, business logic & validation
* MongoDB manages persistent storage

---

## 🛠 Tech Stack

### Frontend

* React.js
* Tailwind CSS
* Axios
* React Router DOM

### Backend

* Node.js
* Express.js
* MongoDB
* Mongoose
* JSON Web Token (JWT)
* Bcrypt.js

---

## ⚙️ Local Development Setup

### 1️⃣ Clone the Repository

```bash
git clone https://github.com/AsishJoy/e-commerce-Website.git
cd e-commerce-Website
```

---

### 2️⃣ Backend Configuration

```bash
cd server
npm install
```

Create a `.env` file inside `server`:

```
PORT=5000
MONGO_URI=your_mongodb_uri
JWT_SECRET=your_super_secret_key
```

Start server:

```bash
npm run dev
```

---

### 3️⃣ Frontend Setup

```bash
cd client
npm install
npm start
```

App runs at:

```
Frontend → http://localhost:3000
Backend → http://localhost:5173
```

---

## 🔄 Order Flow Logic

1. User adds product to cart
2. User places order
3. Order stored in database
4. Admin updates status
5. User sees real-time status change

Status lifecycle:

```
Pending → Shipped → Delivered
```

---

## 🧪 API Design Philosophy

* RESTful routing
* Modular route separation
* Middleware-based authentication
* Clean controller structure
* Scalable folder organization

---

## 📁 Folder Structure

```
e-commerce-Website/
│
├── client/         # React Frontend
│   ├── components/
│   ├── pages/
│   └── services/
│
├── server/         # Node + Express Backend
│   ├── models/
│   ├── routes/
│   ├── middleware/
│   └── controllers/
│
└── README.md
```

---

## 🚀 Future Enhancements

* 💳 Payment Gateway Integration (Stripe / Razorpay)
* ⭐ Product Reviews & Ratings
* 📦 Inventory Tracking
* 📊 Admin Analytics Dashboard
* 🌍 Deployment (Docker + Cloud Hosting)

---

## 👨‍💻 Developer

**Asish Joy**
Full Stack Developer (MERN)
GitHub: [https://github.com/AsishJoy](https://github.com/AsishJoy)

---

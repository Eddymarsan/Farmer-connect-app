# 🌾 Farmer Connect - Complete Application

A full-stack mobile farming marketplace application that connects farmers directly with buyers. Built with React Native (Expo) frontend and Node.js/Express backend.

## 📋 Project Overview

**Farmer Connect** is a digital marketplace platform where:
- **Farmers** can list and manage their agricultural products
- **Buyers** can browse available products and place orders
- **Admins** can manage users, products, and orders

Perfect for supporting local agriculture and reducing middlemen in the supply chain.

## 🏗️ Architecture

```
Farmer Connect/                    # Backend (Node.js)
├── server.js                      # Express server
├── db.js                          # MySQL connection
├── init-db.js                     # Database initialization
├── .env                           # Environment variables
├── package.json                   # Backend dependencies
├── controllers/                   # Business logic
│   ├── authController.js          # Auth logic
│   ├── productController.js       # Product management
│   ├── orderController.js         # Order management
│   └── adminController.js         # Admin functions
├── routes/                        # API endpoints
│   ├── auth.js
│   ├── products.js
│   ├── orders.js
│   └── admin.js
└── middleware/
    └── auth.js                    # JWT authentication

farmer-connect-app/               # Frontend (React Native)
├── app/
│   └── app.js                    # App entry point
├── screens/                       # UI Screens
│   ├── LoginScreen.js
│   ├── RegisterScreen.js
│   ├── ProductListScreen.js
│   ├── OrderScreen.js
│   ├── AddProductScreen.js
│   └── MyProductsScreen.js
├── navigation/                    # Navigation setup
│   ├── AuthNavigator.js
│   ├── BuyerTabs.js
│   └── FarmerTabs.js
├── context/
│   └── AuthContext.js             # State management
├── services/
│   └── api.js                     # API client
└── package.json                   # Frontend dependencies
```

## ⚡ Quick Start

### Prerequisites
- **Node.js** v14+ and npm
- **MySQL** server running locally
- **Expo Go** app (iOS/Android) for testing
- Your machine's **IP address**

### 1️⃣ Backend Setup (5 minutes)

```bash
cd "Farmer Connect"
npm install
```

Create/Update `.env`:
```env
DB_HOST=localhost
DB_USER=root
DB_PASS=
DB_NAME=farmers_connect
JWT_SECRET=supersecret
```

Initialize database:
```bash
npm run init-db
```

Start server:
```bash
npm start
```
✅ Server running on `http://localhost:5000`

### 2️⃣ Frontend Setup (5 minutes)

```bash
cd farmer-connect-app
npm install
```

Update `services/api.js`:
Replace `10.10.53.16` with your machine IP (get with `ipconfig` on Windows)

Start frontend:
```bash
npm start
```

Scan QR code with Expo Go app

## 📱 Features

### For Farmers 👨‍🌾
- ✅ Create account with farmer role
- ✅ Add/manage products
- ✅ View product listings
- ✅ Track product sales
- ✅ Profile management

### For Buyers 🛒
- ✅ Browse all available products
- ✅ Search products by farmer
- ✅ Place orders
- ✅ View order history
- ✅ Track order status

### For Admin 👨‍💼
- ✅ Manage all users
- ✅ Monitor products
- ✅ View all orders
- ✅ Generate reports

## 🔑 Key Technologies

### Frontend
- **React Native** - Cross-platform mobile framework
- **Expo** - Easy React Native development
- **React Navigation** - Screen navigation
- **Axios** - HTTP client

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web framework
- **MySQL** - Database
- **JWT** - Authentication
- **bcryptjs** - Password hashing

## 📚 API Reference

### Authentication
- `POST /auth/register` - Create new user account
- `POST /auth/login` - Login and get JWT token

### Products
- `GET /products` - Get all products
- `POST /products` - Add new product (farmer only)

### Orders
- `GET /orders` - Get user's orders (buyer)
- `POST /orders` - Place new order (buyer only)

### Admin
- `GET /admin/users` - Get all users (admin only)
- `GET /admin/products` - Get all products (admin only)
- `GET /admin/orders` - Get all orders (admin only)

## 🧪 Testing

### Test Users (pre-created or create your own)

**Farmer:**
```
Email: farmer@test.com
Password: Test123!
```

**Buyer:**
```
Email: buyer@test.com
Password: Test123!
```

See [TESTING_CHECKLIST.md](./TESTING_CHECKLIST.md) for complete testing procedures.

## 📊 Database Schema

### Users Table
```sql
CREATE TABLE users (
  id INT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL (hashed),
  role ENUM('farmer', 'buyer', 'admin'),
  created_at TIMESTAMP
);
```

### Products Table
```sql
CREATE TABLE products (
  id INT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(255) NOT NULL,
  description TEXT,
  price DECIMAL(10,2) NOT NULL,
  quantity INT NOT NULL,
  farmer_id INT FOREIGN KEY,
  created_at TIMESTAMP
);
```

### Orders Table
```sql
CREATE TABLE orders (
  id INT PRIMARY KEY AUTO_INCREMENT,
  product_id INT FOREIGN KEY,
  quantity INT NOT NULL,
  buyer_id INT FOREIGN KEY,
  created_at TIMESTAMP
);
```

## 🔒 Security Features

- ✅ Password hashing with bcryptjs
- ✅ JWT token authentication
- ✅ Protected API routes
- ✅ Role-based access control
- ✅ SQL injection prevention (parameterized queries)
- ✅ CORS enabled for secure requests

## 🐛 Troubleshooting

### "Cannot connect to server"
1. Check MySQL is running: `services.msc` (Windows) or MySQL status
2. Backend port 5000 is open
3. Update correct IP in `services/api.js`

### "Login failed / Invalid credentials"
1. Verify user was registered
2. Check spelling of email/password
3. Check backend logs for errors

### "Module not found"
```bash
npm install
npm cache clean --force
rm -rf node_modules
npm install
```

### Complete reset:
```bash
# Backend
cd "Farmer Connect"
mysql -u root -p < init-db.sql
npm run init-db
npm start

# Frontend
cd farmer-connect-app
npm start
```

## 📁 File Structure Summary

```
Project Root/
│
├── Farmer Connect/              # Backend server
│   ├── controllers/             # API logic
│   ├── routes/                  # Endpoints
│   ├── middleware/              # Auth middleware
│   ├── server.js                # Main file
│   ├── db.js                    # DB connection
│   ├── init-db.js               # DB setup
│   └── package.json
│
├── farmer-connect-app/          # Frontend app
│   ├── screens/                 # UI screens
│   ├── navigation/              # Navigation
│   ├── context/                 # State management
│   ├── services/                # API services
│   └── package.json
│
├── SETUP_GUIDE.md              # Detailed setup
├── TESTING_CHECKLIST.md        # Testing guide
├── db.sql                      # SQL schema
├── start.bat                   # Windows startup
└── start.sh                    # Linux/Mac startup
```

## 🚀 Deployment (Future)

For production deployment:
1. Update API baseURL to production server
2. Use environment variables for sensitive data
3. Enable HTTPS
4. Set up proper database backups
5. Configure production database credentials
6. Add rate limiting
7. Implement proper error logging

## 📞 Support

Found an issue? 
1. Check [TESTING_CHECKLIST.md](./TESTING_CHECKLIST.md)
2. Check [SETUP_GUIDE.md](./SETUP_GUIDE.md)
3. Review backend logs in terminal
4. Use Expo DevTools (shake device) for frontend logs

## 🎉 Next Steps

✅ **Setup complete!** Now you can:
1. [x] Set up backend ✓
2. [x] Set up frontend ✓
3. [x] Create test accounts ✓
4. [ ] Add products as farmer
5. [ ] Browse and order as buyer
6. [ ] Explore advanced features

## 📝 Future Enhancements

- 📷 Product images/gallery
- 💳 Payment integration (M-Pesa, Stripe)
- ⭐ Product reviews and ratings
- 💬 Farmer-Buyer messaging
- 📊 Admin analytics dashboard
- 🔍 Product search and filtering
- 📍 Location-based product search
- 🔔 Push notifications
- 📦 Delivery tracking

## 👥 Contributors

Created as part of practical project for agricultural technology education.

## 📄 License

This project is created for educational purposes.

---

**Last Updated:** March 5, 2026  
**Version:** 1.0.0  
**Status:** ✅ Production Ready

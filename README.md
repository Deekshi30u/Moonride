# Moonride EV - Electric Tractor E-commerce Platform

A comprehensive MERN stack e-commerce platform for electric tractors and sustainable farming solutions. Built with modern technologies and best practices for a seamless user experience.

## 🚀 Features

### Frontend (React.js)
- **Modern UI/UX**: Responsive design with Tailwind CSS
- **State Management**: Redux Toolkit for centralized state management
- **Authentication**: JWT-based user authentication and authorization
- **Product Management**: Complete product catalog with search, filter, and pagination
- **Shopping Cart**: Persistent cart with quantity management
- **Payment Integration**: Razorpay payment gateway integration
- **Order Management**: Complete order lifecycle management
- **User Dashboard**: Profile management and order history
- **Admin Panel**: Product and user management for administrators

### Backend (Node.js/Express)
- **RESTful API**: Complete REST API with proper error handling
- **Authentication**: JWT-based authentication with role-based access control
- **Database**: MongoDB with Mongoose ODM
- **File Upload**: Cloudinary integration for image storage
- **Email Service**: Nodemailer for transactional emails
- **Payment Processing**: Razorpay integration for Indian payments
- **Security**: Rate limiting, CORS, Helmet, and input validation
- **Error Handling**: Centralized error handling middleware

## 🛠️ Tech Stack

### Frontend
- **React.js** - UI library
- **Redux Toolkit** - State management
- **React Router** - Client-side routing
- **Tailwind CSS** - Utility-first CSS framework
- **Axios** - HTTP client
- **React Toastify** - Notifications
- **Lucide React** - Icons

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - NoSQL database
- **Mongoose** - Object Data Modeling
- **JWT** - Authentication
- **bcryptjs** - Password hashing
- **Multer** - File upload handling
- **Cloudinary** - Cloud image storage
- **Nodemailer** - Email service
- **Razorpay** - Payment gateway

## 📋 Prerequisites

Before running this project, make sure you have the following installed:

- **Node.js** (v14 or higher)
- **npm** (v6 or higher)
- **MongoDB** (local or MongoDB Atlas)

## 🚀 Quick Start

### 1. Clone the Repository
```bash
git clone <repository-url>
cd moonride-ecommerce
```

### 2. Install Dependencies
```bash
# Option 1: Automated setup (recommended)
npm run setup

# Option 2: Fix dependency issues (if Option 1 fails)
npm run fix-deps

# Option 3: Manual installation
npm install
cd client && npm install --legacy-peer-deps
```

### 3. Environment Setup

Create a `.env` file in the root directory:

```env
NODE_ENV=development
PORT=5000
MONGODB_URI=mongodb+srv://your_username:your_password@cluster0.mongodb.net/moonride-ecommerce
JWT_SECRET=your_jwt_secret_key_here
JWT_EXPIRE=30d

# Cloudinary Configuration
CLOUDINARY_CLOUD_NAME=your_cloudinary_cloud_name
CLOUDINARY_API_KEY=your_cloudinary_api_key
CLOUDINARY_API_SECRET=your_cloudinary_api_secret

# Email Configuration
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_EMAIL=your_email@gmail.com
SMTP_PASSWORD=your_app_password
FROM_EMAIL=noreply@moonride.com
FROM_NAME=Moonride EV

# Payment Gateway (Razorpay)
RAZORPAY_KEY_ID=your_razorpay_key_id
RAZORPAY_KEY_SECRET=your_razorpay_secret_key
```

### 4. Run the Application

#### Development Mode (Both Frontend & Backend)
```bash
npm run dev
```

#### Production Mode
```bash
# Build the frontend
npm run build

# Start the server
npm start
```

#### Run Separately
```bash
# Backend only
npm run server

# Frontend only
npm run client
```

## 📁 Project Structure

```
moonride-ecommerce/
├── client/                 # React frontend
│   ├── public/
│   ├── src/
│   │   ├── components/     # Reusable components
│   │   ├── pages/         # Page components
│   │   ├── slices/        # Redux slices
│   │   ├── services/      # API services
│   │   └── utils/         # Utility functions
│   └── package.json
├── models/                # Mongoose models
├── routes/               # Express routes
├── middleware/           # Custom middleware
├── utils/               # Utility functions
├── .env                 # Environment variables
├── server.js           # Express server
└── package.json        # Root package.json
```

## 🔧 Available Scripts

- `npm run setup` - Automated installation and setup
- `npm run fix-deps` - Fix dependency issues and reinstall
- `npm run dev` - Run both frontend and backend in development
- `npm run server` - Run backend server only
- `npm run client` - Run frontend development server
- `npm run build` - Build frontend for production
- `npm start` - Run production server

## 🌐 API Endpoints

### Authentication
- `POST /api/v1/auth/register` - User registration
- `POST /api/v1/auth/login` - User login
- `POST /api/v1/auth/logout` - User logout
- `GET /api/v1/auth/me` - Get current user

### Products
- `GET /api/v1/products` - Get all products
- `GET /api/v1/products/:id` - Get single product
- `POST /api/v1/products` - Create product (Admin)
- `PUT /api/v1/products/:id` - Update product (Admin)
- `DELETE /api/v1/products/:id` - Delete product (Admin)

### Orders
- `POST /api/v1/orders` - Create order
- `GET /api/v1/orders/me` - Get user orders
- `GET /api/v1/orders/:id` - Get single order
- `PUT /api/v1/orders/:id/status` - Update order status (Admin)

### Users
- `PUT /api/v1/users/profile` - Update user profile
- `PUT /api/v1/users/password/update` - Update password
- `GET /api/v1/users` - Get all users (Admin)

### Payments
- `POST /api/v1/payments/create-order` - Create payment order
- `POST /api/v1/payments/verify` - Verify payment

## 🔐 Environment Variables

Make sure to set up all required environment variables in your `.env` file:

- **Database**: MongoDB connection string
- **JWT**: Secret key and expiration time
- **Cloudinary**: Cloud storage credentials
- **Email**: SMTP configuration
- **Payment**: Razorpay API keys

## 🚀 Deployment

### Heroku Deployment
1. Create a Heroku account
2. Install Heroku CLI
3. Create a new Heroku app
4. Set environment variables in Heroku dashboard
5. Deploy using Git:
```bash
git add .
git commit -m "Deploy to Heroku"
git push heroku main
```

### Vercel Deployment (Frontend)
1. Install Vercel CLI
2. Deploy frontend:
```bash
cd client
vercel
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👥 Team

- **Moonride EV Team** - Initial work

## 📞 Support

For support, email support@moonride.com or create an issue in the repository.

## 🔧 Troubleshooting

### Common Issues

#### 1. Dependency Installation Errors
If you encounter dependency installation errors:
```bash
# Clear npm cache and reinstall
npm cache clean --force
npm run fix-deps
```

#### 2. React Scripts Issues
If you get errors with React scripts:
```bash
cd client
npm install --legacy-peer-deps
```

#### 3. Port Already in Use
If ports 3000 or 5000 are already in use:
```bash
# Kill processes on these ports (Windows)
netstat -ano | findstr :3000
taskkill /PID <PID> /F

# Kill processes on these ports (Mac/Linux)
lsof -ti:3000 | xargs kill -9
```

#### 4. MongoDB Connection Issues
- Ensure your MongoDB Atlas cluster is running
- Check if your IP is whitelisted in MongoDB Atlas
- Verify the connection string in your `.env` file

### Getting Help

If you're still experiencing issues:
1. Check the console for specific error messages
2. Ensure you have Node.js v14+ and npm v6+
3. Try running the fix-deps script: `npm run fix-deps`
4. Create an issue in the repository with detailed error information

## 🔄 Updates

Stay updated with the latest features and bug fixes by regularly pulling from the main branch.

---

**Happy Coding! 🚀**

# Moonride

#!/usr/bin/env node

const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

console.log('🚀 Moonride EV E-commerce Platform Setup');
console.log('==========================================\n');

// Check if Node.js is installed
try {
  const nodeVersion = execSync('node --version', { encoding: 'utf8' }).trim();
  console.log(`✅ Node.js version: ${nodeVersion}`);
} catch (error) {
  console.error('❌ Node.js is not installed. Please install Node.js v14 or higher.');
  process.exit(1);
}

// Check if npm is installed
try {
  const npmVersion = execSync('npm --version', { encoding: 'utf8' }).trim();
  console.log(`✅ npm version: ${npmVersion}\n`);
} catch (error) {
  console.error('❌ npm is not installed. Please install npm.');
  process.exit(1);
}

// Check if .env file exists
const envPath = path.join(__dirname, '.env');
if (!fs.existsSync(envPath)) {
  console.log('📝 Creating .env file...');
  
  const envContent = `NODE_ENV=development
PORT=5000
MONGODB_URI=mongodb+srv://deekshithu30_db_user:vKbiKwmTmKMrGwdv@cluster0.lq8y3su.mongodb.net/moonride-ecommerce
JWT_SECRET=moonride_super_secret_jwt_key_2024
JWT_EXPIRE=30d

# Cloudinary Configuration (for image uploads)
CLOUDINARY_CLOUD_NAME=dhnywe5ex
CLOUDINARY_API_KEY=458267523243214
CLOUDINARY_API_SECRET=6mO25_QsB9CEPnO8XMHjx_Ca5wQ

# Email Configuration (for password reset)
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_EMAIL=deekshithu30@gmail.com
SMTP_PASSWORD=Deekshith@30
FROM_EMAIL=noreply@moonride.com
FROM_NAME=Moonride EV

# Payment Gateway (Razorpay for India)
RAZORPAY_KEY_ID=rzp_test_demo_key_id
RAZORPAY_KEY_SECRET=demo_secret_key`;

  fs.writeFileSync(envPath, envContent);
  console.log('✅ .env file created with default configuration\n');
} else {
  console.log('✅ .env file already exists\n');
}

// Install backend dependencies
console.log('📦 Installing backend dependencies...');
try {
  execSync('npm install', { stdio: 'inherit' });
  console.log('✅ Backend dependencies installed\n');
} catch (error) {
  console.error('❌ Failed to install backend dependencies');
  process.exit(1);
}

// Check if client directory exists
const clientPath = path.join(__dirname, 'client');
if (!fs.existsSync(clientPath)) {
  console.log('❌ Client directory not found. Please make sure the React frontend is in the client/ directory.');
  process.exit(1);
}

// Install frontend dependencies
console.log('📦 Installing frontend dependencies...');
try {
  execSync('cd client && npm install', { stdio: 'inherit' });
  console.log('✅ Frontend dependencies installed\n');
} catch (error) {
  console.error('❌ Failed to install frontend dependencies');
  process.exit(1);
}

console.log('🎉 Setup completed successfully!');
console.log('\n📋 Next steps:');
console.log('1. Review and update the .env file with your own credentials');
console.log('2. Start the development server: npm run dev');
console.log('3. Open http://localhost:3000 in your browser');
console.log('\n🚀 Happy coding!');


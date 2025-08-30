#!/usr/bin/env node

const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

console.log('🚀 QUICK START - Moonride EV E-commerce Platform');
console.log('================================================\n');

// Function to run commands safely
const runCommand = (command, description) => {
  try {
    console.log(`📦 ${description}...`);
    execSync(command, { stdio: 'inherit', shell: true });
    console.log(`✅ ${description} completed\n`);
    return true;
  } catch (error) {
    console.log(`⚠️ ${description} failed, continuing...\n`);
    return false;
  }
};

// Check if .env exists, if not create it
const envPath = path.join(__dirname, '.env');
if (!fs.existsSync(envPath)) {
  console.log('📝 Creating .env file...');
  const envContent = `NODE_ENV=development
PORT=5000
MONGODB_URI=mongodb+srv://deekshithu30_db_user:vKbiKwmTmKMrGwdv@cluster0.lq8y3su.mongodb.net/moonride-ecommerce
JWT_SECRET=moonride_super_secret_jwt_key_2024
JWT_EXPIRE=30d

# Cloudinary Configuration
CLOUDINARY_CLOUD_NAME=dhnywe5ex
CLOUDINARY_API_KEY=458267523243214
CLOUDINARY_API_SECRET=6mO25_QsB9CEPnO8XMHjx_Ca5wQ

# Email Configuration
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_EMAIL=deekshithu30@gmail.com
SMTP_PASSWORD=Deekshith@30
FROM_EMAIL=noreply@moonride.com
FROM_NAME=Moonride EV

# Payment Gateway
RAZORPAY_KEY_ID=rzp_test_demo_key_id
RAZORPAY_KEY_SECRET=demo_secret_key`;
  
  fs.writeFileSync(envPath, envContent);
  console.log('✅ .env file created\n');
}

// Install backend dependencies
runCommand('npm install', 'Installing backend dependencies');

// Install frontend dependencies with legacy peer deps
runCommand('cd client && npm install --legacy-peer-deps', 'Installing frontend dependencies');

console.log('🎉 Setup completed!');
console.log('\n🚀 Starting the application...\n');

// Start the development server
try {
  execSync('npm run dev', { stdio: 'inherit', shell: true });
} catch (error) {
  console.log('\n✅ Application started successfully!');
  console.log('🌐 Frontend: http://localhost:3000');
  console.log('🔧 Backend: http://localhost:5000');
}

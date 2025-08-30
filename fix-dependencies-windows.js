#!/usr/bin/env node

const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

console.log('🔧 Fixing Dependencies for Moonride EV E-commerce Platform (Windows)');
console.log('===================================================================\n');

// Function to run commands with error handling
const runCommand = (command, description) => {
  try {
    console.log(`📦 ${description}...`);
    execSync(command, { stdio: 'inherit', shell: true });
    console.log(`✅ ${description} completed successfully\n`);
    return true;
  } catch (error) {
    console.error(`❌ Failed to ${description.toLowerCase()}`);
    return false;
  }
};

// Clear npm cache
runCommand('npm cache clean --force', 'Clearing npm cache');

// Remove existing node_modules and package-lock files
const rootNodeModules = path.join(__dirname, 'node_modules');
const clientNodeModules = path.join(__dirname, 'client', 'node_modules');
const rootPackageLock = path.join(__dirname, 'package-lock.json');
const clientPackageLock = path.join(__dirname, 'client', 'package-lock.json');

if (fs.existsSync(rootNodeModules)) {
  console.log('🗑️ Removing root node_modules...');
  execSync(`rmdir /s /q "${rootNodeModules}"`, { stdio: 'inherit', shell: true });
}

if (fs.existsSync(clientNodeModules)) {
  console.log('🗑️ Removing client node_modules...');
  execSync(`rmdir /s /q "${clientNodeModules}"`, { stdio: 'inherit', shell: true });
}

if (fs.existsSync(rootPackageLock)) {
  console.log('🗑️ Removing root package-lock.json...');
  fs.unlinkSync(rootPackageLock);
}

if (fs.existsSync(clientPackageLock)) {
  console.log('🗑️ Removing client package-lock.json...');
  fs.unlinkSync(clientPackageLock);
}

console.log('');

// Install backend dependencies
if (!runCommand('npm install', 'Installing backend dependencies')) {
  console.error('❌ Backend installation failed. Please check your Node.js and npm versions.');
  process.exit(1);
}

// Install frontend dependencies
if (!runCommand('cd client && npm install', 'Installing frontend dependencies')) {
  console.error('❌ Frontend installation failed. Trying alternative approach...');
  
  // Try with legacy peer deps
  if (!runCommand('cd client && npm install --legacy-peer-deps', 'Installing frontend dependencies with legacy peer deps')) {
    console.error('❌ Frontend installation still failed. Please check the error messages above.');
    process.exit(1);
  }
}

console.log('🎉 All dependencies fixed successfully!');
console.log('\n📋 Next steps:');
console.log('1. Start the development server: npm run dev');
console.log('2. Open http://localhost:3000 in your browser');
console.log('3. The backend will run on http://localhost:5000');
console.log('\n🚀 Happy coding!');

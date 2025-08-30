@echo off
echo 🚀 Starting Moonride EV E-commerce Platform...
echo.

REM Create .env file if it doesn't exist
if not exist ".env" (
    echo 📝 Creating .env file...
    echo NODE_ENV=development > .env
    echo PORT=5000 >> .env
    echo MONGODB_URI=mongodb+srv://deekshithu30_db_user:vKbiKwmTmKMrGwdv@cluster0.lq8y3su.mongodb.net/moonride-ecommerce >> .env
    echo JWT_SECRET=moonride_super_secret_jwt_key_2024 >> .env
    echo JWT_EXPIRE=30d >> .env
    echo. >> .env
    echo # Cloudinary Configuration >> .env
    echo CLOUDINARY_CLOUD_NAME=dhnywe5ex >> .env
    echo CLOUDINARY_API_KEY=458267523243214 >> .env
    echo CLOUDINARY_API_SECRET=6mO25_QsB9CEPnO8XMHjx_Ca5wQ >> .env
    echo. >> .env
    echo # Email Configuration >> .env
    echo SMTP_HOST=smtp.gmail.com >> .env
    echo SMTP_PORT=587 >> .env
    echo SMTP_EMAIL=deekshithu30@gmail.com >> .env
    echo SMTP_PASSWORD=Deekshith@30 >> .env
    echo FROM_EMAIL=noreply@moonride.com >> .env
    echo FROM_NAME=Moonride EV >> .env
    echo. >> .env
    echo # Payment Gateway >> .env
    echo RAZORPAY_KEY_ID=rzp_test_demo_key_id >> .env
    echo RAZORPAY_KEY_SECRET=demo_secret_key >> .env
    echo ✅ .env file created
    echo.
)

REM Install backend dependencies
echo 📦 Installing backend dependencies...
call npm install
if %errorlevel% neq 0 (
    echo ❌ Backend installation failed
    pause
    exit /b 1
)
echo ✅ Backend dependencies installed
echo.

REM Install frontend dependencies
echo 📦 Installing frontend dependencies...
cd client
call npm install --legacy-peer-deps
if %errorlevel% neq 0 (
    echo ❌ Frontend installation failed
    pause
    exit /b 1
)
echo ✅ Frontend dependencies installed
echo.

REM Go back to root directory
cd ..

echo 🎉 Setup completed!
echo.
echo 🚀 Starting the application...
echo 🌐 Frontend will be available at: http://localhost:3000
echo 🔧 Backend will be available at: http://localhost:5000
echo.

REM Start the development server
call npm run dev

pause

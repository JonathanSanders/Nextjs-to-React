
@echo off
REM JoyTrans Setup Script for Windows
echo 🚀 Setting up JoyTrans...

REM Check if Node.js is installed
node --version >nul 2>&1
if errorlevel 1 (
    echo ❌ Node.js is not installed. Please install Node.js from https://nodejs.org/
    pause
    exit /b 1
)

echo ✅ Node.js found: 
node --version

REM Check if Yarn is installed
yarn --version >nul 2>&1
if errorlevel 1 (
    echo 📦 Installing Yarn...
    npm install -g yarn
) else (
    echo ✅ Yarn found:
    yarn --version
)

REM Navigate to app directory
cd app

REM Install dependencies
echo 📦 Installing dependencies...
yarn install

if errorlevel 1 (
    echo ❌ Failed to install dependencies. Please check the error messages above.
    pause
    exit /b 1
)

echo ✅ Dependencies installed successfully!
echo.
echo 🎉 Setup complete! You can now:
echo    cd app
echo    yarn dev
echo.
echo The site will be available at http://localhost:3000
echo.
echo 💡 For VS Code users:
echo    - Open this folder in VS Code
echo    - Install recommended extensions when prompted
echo    - Use F5 to start debugging
echo.
pause

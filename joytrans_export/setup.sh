
#!/bin/bash

# JoyTrans Setup Script for macOS/Linux
echo "🚀 Setting up JoyTrans..."

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js from https://nodejs.org/"
    exit 1
fi

# Check Node version
NODE_VERSION=$(node --version | cut -d'v' -f2 | cut -d'.' -f1)
if [ "$NODE_VERSION" -lt 18 ]; then
    echo "❌ Node.js version 18 or higher is required. Current version: $(node --version)"
    exit 1
fi

echo "✅ Node.js $(node --version) found"

# Check if Yarn is installed, install if not
if ! command -v yarn &> /dev/null; then
    echo "📦 Installing Yarn..."
    npm install -g yarn
else
    echo "✅ Yarn $(yarn --version) found"
fi

# Navigate to app directory
cd app

# Install dependencies
echo "📦 Installing dependencies..."
yarn install

if [ $? -eq 0 ]; then
    echo "✅ Dependencies installed successfully!"
    echo ""
    echo "🎉 Setup complete! You can now:"
    echo "   cd app"
    echo "   yarn dev"
    echo ""
    echo "The site will be available at http://localhost:3000"
    echo ""
    echo "💡 For VS Code users:"
    echo "   - Open this folder in VS Code"
    echo "   - Install recommended extensions when prompted"
    echo "   - Use F5 to start debugging"
else
    echo "❌ Failed to install dependencies. Please check the error messages above."
    exit 1
fi

#!/bin/bash

# Ionic WebView App - Setup Script (Unix/Mac)
# Run: chmod +x setup.sh && ./setup.sh

echo "========================================"
echo "🚀 Ionic WebView App Setup"
echo "========================================"
echo ""

# Check Node.js
echo "Checking Node.js..."
if command -v node &> /dev/null; then
    NODE_VERSION=$(node --version)
    echo "✅ Node.js installed: $NODE_VERSION"
else
    echo "❌ Node.js not found. Please install from https://nodejs.org"
    exit 1
fi

# Check npm
echo "Checking npm..."
if command -v npm &> /dev/null; then
    NPM_VERSION=$(npm --version)
    echo "✅ npm installed: v$NPM_VERSION"
else
    echo "❌ npm not found"
    exit 1
fi

echo ""
echo "Installing dependencies..."
npm install

if [ $? -eq 0 ]; then
    echo "✅ Dependencies installed successfully!"
else
    echo "❌ Failed to install dependencies"
    exit 1
fi

echo ""
echo "Installing Ionic CLI globally (if not already installed)..."
if ! npm list -g @ionic/cli &> /dev/null; then
    npm install -g @ionic/cli
    echo "✅ Ionic CLI installed"
else
    echo "✅ Ionic CLI already installed"
fi

echo ""
echo "========================================"
echo "✅ Setup Complete!"
echo "========================================"
echo ""
echo "Next steps:"
echo "1. Edit src/app/home/home.page.ts and set your webviewUrl"
echo "2. Run: npm start (to test in browser)"
echo "3. Run: npm run build (to build for production)"
echo ""
echo "For mobile platforms:"
echo "• Android: npx cap add android && npx cap open android"
echo "• iOS: npx cap add ios && npx cap open ios"
echo ""
echo "See README.md for full documentation"

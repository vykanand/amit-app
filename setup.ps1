# Ionic WebView App - Setup Script
# Run this script to set up the project

Write-Host "========================================" -ForegroundColor Cyan
Write-Host "🚀 Ionic WebView App Setup" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

# Check Node.js
Write-Host "Checking Node.js..." -ForegroundColor Yellow
if (Get-Command node -ErrorAction SilentlyContinue) {
    $nodeVersion = node --version
    Write-Host "✅ Node.js installed: $nodeVersion" -ForegroundColor Green
} else {
    Write-Host "❌ Node.js not found. Please install Node.js from https://nodejs.org" -ForegroundColor Red
    exit 1
}

# Check npm
Write-Host "Checking npm..." -ForegroundColor Yellow
if (Get-Command npm -ErrorAction SilentlyContinue) {
    $npmVersion = npm --version
    Write-Host "✅ npm installed: v$npmVersion" -ForegroundColor Green
} else {
    Write-Host "❌ npm not found" -ForegroundColor Red
    exit 1
}

Write-Host ""
Write-Host "Installing dependencies..." -ForegroundColor Yellow
npm install

if ($LASTEXITCODE -eq 0) {
    Write-Host "✅ Dependencies installed successfully!" -ForegroundColor Green
} else {
    Write-Host "❌ Failed to install dependencies" -ForegroundColor Red
    exit 1
}

Write-Host ""
Write-Host "Installing Ionic CLI globally (if not already installed)..." -ForegroundColor Yellow
npm list -g @ionic/cli | Out-Null
if ($LASTEXITCODE -ne 0) {
    npm install -g @ionic/cli
    Write-Host "✅ Ionic CLI installed" -ForegroundColor Green
} else {
    Write-Host "✅ Ionic CLI already installed" -ForegroundColor Green
}

Write-Host ""
Write-Host "========================================" -ForegroundColor Cyan
Write-Host "✅ Setup Complete!" -ForegroundColor Green
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""
Write-Host "Next steps:" -ForegroundColor Yellow
Write-Host "1. Edit src/app/home/home.page.ts and set your webviewUrl" -ForegroundColor White
Write-Host "2. Run: npm start (to test in browser)" -ForegroundColor White
Write-Host "3. Run: npm run build (to build for production)" -ForegroundColor White
Write-Host ""
Write-Host "For mobile platforms:" -ForegroundColor Yellow
Write-Host "• Android: npx cap add android && npx cap open android" -ForegroundColor White
Write-Host "• iOS: npx cap add ios && npx cap open ios" -ForegroundColor White
Write-Host ""
Write-Host "See README.md for full documentation" -ForegroundColor Cyan

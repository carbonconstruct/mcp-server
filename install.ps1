# CarbonConstruct MCP Server - Windows Installation Script
# Run this in PowerShell

Write-Host "=================================" -ForegroundColor Cyan
Write-Host "CarbonConstruct MCP Server Setup" -ForegroundColor Cyan
Write-Host "=================================" -ForegroundColor Cyan
Write-Host ""

# Check Node.js is installed
Write-Host "Checking Node.js..." -ForegroundColor Yellow
try {
    $nodeVersion = node --version
    Write-Host "✓ Node.js found: $nodeVersion" -ForegroundColor Green
} catch {
    Write-Host "✗ Node.js not found!" -ForegroundColor Red
    Write-Host "Please install from: https://nodejs.org/" -ForegroundColor Yellow
    exit 1
}

# Check npm is installed
Write-Host "Checking npm..." -ForegroundColor Yellow
try {
    $npmVersion = npm --version
    Write-Host "✓ npm found: $npmVersion" -ForegroundColor Green
} catch {
    Write-Host "✗ npm not found!" -ForegroundColor Red
    exit 1
}

Write-Host ""

# Install dependencies
Write-Host "Installing dependencies..." -ForegroundColor Yellow
npm install
if ($LASTEXITCODE -ne 0) {
    Write-Host "✗ Installation failed!" -ForegroundColor Red
    exit 1
}
Write-Host "✓ Dependencies installed" -ForegroundColor Green
Write-Host ""

# Build project
Write-Host "Building project..." -ForegroundColor Yellow
npm run build
if ($LASTEXITCODE -ne 0) {
    Write-Host "✗ Build failed!" -ForegroundColor Red
    exit 1
}
Write-Host "✓ Build successful" -ForegroundColor Green
Write-Host ""

# Check build output
if (Test-Path "build\index.js") {
    Write-Host "✓ Build output verified: build\index.js exists" -ForegroundColor Green
} else {
    Write-Host "✗ Build output not found!" -ForegroundColor Red
    exit 1
}

Write-Host ""
Write-Host "=================================" -ForegroundColor Cyan
Write-Host "Installation Complete! ✓" -ForegroundColor Green
Write-Host "=================================" -ForegroundColor Cyan
Write-Host ""

# Show next steps
Write-Host "Next Steps:" -ForegroundColor Yellow
Write-Host ""
Write-Host "1. Test the server:" -ForegroundColor White
Write-Host "   npm run inspector" -ForegroundColor Cyan
Write-Host ""
Write-Host "2. Configure Claude Desktop:" -ForegroundColor White
$currentPath = (Get-Location).Path
$configPath = "$env:APPDATA\Claude\claude_desktop_config.json"
Write-Host "   Edit: $configPath" -ForegroundColor Cyan
Write-Host ""
Write-Host "   Add this configuration:" -ForegroundColor White
Write-Host '   {' -ForegroundColor Gray
Write-Host '     "mcpServers": {' -ForegroundColor Gray
Write-Host '       "carbonconstruct": {' -ForegroundColor Gray
Write-Host '         "command": "node",' -ForegroundColor Gray
Write-Host "         `"args`": [`"$currentPath\build\index.js`"]" -ForegroundColor Gray
Write-Host '       }' -ForegroundColor Gray
Write-Host '     }' -ForegroundColor Gray
Write-Host '   }' -ForegroundColor Gray
Write-Host ""
Write-Host "3. Restart Claude Desktop" -ForegroundColor White
Write-Host ""
Write-Host "For detailed help, see INSTALL_WINDOWS.md" -ForegroundColor Yellow
Write-Host ""

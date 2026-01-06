$ErrorActionPreference = "Stop"

Write-Host "🚀 STARTING ECY PRODUCTION SYSTEM..." -ForegroundColor Green

# 1. Start Revenue Engine (Backend)
Write-Host "Starting Revenue Engine (Port 3001)..." -ForegroundColor Cyan
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd 'c:\Users\ECY\Desktop\eCy\revenue-engine'; npm run start"

# 2. Check & Start Apex Dashboard (Frontend)
$apexPath = "c:\Users\ECY\Desktop\eCy\ssrgp-apex"
if (-not (Test-Path "$apexPath\out")) {
    Write-Host "⚠️  Apex build not found. Building now..." -ForegroundColor Yellow
    Start-Process powershell -ArgumentList "-Command", "cd '$apexPath'; npm run build" -Wait
}

Write-Host "Starting Apex Dashboard (Port 3000)..." -ForegroundColor Cyan
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd '$apexPath'; npm run start"

# 3. Start TubeGenius Control (Frontend) - Keeping as Dev for now if not critical, or switch to start if ready.
# Assuming dev for safety unless verified.
Write-Host "Starting TubeGenius Control (Port 5173)..." -ForegroundColor Cyan
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd 'c:\Users\ECY\Desktop\eCy\tubegenius-ai---autonomous-content-engine'; npm run dev"

Write-Host "✅ ALL SYSTEMS GO!" -ForegroundColor Green
Write-Host "• Backend: http://localhost:3001"
Write-Host "• Dashboard: http://localhost:3000 (Static Production)"
Write-Host "• Control: http://localhost:5173"

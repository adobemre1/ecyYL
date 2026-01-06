@echo off
echo Starting E2E Test Suite...

:: Kill process on port 3000
for /f "tokens=5" %%a in ('netstat -aon ^| find ":3000" ^| find "LISTENING"') do (
    echo Killing process on port 3000...
    taskkill /f /pid %%a >nul 2>&1
)

echo Building Next.js project...
call npm run build
if %errorlevel% neq 0 (
    echo Build failed!
    exit /b %errorlevel%
)

echo Running Playwright Tests...
call npm run test:e2e
if %errorlevel% neq 0 (
    echo Tests failed!
    exit /b %errorlevel%
)

echo All tests passed successfully!

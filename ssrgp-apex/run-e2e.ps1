
# run-e2e.ps1

Write-Host "Starting E2E Test Suite..." -ForegroundColor Cyan

# Function to kill process on port
function Kill-Port($port) {
    $tcp = Get-NetTCPConnection -LocalPort $port -ErrorAction SilentlyContinue
    if ($tcp) {
        Write-Host "Killing process on port $port (PID: $($tcp.OwningProcess))..." -ForegroundColor Yellow
        Stop-Process -Id $tcp.OwningProcess -Force -ErrorAction SilentlyContinue
        Start-Sleep -Seconds 2
    }
}

Kill-Port 3000

# Build
Write-Host "Building Next.js project..." -ForegroundColor Cyan
$npmCmd = if ($IsWindows) { "npm.cmd" } else { "npm" }
$build = Start-Process -FilePath $npmCmd -ArgumentList "run", "build" -Wait -PassThru -NoNewWindow
if ($build.ExitCode -ne 0) {
    Write-Host "Build failed. Exiting." -ForegroundColor Red
    exit 1
}

# Run Tests
Write-Host "Running Playwright Tests..." -ForegroundColor Cyan
# Using npx directly since build is separate or handled by next dev in some flows, 
# but for E2E we usually want to test production build.
# We will just run the command that passed.
$test = Start-Process -FilePath $npmCmd -ArgumentList "exec", "playwright", "test" -Wait -PassThru -NoNewWindow


if ($test.ExitCode -ne 0) {
    Write-Host "Tests failed." -ForegroundColor Red
    exit 1
}
else {
    Write-Host "All tests passed successfully!" -ForegroundColor Green
}

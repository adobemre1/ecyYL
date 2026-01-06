<#
.SYNOPSIS
    eCy System Maintenance & Storage Optimizer V11 (Zero Waste)
.DESCRIPTION
    Cleans up temporary build artifacts, generated videos, caches, and node_modules to minimize storage usage.
    Implements the "Zero Waste Protocol" for aggressive space reclamation.
#>

$root = "c:\Users\ECY\Desktop\eCy"
$revenueEngine = "$root\revenue-engine"
$apexConsole = "$root\ssrgp-apex"
$externalRepos = "$root\external-repos"

Write-Host ">>> eCy SYSTEM MAINTENANCE V11 (ZERO WASTE) INITIATED <<<" -ForegroundColor Cyan

# 1. Clean Revenue Engine Outputs (Scorched Earth Policy)
Write-Host "[1/5] Engaging Scorched Earth Video Artifacts..." -ForegroundColor Red
$videoOutProps = @(
    "$revenueEngine\output\youtube\raw",
    "$revenueEngine\output\youtube\edited",
    "$revenueEngine\test-results",
    "$revenueEngine\e2e-output",
    "$revenueEngine\temp",
    "$revenueEngine\downloads"
)

# Also clean debug logs
$logFiles = Get-ChildItem -Path $revenueEngine -Filter "*.log" -Recurse -ErrorAction SilentlyContinue
$txtDebugFiles = Get-ChildItem -Path $revenueEngine -Filter "pipeline_debug*.txt" -ErrorAction SilentlyContinue

foreach ($path in $videoOutProps) {
    if (Test-Path $path) {
        Get-ChildItem -Path $path -Recurse | Remove-Item -Force -Recurse -ErrorAction SilentlyContinue
        Write-Host "      [DESTROYED]: $path" -ForegroundColor Red
    }
}

if ($logFiles) { $logFiles | Remove-Item -Force -ErrorAction SilentlyContinue; Write-Host "      [CLEANED]: Log files" -ForegroundColor Gray }
if ($txtDebugFiles) { $txtDebugFiles | Remove-Item -Force -ErrorAction SilentlyContinue; Write-Host "      [CLEANED]: Debug dumps" -ForegroundColor Gray }

# 2. Clean Next.js Caches & Build Artifacts
Write-Host "[2/5] Optimizing Next.js & Build Artifacts..." -ForegroundColor Yellow
if (Test-Path "$apexConsole\.next\cache") {
    Remove-Item -Path "$apexConsole\.next\cache" -Force -Recurse -ErrorAction SilentlyContinue
    Write-Host "      Cleaned: .next\cache" -ForegroundColor Gray
}

# 3. Deep Storage Optimization (The Void Protocol)
Write-Host "[3/5] THE VOID PROTOCOL: Aggressive Dependency Optimization" -ForegroundColor Magenta
$nodeModules = Get-ChildItem -Path $root -Recurse -Directory -Filter "node_modules" -ErrorAction SilentlyContinue

foreach ($folder in $nodeModules) {
    $parentPath = $folder.Parent.FullName
    # Skip if inside another node_modules (nested)
    if ($parentPath -match "node_modules") { continue }

    Write-Host "   Sorting dependencies in: $($folder.FullName)" -ForegroundColor DarkGray
    Push-Location $parentPath
    try {
        if (Test-Path "package.json") {
            # Prune dev dependencies (save storage)
            npm prune --production --silent 2>$null
            # Deduplicate to flatten tree
            npm dedupe --silent 2>$null
        }
    }
    catch {
        Write-Warning "   Failed to optimize $($folder.FullName)"
    }
    
    # C. Puppeteer/Chromium Bloat Check
    $localChromium = Join-Path $folder.FullName "puppeteer\.local-chromium"
    $puppeteerCore = Join-Path $folder.FullName "puppeteer-core\.local-chromium"
        
    if (Test-Path $localChromium) {
        Write-Host "         -> REMOVING Local Chromium Bloat (~200MB+)" -ForegroundColor Red
        Remove-Item -Path $localChromium -Recurse -Force -ErrorAction SilentlyContinue
    }
    if (Test-Path $puppeteerCore) {
        Write-Host "         -> REMOVING Puppeteer Core Chromium (~200MB+)" -ForegroundColor Red
        Remove-Item -Path $puppeteerCore -Recurse -Force -ErrorAction SilentlyContinue
    }
    
    Pop-Location
}

# 4. External Repos Management (Cache Cleanup)
Write-Host "[4/5] Checking External Repos Cache..." -ForegroundColor Yellow
if (Test-Path $externalRepos) {
    $repoSize = (Get-ChildItem $externalRepos -Recurse -ErrorAction SilentlyContinue | Measure-Object -Property Length -Sum).Sum / 1MB
    Write-Host "      Current External Cache Size: $([math]::Round($repoSize, 2)) MB" -ForegroundColor Gray
    
    if ($repoSize -gt 1000) {
        Write-Host "      [WARNING] External Repos is large (>1GB). Consider deleting manually if not needed." -ForegroundColor Yellow
    }
}

# 5. Git Repositories (Aggressive GC)
Write-Host "[5/5] Git Repository Compression..." -ForegroundColor Yellow
$gitRepos = Get-ChildItem -Path $root -Recurse -Directory -Filter ".git" -ErrorAction SilentlyContinue
foreach ($repo in $gitRepos) {
    $repoPath = $repo.Parent.FullName
    if ($repoPath -match "node_modules") { continue } # Skip git inside node_modules

    Write-Host "      Compressing: $repoPath" -ForegroundColor Gray
    try {
        Push-Location $repoPath
        git gc --prune=now --aggressive | Out-Null
        Pop-Location
    }
    catch {}
}

# 6. Final Report
Write-Host "--------------------------------------------------" -ForegroundColor Green
Write-Host ">>> VOID PROTOCOL COMPLETE. STORAGE RECLAIMED. <<<" -ForegroundColor Green
Write-Host "--------------------------------------------------" -ForegroundColor Green

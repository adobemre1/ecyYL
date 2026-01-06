<#
.SYNOPSIS
    eCy Universal Bridge - Terminal Sync Protocol
.DESCRIPTION
    Mirrors this PowerShell session with the eCy Web Console.
#>

$LogFile = "$(Get-Location)/../.e2e-logs"
$CommandBuffer = "$(Get-Location)/../.e2e-cmds"

Write-Host ">>> eCy UNIVERSAL BRIDGE ONLINE <<<" -ForegroundColor Cyan
Write-Host ">>> MIRRORING ACTIVE: LOCAL <-> WEB <<<" -ForegroundColor Yellow

# Ensure files exist
if (!(Test-Path $LogFile)) { New-Item $LogFile -ItemType File }
if (!(Test-Path $CommandBuffer)) { New-Item $CommandBuffer -ItemType File }

# Function to write output to both terminal and web log
function Write-Bridge($text) {
    Write-Host $text
    $timestamp = Get-Date -Format "HH:mm:ss"
    "[$timestamp] [LOCAL] $text" | Out-File -FilePath $LogFile -Append -Encoding utf8
}

# Main Loop
while ($true) {
    # 1. Check for remote commands from the Web Console
    $remoteCmd = Get-Content $CommandBuffer -Raw
    if ($remoteCmd -and $remoteCmd.Trim()) {
        Write-Bridge "> EXEC REMOTE: $remoteCmd"
        try {
            Invoke-Expression $remoteCmd | Out-String | ForEach-Object { Write-Bridge $_ }
        }
        catch {
            Write-Bridge "ERROR: $($_.Exception.Message)"
        }
        Clear-Content $CommandBuffer
    }

    # 2. Accept local input and sync
    $localCmd = Read-Host "eCy@LOCAL"
    if ($localCmd) {
        Write-Bridge "> $localCmd"
        try {
            Invoke-Expression $localCmd | Out-String | ForEach-Object { Write-Bridge $_ }
        }
        catch {
            Write-Bridge "ERROR: $($_.Exception.Message)"
        }
    }

    Start-Sleep -Milliseconds 500
}

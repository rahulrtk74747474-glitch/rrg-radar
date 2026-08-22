$ErrorActionPreference = "Stop"

$appRoot = Split-Path -Parent $MyInvocation.MyCommand.Path
$pidFile = Join-Path $appRoot ".rrg-radar.pid"

if (-not (Test-Path $pidFile)) {
    Write-Host "RRG Radar is not running, or its process file is missing."
    exit 0
}

$serverPid = Get-Content $pidFile | Select-Object -First 1
$server = Get-Process -Id $serverPid -ErrorAction SilentlyContinue

if ($server) {
    Stop-Process -Id $serverPid
    Write-Host "RRG Radar stopped."
}
else {
    Write-Host "RRG Radar was already stopped."
}

Remove-Item $pidFile -ErrorAction SilentlyContinue

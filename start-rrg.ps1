$ErrorActionPreference = "Stop"

$appRoot = Split-Path -Parent $MyInvocation.MyCommand.Path
$appUrl = "http://127.0.0.1:4173"
$pidFile = Join-Path $appRoot ".rrg-radar.pid"

Set-Location $appRoot

$existingListener = Get-NetTCPConnection -LocalPort 4173 -State Listen -ErrorAction SilentlyContinue
if ($existingListener) {
    Write-Host "RRG Radar is already running at $appUrl"
    Start-Process $appUrl
    exit 0
}

$nodeCommand = Get-Command node -ErrorAction SilentlyContinue
if (-not $nodeCommand) {
    throw "Node.js is not installed. Install Node.js LTS from https://nodejs.org and run this command again."
}

$server = Start-Process `
    -FilePath $nodeCommand.Source `
    -ArgumentList "scripts/serve.mjs" `
    -WorkingDirectory $appRoot `
    -WindowStyle Hidden `
    -PassThru

Set-Content -Path $pidFile -Value $server.Id

$ready = $false
for ($attempt = 0; $attempt -lt 40; $attempt++) {
    try {
        $response = Invoke-WebRequest -Uri $appUrl -UseBasicParsing -TimeoutSec 1
        if ($response.StatusCode -eq 200) {
            $ready = $true
            break
        }
    }
    catch {
        Start-Sleep -Milliseconds 250
    }
}

if (-not $ready) {
    Stop-Process -Id $server.Id -Force -ErrorAction SilentlyContinue
    Remove-Item $pidFile -ErrorAction SilentlyContinue
    throw "RRG Radar did not start correctly."
}

Start-Process $appUrl
Write-Host "RRG Radar started at $appUrl"
Write-Host "Run .\stop-rrg.ps1 when you want to stop the local server."

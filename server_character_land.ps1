# 포트 상태 확인 / 이 프로젝트의 서버만 중지
param([string]$Action = "check")
$port = 8080
$root = $PSScriptRoot
$listen = @(Get-NetTCPConnection -LocalPort $port -State Listen -ErrorAction SilentlyContinue)
$mine = @(); $other = @()
foreach ($c in $listen) {
    $p = Get-CimInstance Win32_Process -Filter "ProcessId=$($c.OwningProcess)"
    if ($p -and $p.CommandLine -like "*http.server $port*" -and $p.CommandLine -like "*$root*") { $mine += $c.OwningProcess } else { $other += $c.OwningProcess }
}
if ($Action -eq "stop") {
    if (-not $mine) { Write-Host "Character Land server is not running."; if ($other) { Write-Host "Port $port is used by another program (PID $($other -join ', ')). Left untouched." }; exit 0 }
    $mine | Select-Object -Unique | ForEach-Object { Stop-Process -Id $_ -Force; Write-Host "Stopped PID $_" }
    exit 0
}
if ($mine) { exit 1 }
if ($other) { exit 2 }
exit 0

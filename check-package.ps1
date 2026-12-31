$ErrorActionPreference = 'Stop'
Set-Location $PSScriptRoot
$exe = (Resolve-Path dist\ArmoredPatrol.exe).Path
$launcher = Start-Process -FilePath $exe -WindowStyle Hidden -PassThru
$timer = [Diagnostics.Stopwatch]::StartNew()
$game = $null
do {
  Start-Sleep -Milliseconds 500
  $game = Get-CimInstance Win32_Process -Filter "ParentProcessId = $($launcher.Id) AND Name = 'ArmoredPatrol.exe'" | Select-Object -First 1
} until ($game -or $timer.Elapsed.TotalSeconds -gt 40 -or $launcher.HasExited)
if (!$game) {throw "Game process not found"}
$running = Get-Process -Id $game.ProcessId
try {
  $html = Join-Path (Split-Path $game.ExecutablePath) "resources\app\index.html"
  if ((Get-FileHash -LiteralPath $html).Hash -ne (Get-FileHash dist\ArmoredPatrol.html).Hash) {throw 'HTML differs'}
  Write-Output "Web and desktop HTML match"
  do {
    Start-Sleep -Milliseconds 500
    $running.Refresh()
  } until ($running.MainWindowTitle -or $timer.Elapsed.TotalSeconds -gt 55)
  Write-Output $running.MainWindowTitle
  if (!$running.MainWindowTitle) {throw "No window"}
} finally {
  $running.CloseMainWindow()
  $launcher.WaitForExit(15000)
}

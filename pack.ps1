$ErrorActionPreference = 'Stop'
Set-Location $PSScriptRoot
$zip = "$env:LOCALAPPDATA\electron\Cache\electron-v31.7.7-win32-x64.zip"
$nsis = "$env:LOCALAPPDATA\electron-builder\Cache\nsis\nsis-3.0.4.1\makensis.exe"
$edit = "$env:LOCALAPPDATA\electron-builder\Cache\winCodeSign\winCodeSign-2.6.0\rcedit-x64.exe"
if (!(Test-Path work/patrol/ArmoredPatrol.exe)) {
  New-Item -ItemType Directory -Force work/patrol | Out-Null
  tar -xf $zip -C work/patrol
  if ($LASTEXITCODE) {throw 'Cannot extract Electron'}
  Rename-Item work/patrol/electron.exe ArmoredPatrol.exe
}
New-Item -ItemType Directory -Force work/patrol/resources/app | Out-Null
node build.cjs
if ($LASTEXITCODE) {throw 'Cannot build HTML'}
Add-Type -AssemblyName System.Drawing
$bmp = [System.Drawing.Bitmap]::new(128,128)
$g = [Drawing.Graphics]::FromImage($bmp)
$g.Clear([Drawing.Color]::FromArgb(16,28,40))
$g.SmoothingMode = 'AntiAlias'
$brush=[Drawing.SolidBrush]::new([Drawing.Color]::FromArgb(255,131,45))
$g.FillPolygon($brush,[Drawing.Point[]]@('9,21','119,21','108,41','20,41'))
$g.FillPolygon($brush,[Drawing.Point[]]@('24,50','104,50','93,70','35,70'))
$g.FillPolygon($brush,[Drawing.Point[]]@('41,79','87,79','64,114'))
$icon=[Drawing.Icon]::FromHandle($bmp.GetHicon())
$out=[IO.File]::Create((Join-Path $PSScriptRoot 'work\icon.ico'))
$icon.Save($out)
$out.Close()
$g.Dispose()
$bmp.Dispose()
& $edit work/patrol/ArmoredPatrol.exe --set-icon work/icon.ico --set-version-string ProductName ArmoredPatrol --set-version-string FileDescription ArmoredPatrol
if ($LASTEXITCODE) {throw 'Icon error'}
& $nsis /V2 src\portable.nsi
if ($LASTEXITCODE) {throw 'Packaging error'}
Get-ChildItem dist

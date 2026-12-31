Unicode true
Name "Armored Patrol"
OutFile "..\dist\ArmoredPatrol.exe"
Icon "..\work\icon.ico"
RequestExecutionLevel user
SilentInstall silent
AutoCloseWindow true
SetCompressor /FINAL zlib
SetCompress force
VIProductVersion "1.0.0.0"
VIAddVersionKey "ProductName" "Armored Patrol"
VIAddVersionKey "FileDescription" "Armored Patrol"
VIAddVersionKey "FileVersion" "1.0"
VIAddVersionKey "LegalCopyright" "Armored Patrol"
Section
  InitPluginsDir
  SetOutPath "$PLUGINSDIR\ArmoredPatrol"
  File /r "..\work\patrol\*.*"
  ExecWait '"$PLUGINSDIR\ArmoredPatrol\ArmoredPatrol.exe"'
SectionEnd

@echo off
setlocal
set "SITE=%~dp0"
set "SITE=%SITE:~0,-1%"

if not exist "%SITE%\nginx\nginx.exe" (
  echo nginx.exe not found in "%SITE%\nginx\".
  echo Download nginx for Windows and put its files in that folder - see README.md
  pause
  exit /b 1
)

if "%~1"=="" (
  if not defined YTA_ROOT (
    echo YTA_ROOT is not set. Run:  start.cmd "C:\path\to\your\archive"
    pause
    exit /b 1
  )
  set "ARCHIVE=%YTA_ROOT%"
) else (
  set "ARCHIVE=%~1"
)

if not exist "%ARCHIVE%\" (
  echo Archive folder not found: "%ARCHIVE%"
  pause
  exit /b 1
)

set "ARCHIVE_FWD=%ARCHIVE:\=/%"
for %%I in ("%SITE%\..") do set "ROOT=%%~fI"
set "LISTING_FWD=%ROOT:\=/%/_listing"

powershell -NoProfile -ExecutionPolicy Bypass -Command "$t = [IO.File]::ReadAllText($env:SITE + '\nginx-template.conf'); $t = $t.Replace('__ARCHIVE_ROOT__', $env:ARCHIVE_FWD).Replace('__LISTING_DIR__', $env:LISTING_FWD); [IO.File]::WriteAllText($env:SITE + '\nginx\conf\nginx.conf', $t, (New-Object Text.UTF8Encoding $false))"

cd /d "%SITE%\nginx"
nginx.exe -s stop >nul 2>&1
nginx.exe -t
if errorlevel 1 (
  echo Config test failed - see the error above.
  pause
  exit /b 1
)
start "" nginx.exe
echo.
echo Listing running at http://localhost:8080  (showing "%ARCHIVE%")
echo Run stop.cmd to stop it.
start "" http://localhost:8080

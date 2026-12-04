@echo off
setlocal
title Character Land Server
cd /d "%~dp0"
set "PORT=8080"
set "URL=http://localhost:%PORT%/index.html"
set "MODE=%~1"

powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0server_character_land.ps1" -Action check
if errorlevel 2 goto busy
if errorlevel 1 goto running

where py >nul 2>nul
if errorlevel 1 goto nopython

if not defined NOBROWSER start "" /b powershell -NoProfile -WindowStyle Hidden -Command "Start-Sleep -Seconds 2; Start-Process '%URL%'"
echo Character Land : %URL%
echo Close this window or run stop_character_land.bat to stop.
py -m http.server %PORT% --bind 127.0.0.1 --directory "%~dp0."
goto end

:running
echo Server is already running.
if not defined NOBROWSER start "" "%URL%"
goto end

:busy
set "MSG=Port %PORT% is used by another program. Character Land was not started."
goto fail

:nopython
set "MSG=Python launcher (py) was not found. Character Land was not started."

:fail
echo %MSG%
if /i "%MODE%"=="hidden" powershell -NoProfile -Command "Add-Type -AssemblyName System.Windows.Forms; [void][System.Windows.Forms.MessageBox]::Show('%MSG%','Character Land')"

:end
if /i not "%MODE%"=="hidden" pause

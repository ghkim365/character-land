@echo off
title Stop Character Land
powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0server_character_land.ps1" -Action stop
timeout /t 3 >nul

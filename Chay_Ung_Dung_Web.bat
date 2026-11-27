@echo off
chcp 65001 >nul
title EngTech Learning - Client (5173) ^& Server (3001)
echo ===============================================================================
echo   ENGTECH LEARNING - HE THONG QUAN LY DAO TAO ^& HO TRO HOC TAP
echo   Sinh vien thuc hien: Phan Luu Kim Anh
echo   Kien truc Client (ReactJS - 5173) ^& Server (Node.js/Express API - 3001)
echo ===============================================================================
echo.

cd /d "%~dp0server"
if not exist "node_modules" (
    echo [1/4] Dang cai dat thu vien cho Backend Server...
    call npm install
)
echo [2/4] Dang khoi dong Backend Server tai http://127.0.0.1:3001 ...
start "EngTech Backend Server (Port 3001)" cmd /k "cd /d ""%~dp0server"" && npm run dev"

cd /d "%~dp0client"
if not exist "node_modules" (
    echo [3/4] Dang cai dat thu vien cho Frontend Client...
    call npm install
)
echo [4/4] Dang khoi dong Frontend Client tai http://localhost:5173 ...
start "" "http://localhost:5173"
call npm run dev
pause

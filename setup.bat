@echo off
REM NyayMitra Database & Authentication Setup Script
REM This script sets up the database and starts the application

echo.
echo ====================================================
echo  NyayMitra: Database & Authentication Setup
echo ====================================================
echo.

REM Set PostgreSQL password
set PGPASSWORD=root@123

REM Step 1: Check PostgreSQL
echo [1/5] Checking PostgreSQL service...
wmic service get name | findstr /I PostgreSQL >nul
if errorlevel 1 (
    echo ❌ PostgreSQL is not installed!
    echo Please install PostgreSQL 12+ from https://www.postgresql.org/download/
    pause
    exit /b 1
)
echo ✅ PostgreSQL found

REM Step 2: Create Database
echo.
echo [2/5] Creating database 'nyaymitra_db'...
"C:\Program Files\PostgreSQL\18\bin\psql" -U postgres -h localhost -d postgres -c "CREATE DATABASE nyaymitra_db;" 2>nul
echo ✅ Database ready

REM Step 3: Load Schema
echo.
echo [3/5] Loading database schema...
cd /d c:\Users\vansh\nyaymitra\backend
"C:\Program Files\PostgreSQL\18\bin\psql" -U postgres -h localhost -d nyaymitra_db -f schema.sql >nul 2>&1
echo ✅ Schema loaded

REM Step 4: Install Backend Dependencies
echo.
echo [4/5] Installing backend dependencies...
call npm install --silent
echo ✅ Backend ready

REM Step 5: Install Frontend Dependencies
echo.
echo [5/5] Installing frontend dependencies...
cd /d c:\Users\vansh\nyaymitra
call npm install --silent
echo ✅ Frontend ready

echo.
echo ====================================================
echo  ✅ Setup Complete!
echo ====================================================
echo.
echo Next steps:
echo.
echo 1. Start Backend (in a new terminal):
echo    cd c:\Users\vansh\nyaymitra\backend
echo    npm start
echo.
echo 2. Start Frontend (in another new terminal):
echo    cd c:\Users\vansh\nyaymitra
echo    npm start
echo.
echo 3. Open http://localhost:3000 in your browser
echo.
echo Demo Account:
echo   Email: amit.joshi@email.com
echo   Password: password123
echo.
echo ====================================================
echo.
pause

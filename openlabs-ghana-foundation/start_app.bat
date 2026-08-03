@echo off
echo ========================================================
echo  OpenLabs Ghana Foundation & SALDAN FOUNDATION Launch
echo ========================================================
echo.
echo 1. Building standalone single-file dist/index.html...
if not exist node_modules (
    echo Installing dependencies...
    call npm install
)

call npm run build

echo.
echo ========================================================
echo  SUCCESS! Standalone bundle generated.
echo  Opening dist/index.html directly in your browser...
echo ========================================================
echo.
start dist\index.html
echo Starting local web server at http://localhost:3000 as backup...
start http://localhost:3000
call npm run dev
pause

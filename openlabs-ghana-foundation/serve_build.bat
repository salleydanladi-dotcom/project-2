@echo off
echo ========================================================
echo  Building & Running Production Dist - OpenLabs & SALDAN
echo ========================================================
echo.
if not exist node_modules (
    echo Installing required packages (first time setup)...
    call npm install
)

echo Building production assets...
call npm run build

echo.
echo Launching local server at http://localhost:3000 ...
start http://localhost:3000
call npm run preview
pause

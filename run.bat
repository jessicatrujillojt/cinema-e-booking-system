@echo off
cd /d "%~dp0"

REM Load private environment configuration
set "ENV_FILE=%USERPROFILE%\.config\cinema-ebooking\.env"

if not exist "%ENV_FILE%" (
    echo Missing private environment configuration.
    pause
    exit /b 1
)

for /f "usebackq tokens=1,* delims==" %%A in ("%ENV_FILE%") do (
    if "%%A"=="CARD_ENCRYPTION_KEY" set "CARD_ENCRYPTION_KEY=%%B"
)

if not defined CARD_ENCRYPTION_KEY (
    echo Missing CARD_ENCRYPTION_KEY.
    pause
    exit /b 1
)

echo Starting backend...
start "Cinema Backend" cmd /k "cd backend && mvnw.cmd spring-boot:run"

echo Starting frontend...
start "Cinema Frontend" cmd /k "python -m http.server 5501 --bind 127.0.0.1"

echo.
echo Cinema E-Booking System is running.
echo Frontend: http://localhost:5501/home.html
echo Backend:  http://localhost:8080
echo.
echo To stop the system, close the Cinema Backend and Cinema Frontend windows.
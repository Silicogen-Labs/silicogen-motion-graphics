@echo off
cd /d "%~dp0"
echo =============================================
echo   SilicogenAI Video Builder
echo =============================================
echo Current directory: %CD%
echo.

:: Check if Node.js is installed
where node >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo [ERROR] Node.js is not installed!
    echo Download from: https://nodejs.org/
    pause
    exit /b 1
)

echo [1/4] Node.js found:
node --version
echo.

:: Check if node_modules already exists
if exist "node_modules" (
    echo [2/4] Dependencies already installed - skipping npm install
    echo.
) else (
    echo [2/4] Installing dependencies...
    call npm install --progress
    if %ERRORLEVEL% NEQ 0 (
        echo.
        echo [ERROR] npm install failed
        pause
        exit /b 1
    )
    echo.
)

:: Create output directory
if not exist "out" mkdir out

:: Render the video
echo [3/4] Rendering BrandIntro video...
echo This may take 2-5 minutes...
echo.
call npm run build

if %ERRORLEVEL% NEQ 0 (
    echo.
    echo [ERROR] Render failed - see errors above
    echo.
    echo Common fixes:
    echo 1. Make sure Google Chrome is installed
    echo 2. Close all Chrome windows and try again
    pause
    exit /b 1
)

echo.
echo [4/4] Done! Video saved to: out\brand-intro.mp4
echo.
echo =============================================
echo   Press any key to open the output folder...
echo =============================================
pause >nul
explorer out
exit /b 0

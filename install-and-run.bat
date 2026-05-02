@echo off
echo ========================================
echo IBM Code Analyzer Frontend Setup
echo ========================================
echo.

REM Check if Node.js is installed
where node >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo ERROR: Node.js is not installed or not in PATH
    echo Please install Node.js from https://nodejs.org/
    pause
    exit /b 1
)

echo Node.js version:
node --version
echo.
echo npm version:
npm --version
echo.

REM Clean previous installation if exists
if exist node_modules (
    echo Cleaning previous installation...
    rmdir /s /q node_modules
)
if exist package-lock.json (
    del /f package-lock.json
)

echo.
echo Installing dependencies (this may take a few minutes)...
echo.

REM Install with legacy peer deps to avoid conflicts
call npm install --legacy-peer-deps

if %ERRORLEVEL% NEQ 0 (
    echo.
    echo ERROR: npm install failed
    echo Trying with --force flag...
    call npm install --force
)

if %ERRORLEVEL% NEQ 0 (
    echo.
    echo ERROR: Installation failed. Please check the error messages above.
    pause
    exit /b 1
)

echo.
echo ========================================
echo Installation completed successfully!
echo ========================================
echo.
echo Starting development server...
echo The application will be available at http://localhost:3000
echo Press Ctrl+C to stop the server
echo.

call npm run dev

pause

@REM Made with Bob

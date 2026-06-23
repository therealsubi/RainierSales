@echo off
cd /d "%~dp0"
echo Starting Sales Hub dev server...
echo Open http://localhost:5173 in your browser
echo.
npm run dev
echo.
echo --- Server stopped. Press any key to close. ---
pause

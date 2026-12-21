@echo off
rem Double-click to try the site locally. Close the window to stop it.
cd /d "%~dp0"
if not exist node_modules call npm ci || (pause & exit /b 1)
rem Open the browser once the server answers
start "" /b cmd /c "curl -s -o nul --retry 60 --retry-delay 1 --retry-connrefused http://localhost:4318/ && start http://localhost:4318/"
call npm run dev -- -p 4318
pause

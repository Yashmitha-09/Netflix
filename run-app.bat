@echo off
set PATH=%PATH%;..\node-portable\node-v18.19.0-win-x64
echo Installing dependencies...
call ..\node-portable\node-v18.19.0-win-x64\npm.cmd install
echo.
echo Starting development server...
call ..\node-portable\node-v18.19.0-win-x64\npm.cmd run dev
pause

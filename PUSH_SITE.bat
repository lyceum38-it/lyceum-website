@echo off
cd /d "%~dp0"
title Push Site to GitHub

echo ========================================
echo   Current repository changes:
echo ========================================
git status -s
echo.

git diff --quiet --exit-code && git diff --cached --quiet --exit-code && (
  for /f %%i in ('git ls-files --others --exclude-standard') do goto :has_changes
  echo No new changes to commit.
  pause
  exit /b 0
)

:has_changes
set "msg="
set /p "msg=Enter commit message (Press Enter for 'Update site'): "
if "%msg%"=="" set "msg=Update site"

echo.
git add -A
if errorlevel 1 goto :err

git commit -m "%msg%"
if errorlevel 1 goto :err

git push origin main
if errorlevel 1 goto :err

echo.
echo ========================================
echo   Done! Changes pushed to GitHub.
echo ========================================
pause
exit /b 0

:err
echo.
echo [Error] Operation failed.
pause
exit /b 1

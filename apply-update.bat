@echo off
rem Puts Claude's waiting update live. Claude puts each finished update on
rem GitHub in the "claude-updates" branch; this takes it onto main and sends
rem main to GitHub with push-update.bat. Just double-click this file.
rem An update file in "Claude outputs" still works if there is no waiting update.
cd /d "%~dp0"

rem A window opened from Explorer may not know where git is yet if it was
rem installed recently, so fall back to git's standard install folder.
where git >nul 2>&1 || set "PATH=%PATH%;C:\Program Files\Git\cmd"

set "waiting=0"
git fetch -q origin claude-updates >nul 2>&1
if not errorlevel 1 for /f %%n in ('git rev-list --count HEAD..origin/claude-updates') do set "waiting=%%n"

if not "%waiting%"=="0" (
  echo Applying Claude's waiting update from GitHub ...
  echo.
  git merge --ff-only origin/claude-updates
  if errorlevel 1 goto failed
  goto push
)

set "latest="
for /f "delims=" %%f in ('dir /b /o-d "Claude outputs\*.bundle" 2^>nul') do if not defined latest set "latest=%%f"

if not defined latest (
  echo There is no waiting update from Claude right now.
  pause
  exit /b 1
)

echo Applying %latest% ...
echo.
git pull --ff-only "Claude outputs\%latest%" main
if errorlevel 1 goto failed

:push
echo.
call push-update.bat
exit /b

:failed
echo.
echo The update could not be applied. Send Claude a screenshot of this window.
pause
exit /b 1

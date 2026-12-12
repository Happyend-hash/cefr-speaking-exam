@echo off
rem Sends the site to GitHub, and Railway deploys it. Just double-click this file.
rem It also takes Claude's waiting update (the "claude-updates" branch on GitHub),
rem so this file and apply-update.bat both put Claude's updates live (2026-12-12).
rem
rem Runs from a copy in the temp folder, so an update that changes this very
rem file cannot confuse Windows while it is running.
if /i not "%~1"=="--run" (
  copy /y "%~f0" "%TEMP%\english-hub-push-update.bat" >nul
  call "%TEMP%\english-hub-push-update.bat" --run "%~dp0"
  exit /b
)
cd /d "%~2"

rem A window opened from Explorer may not know where git is yet if it was
rem installed recently, so fall back to git's standard install folder.
where git >nul 2>&1 || set "PATH=%PATH%;C:\Program Files\Git\cmd"

rem Your own changes on this computer are saved first, as before.
git add -A
git diff --cached --quiet
if errorlevel 1 git commit -q -m "Update"

echo Getting the latest version from GitHub...
git pull --no-edit origin main
if errorlevel 1 goto failed

set "waiting=0"
git fetch -q origin claude-updates >nul 2>&1
if not errorlevel 1 for /f %%n in ('git rev-list --count HEAD..origin/claude-updates') do set "waiting=%%n"

echo.
if not "%waiting%"=="0" (
  echo Taking Claude's waiting update from GitHub...
  git merge --no-edit origin/claude-updates
  if errorlevel 1 goto merge_failed
  goto send
)
echo No waiting update from Claude.

rem An update file in "Claude outputs" still works, as before.
set "latest="
for /f "delims=" %%f in ('dir /b /o-d "Claude outputs\*.bundle" 2^>nul') do if not defined latest set "latest=%%f"
if defined latest (
  echo Applying the latest update file from Claude: %latest%
  git pull --no-edit "Claude outputs\%latest%" main
  if errorlevel 1 goto merge_failed
)

:send
echo.
echo Sending the latest changes to GitHub...
git push origin main
if errorlevel 1 goto failed
echo.
echo ==========================================
echo If you see "main -> main" above, it worked.
echo Railway will deploy it in a few minutes.
echo ==========================================
pause
exit /b 0

:merge_failed
git merge --abort >nul 2>&1

:failed
echo.
echo Something went wrong, so nothing was sent. Send Claude a screenshot of this window.
pause
exit /b 1

@echo off
echo ==============================================
echo Pushing Expense Tracker to GitHub...
echo ==============================================
echo.

set GIT_EXE="%TEMP%\MinGit\cmd\git.exe"

if not exist %GIT_EXE% (
    echo [ERROR] Git is not found in the temporary folder. Please let me know and I will re-download it.
    pause
    exit /b 1
)

%GIT_EXE% push -u origin main

echo.
echo ==============================================
echo Process Complete. Check for errors above.
echo ==============================================
pause

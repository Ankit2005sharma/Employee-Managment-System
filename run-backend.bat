@echo off
setlocal
title Spring Boot Backend Server
echo ===================================================
echo Starting Employee Management System Backend...
echo ===================================================

set "PROJECT_DIR=%~dp0"
if exist "%PROJECT_DIR%.jdk\jdk-17.0.10+7\bin\java.exe" (
    set "JAVA_HOME=%PROJECT_DIR%.jdk\jdk-17.0.10+7"
    set "PATH=%JAVA_HOME%\bin;%PATH%"
)

if defined JAVA_HOME (
    echo [INFO] JAVA_HOME: %JAVA_HOME%
) else (
    echo [INFO] Using system Java on PATH
)

cd /d "%PROJECT_DIR%backend"

set "MVN_CMD=%PROJECT_DIR%backend\mvnw.cmd"
where mvn >nul 2>&1
if not errorlevel 1 set "MVN_CMD=mvn"
if exist "%PROJECT_DIR%.maven\apache-maven-3.8.8\bin\mvn.cmd" (
    set "MVN_CMD=%PROJECT_DIR%.maven\apache-maven-3.8.8\bin\mvn.cmd"
)

echo [INFO] Maven command: %MVN_CMD%
echo.
echo Starting Spring Boot Server on http://localhost:8080 ...
echo ===================================================

call "%MVN_CMD%" spring-boot:run

pause

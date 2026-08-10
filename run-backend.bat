@echo off
title Spring Boot Backend Server
echo ===================================================
echo 🚀 Starting Employee Management System Backend...
echo ===================================================

set "PROJECT_DIR=%~dp0"
set "JAVA_HOME=%PROJECT_DIR%.jdk\jdk-17.0.10+7"
set "PATH=%JAVA_HOME%\bin;%PATH%"

echo [INFO] Java JDK configured: %JAVA_HOME%
echo [INFO] Maven configured: %PROJECT_DIR%.maven\apache-maven-3.8.8\bin\mvn.cmd

cd /d "%PROJECT_DIR%backend"

echo.
echo Starting Spring Boot Server on http://localhost:8080 ...
echo ===================================================

call "%PROJECT_DIR%.maven\apache-maven-3.8.8\bin\mvn.cmd" spring-boot:run -Dmaven.wagon.http.ssl.insecure=true -Dmaven.wagon.http.ssl.allowall=true

pause

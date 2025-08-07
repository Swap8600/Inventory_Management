@echo off
echo ========================================
echo MariaDB Setup for Inventory Management
echo ========================================

echo.
echo Step 1: Checking if MariaDB is installed...
where mysql >nul 2>&1
if %errorlevel% neq 0 (
    echo MariaDB is not installed or not in PATH
    echo Please install MariaDB first:
    echo 1. Download from: https://mariadb.org/download/
    echo 2. Or use: choco install mariadb
    pause
    exit /b 1
)

echo MariaDB found!

echo.
echo Step 2: Starting MariaDB service...
net start MariaDB >nul 2>&1
if %errorlevel% neq 0 (
    echo Failed to start MariaDB service
    echo Trying to start MySQL service instead...
    net start MySQL >nul 2>&1
    if %errorlevel% neq 0 (
        echo Failed to start database service
        echo Please start MariaDB/MySQL manually
        pause
        exit /b 1
    )
)

echo Database service started!

echo.
echo Step 3: Creating database and user...
echo Please enter the root password when prompted (or press Enter if no password):

mysql -u root -p -e "CREATE DATABASE IF NOT EXISTS inventory_management CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;" 2>nul
if %errorlevel% neq 0 (
    echo Failed to create database. Trying without password...
    mysql -u root -e "CREATE DATABASE IF NOT EXISTS inventory_management CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;" 2>nul
    if %errorlevel% neq 0 (
        echo Failed to create database
        echo Please create it manually:
        echo mysql -u root -p
        echo CREATE DATABASE inventory_management;
        pause
        exit /b 1
    )
)

echo Database created!

echo.
echo Step 4: Creating user...
mysql -u root -p -e "CREATE USER IF NOT EXISTS 'inventory_user'@'localhost' IDENTIFIED BY 'inventory_password_2024';" 2>nul
if %errorlevel% neq 0 (
    echo Failed to create user. Trying without password...
    mysql -u root -e "CREATE USER IF NOT EXISTS 'inventory_user'@'localhost' IDENTIFIED BY 'inventory_password_2024';" 2>nul
)

echo User created!

echo.
echo Step 5: Granting privileges...
mysql -u root -p -e "GRANT ALL PRIVILEGES ON inventory_management.* TO 'inventory_user'@'localhost'; FLUSH PRIVILEGES;" 2>nul
if %errorlevel% neq 0 (
    echo Failed to grant privileges. Trying without password...
    mysql -u root -e "GRANT ALL PRIVILEGES ON inventory_management.* TO 'inventory_user'@'localhost'; FLUSH PRIVILEGES;" 2>nul
)

echo Privileges granted!

echo.
echo Step 6: Testing connection...
mysql -u inventory_user -pinventory_password_2024 -e "SELECT 1;" inventory_management >nul 2>&1
if %errorlevel% equ 0 (
    echo Connection test successful!
    echo.
    echo MariaDB is ready to use!
    echo You can now run: mvn spring-boot:run
) else (
    echo Connection test failed!
    echo Please check the setup manually
)

echo.
pause 
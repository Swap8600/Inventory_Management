# MariaDB Authentication Troubleshooting

## 🚨 Current Error
```
java.sql.SQLInvalidAuthorizationSpecException: (conn=9) Access denied for user 'root '@'localhost' (using password: YES)
```

## 🔧 Quick Solutions

### **Solution 1: Use H2 Database (Immediate Fix)**

For immediate development, switch to H2 database:

1. **Run with H2 profile:**
   ```bash
   cd Service
   mvn spring-boot:run -Dspring.profiles.active=h2
   ```

2. **Or modify application.properties temporarily:**
   ```properties
   # Comment out MariaDB config
   # spring.datasource.url=jdbc:mariadb://localhost:3307/inventory_management
   
   # Use H2 instead
   spring.datasource.url=jdbc:h2:mem:inventory_management
   spring.datasource.driverClassName=org.h2.Driver
   spring.datasource.username=sa
   spring.datasource.password=
   spring.jpa.database-platform=org.hibernate.dialect.H2Dialect
   spring.h2.console.enabled=true
   ```

### **Solution 2: Fix MariaDB Authentication**

#### **Step 1: Install MariaDB (if not installed)**
```bash
# Using Chocolatey (run as Administrator)
choco install mariadb

# Or download from: https://mariadb.org/download/
```

#### **Step 2: Start MariaDB Service**
```bash
# Run as Administrator
net start MariaDB
```

#### **Step 3: Reset Root Password**
```bash
# Stop MariaDB
net stop MariaDB

# Start in safe mode (in MariaDB bin directory)
cd "C:\Program Files\MariaDB\bin"
mysqld --skip-grant-tables --user=mysql

# In another terminal, connect and reset password
mysql -u root
USE mysql;
UPDATE user SET authentication_string=PASSWORD('root') WHERE User='root';
FLUSH PRIVILEGES;
EXIT;

# Restart MariaDB normally
net start MariaDB
```

#### **Step 4: Create Database and User**
```bash
# Connect as root
mysql -u root -proot

# Create database
CREATE DATABASE inventory_management CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

# Create user
CREATE USER 'inventory_user'@'localhost' IDENTIFIED BY 'inventory_password_2024';

# Grant privileges
GRANT ALL PRIVILEGES ON inventory_management.* TO 'inventory_user'@'localhost';
FLUSH PRIVILEGES;
EXIT;
```

### **Solution 3: Use Setup Script**

Run the provided setup script:
```bash
# Run as Administrator
cd Service
setup-mariadb-windows.bat
```

### **Solution 4: Check Port Configuration**

Since you're using port 3307, ensure MariaDB is configured for that port:

1. **Find MariaDB configuration file:**
   ```
   C:\Program Files\MariaDB\data\my.ini
   ```

2. **Add or modify port setting:**
   ```ini
   [mysqld]
   port=3307
   ```

3. **Restart MariaDB:**
   ```bash
   net stop MariaDB
   net start MariaDB
   ```

## 🔍 Debugging Steps

### **1. Check if MariaDB is Running**
```bash
# Check services
sc query MariaDB
sc query MySQL

# Check ports
netstat -an | findstr 3307
netstat -an | findstr 3306
```

### **2. Test Connection Manually**
```bash
# Try connecting with different methods
mysql -u root -p
mysql -u root -proot
mysql -u root

# Test specific port
mysql -u root -p -h localhost -P 3307
```

### **3. Check MariaDB Logs**
```bash
# Look for error logs
type "C:\Program Files\MariaDB\data\*.err"
```

### **4. Verify Database Exists**
```bash
mysql -u root -p -e "SHOW DATABASES;"
```

## 🚀 Quick Development Setup

If you want to continue development immediately:

1. **Use H2 Database:**
   ```bash
   cd Service
   mvn spring-boot:run -Dspring.profiles.active=h2
   ```

2. **Access H2 Console:**
   - Open: http://localhost:8080/h2-console
   - JDBC URL: `jdbc:h2:mem:inventory_management`
   - Username: `sa`
   - Password: (leave empty)

3. **Test API:**
   ```bash
   curl http://localhost:8080/products
   ```

## 📋 Configuration Summary

### **Current MariaDB Config (application.properties):**
```properties
spring.datasource.url=jdbc:mariadb://localhost:3307/inventory_management
spring.datasource.username=inventory_user
spring.datasource.password=inventory_password_2024
```

### **H2 Config (application-h2.properties):**
```properties
spring.datasource.url=jdbc:h2:mem:inventory_management
spring.datasource.username=sa
spring.datasource.password=
```

## 🔄 Switching Between Databases

### **To use H2:**
```bash
mvn spring-boot:run -Dspring.profiles.active=h2
```

### **To use MariaDB:**
```bash
mvn spring-boot:run
# or
mvn spring-boot:run -Dspring.profiles.active=default
```

## 📞 Next Steps

1. **For immediate development:** Use H2 database
2. **For production setup:** Fix MariaDB authentication
3. **For testing:** Use the setup script provided

Choose the solution that best fits your current needs! 
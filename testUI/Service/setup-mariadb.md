# MariaDB Setup Guide for Spring Boot Application

This guide will help you set up MariaDB for the Inventory Management Spring Boot application.

## 🚀 Quick Setup

### 1. Install MariaDB

#### Windows
```bash
# Download MariaDB from: https://mariadb.org/download/
# Or use Chocolatey:
choco install mariadb
```

#### macOS
```bash
# Using Homebrew
brew install mariadb
```

#### Linux (Ubuntu/Debian)
```bash
sudo apt update
sudo apt install mariadb-server mariadb-client
```

### 2. Start MariaDB Service

#### Windows
```bash
# Start MariaDB service
net start MariaDB
```

#### macOS
```bash
# Start MariaDB service
brew services start mariadb
```

#### Linux
```bash
# Start MariaDB service
sudo systemctl start mariadb
sudo systemctl enable mariadb
```

### 3. Secure MariaDB Installation

```bash
# Run security script
sudo mysql_secure_installation
```

Follow the prompts to:
- Set root password
- Remove anonymous users
- Disallow root login remotely
- Remove test database
- Reload privilege tables

### 4. Create Database and User

Connect to MariaDB as root:
```bash
sudo mysql -u root -p
```

Run the following SQL commands:
```sql
-- Create database
CREATE DATABASE inventory_management
CHARACTER SET utf8mb4
COLLATE utf8mb4_unicode_ci;

-- Create user
CREATE USER 'inventory_user'@'localhost' IDENTIFIED BY 'inventory_password_2024';

-- Grant privileges
GRANT ALL PRIVILEGES ON inventory_management.* TO 'inventory_user'@'localhost';

-- Apply changes
FLUSH PRIVILEGES;

-- Exit
EXIT;
```

### 5. Import Schema (Optional)

If you want to use the provided schema file:
```bash
# Connect to the database
mysql -u inventory_user -p inventory_management

# Import schema
source /path/to/Service/src/main/resources/schema.sql;
```

## 🔧 Configuration Files

### Application Properties
The Spring Boot application is configured in `src/main/resources/application.properties`:

```properties
# MariaDB Configuration
spring.datasource.url=jdbc:mariadb://localhost:3306/inventory_management
spring.datasource.driverClassName=org.mariadb.jdbc.Driver
spring.datasource.username=inventory_user
spring.datasource.password=inventory_password_2024

# JPA/Hibernate Configuration
spring.jpa.database-platform=org.hibernate.dialect.MariaDBDialect
spring.jpa.hibernate.ddl-auto=update
spring.jpa.show-sql=true
spring.jpa.properties.hibernate.format_sql=true

# Server Configuration
server.port=8080

# Connection Pool Configuration
spring.datasource.hikari.maximum-pool-size=10
spring.datasource.hikari.minimum-idle=5
spring.datasource.hikari.connection-timeout=30000
spring.datasource.hikari.idle-timeout=600000
spring.datasource.hikari.max-lifetime=1800000
```

## 🧪 Testing the Connection

### 1. Test Database Connection
```bash
# Connect to MariaDB
mysql -u inventory_user -p inventory_management

# Test query
SELECT VERSION();
SHOW TABLES;
```

### 2. Test Spring Boot Application
```bash
# Navigate to Service directory
cd Service

# Run the application
mvn spring-boot:run
```

### 3. Test API Endpoints
```bash
# Test if application is running
curl http://localhost:8080/products

# Test health check (if implemented)
curl http://localhost:8080/actuator/health
```

## 🔍 Troubleshooting

### Common Issues

1. **Connection Refused**
   ```bash
   # Check if MariaDB is running
   sudo systemctl status mariadb
   
   # Check port
   sudo netstat -tlnp | grep 3306
   ```

2. **Access Denied**
   ```bash
   # Reset user password
   sudo mysql -u root -p
   ALTER USER 'inventory_user'@'localhost' IDENTIFIED BY 'new_password';
   FLUSH PRIVILEGES;
   ```

3. **Database Not Found**
   ```bash
   # Create database manually
   sudo mysql -u root -p
   CREATE DATABASE inventory_management;
   ```

4. **JPA/Hibernate Issues**
   - Check dialect configuration
   - Verify table names and column types
   - Check for case sensitivity issues

### Debug Commands

```bash
# Check MariaDB logs
sudo tail -f /var/log/mysql/error.log

# Check Spring Boot logs
tail -f Service/logs/spring-boot.log

# Test database connection
mysql -u inventory_user -p -e "SELECT 1;"

# Check database size
mysql -u inventory_user -p -e "SELECT table_schema AS 'Database', ROUND(SUM(data_length + index_length) / 1024 / 1024, 2) AS 'Size (MB)' FROM information_schema.tables WHERE table_schema = 'inventory_management';"
```

## 📊 Database Schema

### Tables

1. **categories**
   - id (BIGINT, Primary Key)
   - name (VARCHAR(100), Unique)
   - description (TEXT)
   - color (VARCHAR(7))
   - is_active (BOOLEAN)
   - created_at (TIMESTAMP)
   - updated_at (TIMESTAMP)

2. **products**
   - id (BIGINT, Primary Key)
   - name (VARCHAR(255))
   - sku (VARCHAR(50), Unique)
   - description (TEXT)
   - selling_price (DECIMAL(10,2))
   - current_stock (INT)
   - min_stock_level (INT)
   - category_id (BIGINT, Foreign Key)
   - status (ENUM)
   - created_at (TIMESTAMP)
   - updated_at (TIMESTAMP)

### Indexes
- Primary keys on id columns
- Unique index on sku
- Index on product name for search
- Index on category_id for joins
- Index on status for filtering

## 🔒 Security Considerations

1. **Change Default Passwords**
   - Update database user password
   - Use strong passwords

2. **Network Security**
   - Restrict database access to localhost
   - Use firewall rules if needed

3. **Backup Strategy**
   ```bash
   # Create backup
   mysqldump -u inventory_user -p inventory_management > backup.sql
   
   # Restore backup
   mysql -u inventory_user -p inventory_management < backup.sql
   ```

## 📈 Performance Optimization

1. **Connection Pooling**
   - Configured with HikariCP
   - Adjust pool size based on load

2. **Indexing**
   - Indexes on frequently queried columns
   - Composite indexes for complex queries

3. **Query Optimization**
   - Use prepared statements
   - Monitor slow queries

## 🚀 Production Deployment

For production:

1. **Use Strong Passwords**
2. **Enable SSL/TLS**
3. **Configure Replication**
4. **Set up Monitoring**
5. **Regular Backups**
6. **Performance Tuning**

## 📞 Support

If you encounter issues:
1. Check MariaDB logs
2. Verify connection settings
3. Test with simple queries
4. Check Spring Boot logs
5. Verify network connectivity 
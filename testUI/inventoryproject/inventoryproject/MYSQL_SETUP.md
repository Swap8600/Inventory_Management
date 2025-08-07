# MySQL Database Setup Guide

This guide will help you configure MySQL database with your Inventory Management System.

## Prerequisites

1. **MySQL Server** (version 5.7 or higher)
2. **Node.js** (version 14 or higher)
3. **npm** (comes with Node.js)

## Step 1: Install MySQL

### Windows
1. Download MySQL Installer from [MySQL Official Website](https://dev.mysql.com/downloads/installer/)
2. Run the installer and follow the setup wizard
3. Remember the root password you set during installation

### macOS
```bash
# Using Homebrew
brew install mysql
brew services start mysql

# Or download from MySQL website
```

### Linux (Ubuntu/Debian)
```bash
sudo apt update
sudo apt install mysql-server
sudo systemctl start mysql
sudo systemctl enable mysql
```

## Step 2: Install Dependencies

```bash
npm install
```

## Step 3: Configure Database

### Option A: Automatic Setup (Recommended)
```bash
node setup-database.js
```

### Option B: Manual Setup

1. **Create Database and User**
   ```sql
   -- Connect to MySQL as root
   mysql -u root -p
   
   -- Create database
   CREATE DATABASE inventory_management;
   
   -- Create user
   CREATE USER 'inventory_user'@'localhost' IDENTIFIED BY 'inventory_password_2024';
   
   -- Grant permissions
   GRANT ALL PRIVILEGES ON inventory_management.* TO 'inventory_user'@'localhost';
   FLUSH PRIVILEGES;
   ```

2. **Import Schema**
   ```bash
   mysql -u inventory_user -p inventory_management < database/inventory_management.sql
   ```

## Step 4: Environment Configuration

Create a `.env` file in the root directory:

```env
# Database Configuration
DB_HOST=localhost
DB_PORT=3306
DB_USER=inventory_user
DB_PASSWORD=inventory_password_2024
DB_NAME=inventory_management

# JWT Configuration
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production

# Server Configuration
PORT=5000
NODE_ENV=development
FRONTEND_URL=http://localhost:3000

# Security
CORS_ORIGIN=http://localhost:3000
```

## Step 5: Start the Application

### Development Mode (Both Frontend and Backend)
```bash
npm run dev
```

### Separate Mode
```bash
# Terminal 1: Start Backend Server
npm run server

# Terminal 2: Start Frontend
npm start
```

## Database Structure

The application uses the following main tables:

- **users** - User accounts and authentication
- **categories** - Product categories
- **products** - Inventory items
- **stock_transactions** - Stock movement history
- **orders** - Customer orders
- **purchase_orders** - Supplier purchase orders
- **audit_log** - System activity tracking

## Default Login Credentials

After setup, you can log in with these default accounts:

- **Admin**: `admin@inventory.com` / `admin123`
- **Manager**: `manager@inventory.com` / `manager123`
- **Employee**: `employee@inventory.com` / `employee123`

## API Endpoints

The backend provides the following API endpoints:

### Authentication
- `POST /api/auth/login` - User login
- `POST /api/auth/register` - User registration
- `GET /api/auth/profile` - Get user profile
- `POST /api/auth/logout` - User logout

### Products
- `GET /api/products` - Get all products
- `POST /api/products` - Create new product
- `PUT /api/products/:id` - Update product
- `DELETE /api/products/:id` - Delete product

### Categories
- `GET /api/categories` - Get all categories
- `POST /api/categories` - Create new category
- `PUT /api/categories/:id` - Update category
- `DELETE /api/categories/:id` - Delete category

### Dashboard
- `GET /api/dashboard/summary` - Get dashboard summary
- `GET /api/dashboard/recent-products` - Get recent products
- `GET /api/dashboard/low-stock-alerts` - Get low stock alerts

## Troubleshooting

### Common Issues

1. **Connection Refused**
   - Make sure MySQL service is running
   - Check if port 3306 is available
   - Verify MySQL is installed correctly

2. **Access Denied**
   - Check username and password
   - Ensure user has proper permissions
   - Try connecting as root first

3. **Database Not Found**
   - Run the setup script again
   - Check if database name is correct
   - Verify the SQL files are in the correct location

4. **Port Already in Use**
   - Change the port in `.env` file
   - Kill processes using the port
   - Restart the application

### Useful Commands

```bash
# Check MySQL status
sudo systemctl status mysql

# Start MySQL service
sudo systemctl start mysql

# Connect to MySQL
mysql -u root -p

# Show databases
SHOW DATABASES;

# Show users
SELECT User, Host FROM mysql.user;

# Check database size
SELECT 
    table_schema as 'Database',
    ROUND(SUM(data_length + index_length) / 1024 / 1024, 2) as 'Size (MB)'
FROM information_schema.tables 
WHERE table_schema = 'inventory_management'
GROUP BY table_schema;
```

## Security Considerations

1. **Change Default Passwords**
   - Update the default user passwords
   - Use strong, unique passwords
   - Consider using environment variables for sensitive data

2. **Database Security**
   - Restrict database user permissions
   - Use SSL connections in production
   - Regular database backups

3. **Application Security**
   - Change JWT secret in production
   - Enable HTTPS in production
   - Implement rate limiting
   - Regular security updates

## Backup and Restore

### Create Backup
```bash
mysqldump -u inventory_user -p inventory_management > backup_$(date +%Y%m%d_%H%M%S).sql
```

### Restore Backup
```bash
mysql -u inventory_user -p inventory_management < backup_file.sql
```

## Support

If you encounter any issues:

1. Check the console logs for error messages
2. Verify all prerequisites are installed
3. Ensure MySQL service is running
4. Check database connection settings
5. Review the troubleshooting section above

For additional help, check the application logs or create an issue in the project repository. 
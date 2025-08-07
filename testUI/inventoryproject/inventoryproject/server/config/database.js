const mysql = require('mysql2/promise');
require('dotenv').config();

// Database configuration
const dbConfig = {
  host: process.env.DB_HOST || 'localhost',
  port: process.env.DB_PORT || 3306,
  user: process.env.DB_USER || 'inventory_user',
  password: process.env.DB_PASSWORD || 'inventory_password_2024',
  database: process.env.DB_NAME || 'inventory_management',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
  acquireTimeout: 60000,
  timeout: 60000,
  reconnect: true
};

// Create connection pool
const pool = mysql.createPool(dbConfig);

// Test database connection
const testConnection = async () => {
  try {
    const connection = await pool.getConnection();
    console.log('✅ Database connected successfully');
    
    // Test query
    const [rows] = await connection.execute('SELECT 1 as test');
    console.log('✅ Database query test successful');
    
    connection.release();
    return true;
  } catch (error) {
    console.error('❌ Database connection failed:', error.message);
    return false;
  }
};

// Initialize database with sample data if needed
const initializeDatabase = async () => {
  try {
    const connection = await pool.getConnection();
    
    // Check if users table has data
    const [users] = await connection.execute('SELECT COUNT(*) as count FROM users');
    
    if (users[0].count === 0) {
      console.log('📝 Initializing database with sample data...');
      
      // Insert default users (passwords are hashed versions of: admin123, manager123, employee123)
      await connection.execute(`
        INSERT INTO users (username, email, password_hash, first_name, last_name, role) VALUES
        ('admin', 'admin@inventory.com', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'Admin', 'User', 'admin'),
        ('manager', 'manager@inventory.com', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'John', 'Manager', 'manager'),
        ('employee', 'employee@inventory.com', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'Jane', 'Employee', 'employee')
      `);
      
      // Insert default categories
      await connection.execute(`
        INSERT INTO categories (name, description, color) VALUES
        ('Electronics', 'Electronic devices and accessories', '#3B82F6'),
        ('Furniture', 'Office and home furniture', '#10B981'),
        ('Kitchen', 'Kitchen appliances and utensils', '#F59E0B'),
        ('Office', 'Office supplies and equipment', '#8B5CF6')
      `);
      
      // Insert sample products
      await connection.execute(`
        INSERT INTO products (name, sku, description, category_id, selling_price, current_stock, min_stock_level, status) VALUES
        ('Laptop Dell XPS 13', 'LAP001', 'High-performance laptop for professionals', 1, 1299.00, 15, 5, 'active'),
        ('Wireless Mouse', 'MOU001', 'Ergonomic wireless mouse', 1, 29.99, 45, 10, 'active'),
        ('Office Chair', 'CHA001', 'Comfortable office chair', 2, 199.00, 8, 3, 'active'),
        ('Coffee Mug Set', 'MUG001', 'Set of 4 ceramic coffee mugs', 3, 24.99, 32, 8, 'active'),
        ('Desk Lamp', 'LAM001', 'LED desk lamp with adjustable brightness', 2, 89.99, 12, 5, 'active'),
        ('Bluetooth Headphones', 'HEA001', 'Noise-cancelling wireless headphones', 1, 89.99, 0, 5, 'active'),
        ('Notebook Set', 'NOT001', 'Professional notebook set', 4, 15.99, 67, 20, 'active'),
        ('Water Bottle', 'BOT001', 'Stainless steel water bottle', 3, 12.99, 23, 10, 'active')
      `);
      
      console.log('✅ Sample data inserted successfully');
    }
    
    connection.release();
  } catch (error) {
    console.error('❌ Database initialization failed:', error.message);
  }
};

module.exports = {
  pool,
  testConnection,
  initializeDatabase
}; 
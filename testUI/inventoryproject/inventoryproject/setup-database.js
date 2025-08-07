const mysql = require('mysql2/promise');
const fs = require('fs');
const path = require('path');

// Database configuration
const dbConfig = {
  host: 'localhost',
  port: 3306,
  user: 'root', // Use root for initial setup
  password: '', // Add your MySQL root password here if needed
  multipleStatements: true
};

async function setupDatabase() {
  let connection;
  
  try {
    console.log('🔧 Setting up MySQL database for Inventory Management System...\n');
    
    // Connect to MySQL server
    connection = await mysql.createConnection(dbConfig);
    console.log('✅ Connected to MySQL server');
    
    // Read and execute the database schema
    const schemaPath = path.join(__dirname, 'database', 'inventory_management.sql');
    const schema = fs.readFileSync(schemaPath, 'utf8');
    
    console.log('📖 Creating database and tables...');
    await connection.execute(schema);
    console.log('✅ Database schema created successfully');
    
    // Read and execute the connection configuration
    const configPath = path.join(__dirname, 'database', 'connection_config.sql');
    const config = fs.readFileSync(configPath, 'utf8');
    
    console.log('🔐 Setting up database user and permissions...');
    await connection.execute(config);
    console.log('✅ Database user and permissions configured');
    
    // Test the new user connection
    console.log('🧪 Testing new user connection...');
    const testConnection = await mysql.createConnection({
      host: 'localhost',
      port: 3306,
      user: 'inventory_user',
      password: 'inventory_password_2024',
      database: 'inventory_management'
    });
    
    const [rows] = await testConnection.execute('SELECT COUNT(*) as count FROM users');
    console.log(`✅ Test successful! Found ${rows[0].count} users in database`);
    
    await testConnection.end();
    
    console.log('\n🎉 Database setup completed successfully!');
    console.log('\n📋 Database Information:');
    console.log('   Host: localhost');
    console.log('   Port: 3306');
    console.log('   Database: inventory_management');
    console.log('   Username: inventory_user');
    console.log('   Password: inventory_password_2024');
    
    console.log('\n🔑 Default Login Credentials:');
    console.log('   Admin: admin@inventory.com / admin123');
    console.log('   Manager: manager@inventory.com / manager123');
    console.log('   Employee: employee@inventory.com / employee123');
    
    console.log('\n🚀 Next Steps:');
    console.log('   1. Install dependencies: npm install');
    console.log('   2. Start the server: npm run server');
    console.log('   3. Start the frontend: npm start');
    console.log('   4. Or run both: npm run dev');
    
  } catch (error) {
    console.error('❌ Database setup failed:', error.message);
    console.log('\n💡 Troubleshooting:');
    console.log('   1. Make sure MySQL is installed and running');
    console.log('   2. Check if you have root access to MySQL');
    console.log('   3. Update the root password in this script if needed');
    console.log('   4. Make sure port 3306 is available');
  } finally {
    if (connection) {
      await connection.end();
    }
  }
}

// Run the setup
setupDatabase(); 
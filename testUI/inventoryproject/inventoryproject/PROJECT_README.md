# Inventory Management System

A comprehensive inventory management application built with React.js frontend and Node.js/Express backend with MySQL database integration.

## 🚀 Features

### Frontend (React.js)
- **Dashboard**: Overview with key metrics and charts
- **Inventory Management**: Add, edit, delete, and view products
- **Categories**: Manage product categories
- **Reports**: Generate and view various reports
- **User Management**: Admin panel for user management
- **Settings**: Application preferences and data management
- **Dark Mode**: Toggle between light and dark themes
- **Responsive Design**: Works on desktop and mobile devices

### Backend (Node.js/Express)
- **RESTful API**: Complete CRUD operations
- **Authentication**: JWT-based authentication system
- **MySQL Integration**: Robust database operations
- **Data Export**: CSV, Excel, PDF, and JSON export functionality
- **Data Backup**: Backup and restore functionality
- **Security**: Protected routes and data validation

### Database (MySQL)
- **Products Table**: Complete product information
- **Users Table**: User management
- **Categories Table**: Product categorization
- **Relationships**: Proper foreign key relationships

## 📋 Prerequisites

- Node.js (v14 or higher)
- MySQL Server (v8.0 or higher)
- npm or yarn package manager

## 🛠️ Installation

### 1. Clone or Download the Project
```bash
# If using git
git clone <repository-url>

# Or extract the downloaded zip file
```

### 2. Install Dependencies
```bash
cd inventoryproject
npm install
```

### 3. Database Setup

#### Option A: Using the Setup Script
```bash
node setup-database.js
```

#### Option B: Manual Setup
1. Open MySQL Workbench or MySQL command line
2. Create a new database named `inventory_management`
3. Run the SQL files in the `database/` folder:
   - `connection_config.sql`
   - `inventory_management.sql`

### 4. Configure Database Connection
Edit `server/config/database.js` with your MySQL credentials:
```javascript
const config = {
  host: 'localhost',
  user: 'your_username',
  password: 'your_password',
  database: 'inventory_management'
};
```

## 🚀 Running the Application

### Development Mode
```bash
npm run dev
```
This will start both frontend (port 3000) and backend (port 5000) servers.

### Production Mode
```bash
# Build the frontend
npm run build

# Start the backend
npm run server
```

## 📱 Application URLs

- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:5000/api
- **Health Check**: http://localhost:5000/api/health

## 🔐 Default Login Credentials

- **Username**: admin
- **Password**: admin123

## 📊 API Endpoints

### Authentication
- `POST /api/auth/login` - User login
- `POST /api/auth/register` - User registration
- `GET /api/auth/profile` - Get user profile

### Products
- `GET /api/products` - Get all products
- `POST /api/products` - Create new product
- `PUT /api/products/:id` - Update product
- `DELETE /api/products/:id` - Delete product
- `GET /api/products/export/csv` - Export as CSV
- `GET /api/products/export/excel` - Export as Excel
- `GET /api/products/export/pdf` - Export as PDF
- `GET /api/products/backup` - Export as JSON backup
- `POST /api/products/restore` - Restore from JSON backup
- `DELETE /api/products/delete-all` - Delete all products

### Categories
- `GET /api/categories` - Get all categories
- `POST /api/categories` - Create new category
- `PUT /api/categories/:id` - Update category
- `DELETE /api/categories/:id` - Delete category

### Users
- `GET /api/users` - Get all users
- `POST /api/users` - Create new user
- `PUT /api/users/:id` - Update user
- `DELETE /api/users/:id` - Delete user

## 🎨 Features Overview

### Dashboard
- Total products count
- Low stock alerts
- Total inventory value
- Monthly sales tracking
- Recent activity feed

### Inventory Management
- Add new products with detailed information
- Edit existing products
- Delete products with confirmation
- Search and filter products
- Pagination for large datasets
- Stock level monitoring

### Reports
- Inventory by category
- Low stock reports
- Sales analytics
- Export functionality

### Settings
- **Profile Management**: Update personal information
- **Security**: Change password, two-factor authentication
- **Notifications**: Configure notification preferences
- **Preferences**: Theme, language, timezone, currency
- **Data Management**: Export, backup, restore, delete data

### Dark Mode
- Toggle between light and dark themes
- Automatic theme detection
- Persistent theme preference

## 🔧 Configuration

### Environment Variables
Create a `.env` file in the root directory:
```env
DB_HOST=localhost
DB_USER=your_username
DB_PASSWORD=your_password
DB_NAME=inventory_management
JWT_SECRET=your_jwt_secret
PORT=5000
```

### Database Configuration
The database configuration is in `server/config/database.js`. Update the connection parameters as needed.

## 📁 Project Structure

```
inventoryproject/
├── database/                 # Database setup files
│   ├── connection_config.sql
│   ├── inventory_management.sql
│   └── README.md
├── server/                   # Backend server
│   ├── config/
│   │   └── database.js      # Database configuration
│   ├── routes/              # API routes
│   │   ├── auth.js
│   │   ├── categories.js
│   │   ├── dashboard.js
│   │   ├── products.js
│   │   └── users.js
│   └── index.js             # Server entry point
├── src/                     # Frontend React app
│   ├── components/          # Reusable components
│   │   ├── ProtectedRoute.js
│   │   └── Sidebar.js
│   ├── context/             # React context
│   │   └── AuthContext.js
│   ├── pages/               # Page components
│   │   ├── AddProduct.js
│   │   ├── Categories.js
│   │   ├── Dashboard.js
│   │   ├── Inventory.js
│   │   ├── Login.js
│   │   ├── Register.js
│   │   ├── Reports.js
│   │   ├── Settings.js
│   │   └── UserManagement.js
│   ├── App.js              # Main app component
│   ├── index.js            # React entry point
│   └── index.css           # Global styles
├── public/                 # Static files
├── package.json            # Dependencies and scripts
├── tailwind.config.js      # Tailwind CSS configuration
└── README.md              # This file
```

## 🚀 Deployment

### Frontend Deployment
1. Build the React app: `npm run build`
2. Deploy the `build/` folder to your hosting service

### Backend Deployment
1. Set up environment variables
2. Install dependencies: `npm install`
3. Start the server: `npm run server`

### Database Deployment
1. Set up MySQL server
2. Import the database schema
3. Update connection configuration

## 🔒 Security Features

- JWT-based authentication
- Protected API routes
- Password hashing
- Input validation
- SQL injection prevention
- CORS configuration

## 🐛 Troubleshooting

### Common Issues

1. **Database Connection Error**
   - Verify MySQL is running
   - Check database credentials
   - Ensure database exists

2. **Port Already in Use**
   - Kill existing processes: `npx kill-port 3000 5000`
   - Or change ports in configuration

3. **Module Not Found Errors**
   - Run `npm install` to install dependencies
   - Clear node_modules and reinstall if needed

4. **Build Errors**
   - Check for syntax errors in code
   - Verify all imports are correct
   - Clear build cache: `npm run build -- --reset-cache`

## 📞 Support

For issues or questions:
1. Check the troubleshooting section
2. Review the console logs for errors
3. Verify all prerequisites are met
4. Ensure database is properly configured

## 📄 License

This project is for educational and demonstration purposes.

## 🎯 Future Enhancements

- Real-time notifications
- Advanced reporting
- Barcode scanning
- Mobile app
- Multi-language support
- Advanced analytics
- Email notifications
- Print functionality

---

**Happy Inventory Management! 🎉** 
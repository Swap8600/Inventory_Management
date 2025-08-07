# Spring Boot Integration with React Frontend

This document explains how to run the Spring Boot backend API with the React frontend application.

## 🚀 Quick Start

### 1. Start the Spring Boot Backend

Navigate to the Service directory and run the Spring Boot application:

```bash
cd Service
mvn spring-boot:run
```

The Spring Boot application will start on `http://localhost:8080`

### 2. Start the React Frontend

In a new terminal, navigate to the project root and start the React application:

```bash
npm start
```

The React application will start on `http://localhost:3000`

## 📋 Available APIs

The Spring Boot ProductController provides the following REST APIs:

### Product Management
- `GET /products` - Get all products
- `GET /products/{id}` - Get product by ID
- `POST /products/add` - Add a new product
- `PUT /products/{id}` - Update an existing product
- `DELETE /products/{id}` - Delete a product
- `GET /products/search?name={name}` - Search products by name

### API Endpoints
- **Base URL**: `http://localhost:8080`
- **Products API**: `http://localhost:8080/products`
- **Database**: MariaDB on `localhost:3306`

## 🔧 Configuration

### Spring Boot Configuration
- **Port**: 8080
- **Database**: MariaDB with database name `inventory_management`
- **CORS**: Enabled for `http://localhost:3000`

### Frontend Configuration
- **API Base URL**: `http://localhost:8080/products`
- **Port**: 3000

## 📊 Sample Data

The Spring Boot application automatically initializes with sample products:
- Laptop Dell XPS 13 ($1299.00)
- Wireless Mouse ($29.99)
- Office Chair ($199.00)
- Coffee Mug Set ($24.99)
- Desk Lamp ($89.99)
- Bluetooth Headphones ($89.99)
- Notebook Set ($15.99)
- Water Bottle ($12.99)

## 🔍 Testing the Integration

1. **Start both applications** as described above
2. **Open** `http://localhost:3000` in your browser
3. **Navigate** to the Inventory page
4. **Test the following features**:
   - View all products (loaded from Spring Boot API)
   - Add a new product
   - Edit an existing product
   - Delete a product
   - Search products by name

## 🛠️ Troubleshooting

### Common Issues

1. **CORS Errors**
   - Ensure the Spring Boot application is running on port 8080
   - Check that CORS is properly configured in ProductController

2. **Connection Refused**
   - Verify Spring Boot is running: `http://localhost:8080/products`
   - Check if port 8080 is available

3. **Database Issues**
   - Check MariaDB connection: `mysql -u inventory_user -p inventory_management`
   - Verify database exists: `SHOW DATABASES;`
   - Check user privileges: `SHOW GRANTS FOR 'inventory_user'@'localhost';`

4. **Frontend Not Loading Products**
   - Check browser console for errors
   - Verify API calls are reaching the backend
   - Check network tab in browser dev tools

### Debug Commands

```bash
# Check if Spring Boot is running
curl http://localhost:8080/products

# Check if React is running
curl http://localhost:3000

# View Spring Boot logs
tail -f Service/logs/spring-boot.log
```

## 📁 File Structure

```
inventoryproject/
├── Service/                          # Spring Boot Backend
│   ├── src/main/java/Inventory/com/
│   │   ├── controller/
│   │   │   └── ProductController.java
│   │   ├── model/
│   │   │   └── Product.java
│   │   ├── repository/
│   │   │   └── ProductRepository.java
│   │   ├── service/
│   │   │   ├── ProductService.java
│   │   │   └── ProductServiceImpl.java
│   │   └── config/
│   │       └── DataInitializer.java
│   └── src/main/resources/
│       └── application.properties
├── src/                              # React Frontend
│   ├── pages/
│   │   └── Inventory.js
│   └── services/
│       └── productApiService.js
└── package.json
```

## 🔄 API Integration Details

### Frontend Service (`productApiService.js`)
- Handles all API calls to Spring Boot backend
- Provides error handling and response processing
- Maps frontend data structure to backend API format

### Data Mapping
- **Frontend**: `selling_price` → **Backend**: `price`
- **Frontend**: `name` → **Backend**: `name`
- **Backend**: `id` → **Frontend**: `id`

### Error Handling
- Network errors are caught and displayed to user
- API errors show appropriate error messages
- Loading states provide user feedback

## 🚀 Production Deployment

For production deployment:

1. **Build Spring Boot JAR**:
   ```bash
   cd Service
   mvn clean package
   java -jar target/productservice-0.0.1-SNAPSHOT.jar
   ```

2. **Build React App**:
   ```bash
   npm run build
   ```

3. **Configure CORS** for production domain
4. **Set up proper database** (MySQL, PostgreSQL, etc.)
5. **Configure environment variables**

## 📞 Support

If you encounter issues:
1. Check the browser console for errors
2. Verify both applications are running
3. Test API endpoints directly
4. Check network connectivity
5. Review application logs 
const express = require('express');
const { pool } = require('../config/database');

const router = express.Router();

// Middleware to verify JWT token
const authenticateToken = async (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) {
    return res.status(401).json({ error: 'Access token required' });
  }

  try {
    const jwt = require('jsonwebtoken');
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'your-secret-key');
    const [users] = await pool.execute(
      'SELECT id, username, email, first_name, last_name, role, is_active FROM users WHERE id = ?',
      [decoded.userId]
    );

    if (users.length === 0 || !users[0].is_active) {
      return res.status(401).json({ error: 'Invalid or inactive user' });
    }

    req.user = users[0];
    next();
  } catch (error) {
    return res.status(403).json({ error: 'Invalid token' });
  }
};

// Get dashboard summary
router.get('/summary', authenticateToken, async (req, res) => {
  try {
    // Get total products
    const [totalProducts] = await pool.execute(`
      SELECT COUNT(*) as count FROM products WHERE status = 'active'
    `);
    
    // Get low stock products
    const [lowStockProducts] = await pool.execute(`
      SELECT COUNT(*) as count FROM products 
      WHERE current_stock <= min_stock_level AND status = 'active'
    `);
    
    // Get out of stock products
    const [outOfStockProducts] = await pool.execute(`
      SELECT COUNT(*) as count FROM products 
      WHERE current_stock = 0 AND status = 'active'
    `);
    
    // Get total categories
    const [totalCategories] = await pool.execute(`
      SELECT COUNT(*) as count FROM categories WHERE is_active = 1
    `);
    
    // Get total users
    const [totalUsers] = await pool.execute(`
      SELECT COUNT(*) as count FROM users WHERE is_active = 1
    `);
    
    // Get total inventory value
    const [inventoryValue] = await pool.execute(`
      SELECT COALESCE(SUM(current_stock * selling_price), 0) as total_value 
      FROM products WHERE status = 'active'
    `);
    
    res.json({
      success: true,
      summary: {
        totalProducts: totalProducts[0].count,
        lowStockProducts: lowStockProducts[0].count,
        outOfStockProducts: outOfStockProducts[0].count,
        totalCategories: totalCategories[0].count,
        totalUsers: totalUsers[0].count,
        totalInventoryValue: parseFloat(inventoryValue[0].total_value)
      }
    });
    
  } catch (error) {
    console.error('Get dashboard summary error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Get recent products
router.get('/recent-products', authenticateToken, async (req, res) => {
  try {
    const [products] = await pool.execute(`
      SELECT 
        p.*,
        c.name as category_name,
        c.color as category_color
      FROM products p
      LEFT JOIN categories c ON p.category_id = c.id
      WHERE p.status = 'active'
      ORDER BY p.created_at DESC
      LIMIT 10
    `);
    
    res.json({
      success: true,
      products: products.map(product => ({
        ...product,
        status: product.current_stock === 0 ? 'Out of Stock' : 
                product.current_stock <= product.min_stock_level ? 'Low Stock' : 'In Stock'
      }))
    });
    
  } catch (error) {
    console.error('Get recent products error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Get low stock alerts
router.get('/low-stock-alerts', authenticateToken, async (req, res) => {
  try {
    const [products] = await pool.execute(`
      SELECT 
        p.*,
        c.name as category_name,
        c.color as category_color
      FROM products p
      LEFT JOIN categories c ON p.category_id = c.id
      WHERE p.current_stock <= p.min_stock_level 
        AND p.status = 'active'
      ORDER BY p.current_stock ASC
      LIMIT 20
    `);
    
    res.json({
      success: true,
      products: products.map(product => ({
        ...product,
        status: 'Low Stock'
      }))
    });
    
  } catch (error) {
    console.error('Get low stock alerts error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Get category distribution
router.get('/category-distribution', authenticateToken, async (req, res) => {
  try {
    const [categories] = await pool.execute(`
      SELECT 
        c.name,
        c.color,
        COUNT(p.id) as product_count,
        COALESCE(SUM(p.current_stock * p.selling_price), 0) as total_value
      FROM categories c
      LEFT JOIN products p ON c.id = p.category_id AND p.status = 'active'
      WHERE c.is_active = 1
      GROUP BY c.id, c.name, c.color
      ORDER BY product_count DESC
    `);
    
    res.json({
      success: true,
      categories: categories.map(category => ({
        ...category,
        total_value: parseFloat(category.total_value)
      }))
    });
    
  } catch (error) {
    console.error('Get category distribution error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Get recent activity (based on product updates)
router.get('/recent-activity', authenticateToken, async (req, res) => {
  try {
    const [activities] = await pool.execute(`
      SELECT 
        p.name as product_name,
        p.updated_at,
        'product_update' as activity_type
      FROM products p
      WHERE p.status = 'active'
      ORDER BY p.updated_at DESC
      LIMIT 20
    `);
    
    res.json({
      success: true,
      activities
    });
    
  } catch (error) {
    console.error('Get recent activity error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Get inventory value by category
router.get('/inventory-value-by-category', authenticateToken, async (req, res) => {
  try {
    const [categories] = await pool.execute(`
      SELECT 
        c.name,
        c.color,
        COALESCE(SUM(p.current_stock * p.selling_price), 0) as total_value,
        COUNT(p.id) as product_count
      FROM categories c
      LEFT JOIN products p ON c.id = p.category_id AND p.status = 'active'
      WHERE c.is_active = 1
      GROUP BY c.id, c.name, c.color
      HAVING total_value > 0
      ORDER BY total_value DESC
    `);
    
    res.json({
      success: true,
      categories: categories.map(category => ({
        ...category,
        total_value: parseFloat(category.total_value)
      }))
    });
    
  } catch (error) {
    console.error('Get inventory value by category error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Get top products by value
router.get('/top-products-by-value', authenticateToken, async (req, res) => {
  try {
    const [products] = await pool.execute(`
      SELECT 
        p.name,
        p.sku,
        p.current_stock,
        p.selling_price,
        (p.current_stock * p.selling_price) as total_value,
        c.name as category_name
      FROM products p
      LEFT JOIN categories c ON p.category_id = c.id
      WHERE p.status = 'active' AND p.current_stock > 0
      ORDER BY total_value DESC
      LIMIT 10
    `);
    
    res.json({
      success: true,
      products: products.map(product => ({
        ...product,
        total_value: parseFloat(product.total_value)
      }))
    });
    
  } catch (error) {
    console.error('Get top products by value error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

module.exports = router; 
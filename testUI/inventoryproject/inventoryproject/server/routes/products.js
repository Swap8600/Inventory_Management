const express = require('express');
const { pool } = require('../config/database');
const { Parser } = require('json2csv');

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

// Get all products with optional filtering
router.get('/', authenticateToken, async (req, res) => {
  try {
    const { search, category, sortBy = 'name', sortOrder = 'ASC' } = req.query;
    
    let query = `
      SELECT 
        p.*,
        c.name as category_name,
        c.color as category_color
      FROM products p
      LEFT JOIN categories c ON p.category_id = c.id
      WHERE p.status != 'discontinued'
    `;
    
    const params = [];
    
    // Add search filter
    if (search) {
      query += ` AND (p.name LIKE ? OR p.sku LIKE ? OR p.description LIKE ?)`;
      const searchTerm = `%${search}%`;
      params.push(searchTerm, searchTerm, searchTerm);
    }
    
    // Add category filter
    if (category && category !== 'all') {
      query += ` AND c.name = ?`;
      params.push(category);
    }
    
    // Add sorting
    const allowedSortFields = ['name', 'sku', 'selling_price', 'current_stock', 'created_at'];
    const allowedSortOrders = ['ASC', 'DESC'];
    
    if (allowedSortFields.includes(sortBy) && allowedSortOrders.includes(sortOrder.toUpperCase())) {
      query += ` ORDER BY p.${sortBy} ${sortOrder.toUpperCase()}`;
    } else {
      query += ` ORDER BY p.name ASC`;
    }
    
    const [products] = await pool.execute(query, params);
    
    res.json({
      success: true,
      products: products.map(product => ({
        ...product,
        status: product.current_stock === 0 ? 'Out of Stock' : 
                product.current_stock <= product.min_stock_level ? 'Low Stock' : 'In Stock'
      }))
    });
    
  } catch (error) {
    console.error('Get products error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Get single product by ID
router.get('/:id', authenticateToken, async (req, res) => {
  try {
    const { id } = req.params;
    
    const [products] = await pool.execute(`
      SELECT 
        p.*,
        c.name as category_name,
        c.color as category_color
      FROM products p
      LEFT JOIN categories c ON p.category_id = c.id
      WHERE p.id = ? AND p.status != 'discontinued'
    `, [id]);
    
    if (products.length === 0) {
      return res.status(404).json({ error: 'Product not found' });
    }
    
    const product = products[0];
    product.status = product.current_stock === 0 ? 'Out of Stock' : 
                    product.current_stock <= product.min_stock_level ? 'Low Stock' : 'In Stock';
    
    res.json({
      success: true,
      product
    });
    
  } catch (error) {
    console.error('Get product error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Create new product
router.post('/', authenticateToken, async (req, res) => {
  try {
    const { name, sku, description, category_id, selling_price, current_stock, min_stock_level, location } = req.body;
    
    if (!name || !sku || !selling_price) {
      return res.status(400).json({ error: 'Name, SKU, and selling price are required' });
    }
    
    // Check if SKU already exists
    const [existingProducts] = await pool.execute(
      'SELECT id FROM products WHERE sku = ?',
      [sku]
    );
    
    if (existingProducts.length > 0) {
      return res.status(400).json({ error: 'Product with this SKU already exists' });
    }
    
    // Insert new product
    const [result] = await pool.execute(`
      INSERT INTO products (
        name, sku, description, category_id, selling_price, 
        current_stock, min_stock_level, location, created_by
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
    `, [
      name, sku, description || null, category_id || null, selling_price,
      current_stock || 0, min_stock_level || 0, location || null, req.user.id
    ]);
    
    // Get the created product
    const [newProducts] = await pool.execute(`
      SELECT 
        p.*,
        c.name as category_name,
        c.color as category_color
      FROM products p
      LEFT JOIN categories c ON p.category_id = c.id
      WHERE p.id = ?
    `, [result.insertId]);
    
    const newProduct = newProducts[0];
    newProduct.status = newProduct.current_stock === 0 ? 'Out of Stock' : 
                       newProduct.current_stock <= newProduct.min_stock_level ? 'Low Stock' : 'In Stock';
    
    res.status(201).json({
      success: true,
      product: newProduct
    });
    
  } catch (error) {
    console.error('Create product error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Update product
router.put('/:id', authenticateToken, async (req, res) => {
  try {
    const { id } = req.params;
    const { name, sku, description, category_id, selling_price, current_stock, min_stock_level, location } = req.body;
    
    // Check if product exists
    const [existingProducts] = await pool.execute(
      'SELECT id FROM products WHERE id = ?',
      [id]
    );
    
    if (existingProducts.length === 0) {
      return res.status(404).json({ error: 'Product not found' });
    }
    
    // Check if SKU is being changed and if it already exists
    if (sku) {
      const [skuCheck] = await pool.execute(
        'SELECT id FROM products WHERE sku = ? AND id != ?',
        [sku, id]
      );
      
      if (skuCheck.length > 0) {
        return res.status(400).json({ error: 'Product with this SKU already exists' });
      }
    }
    
    // Update product
    await pool.execute(`
      UPDATE products SET 
        name = ?, sku = ?, description = ?, category_id = ?, 
        selling_price = ?, current_stock = ?, min_stock_level = ?, 
        location = ?, updated_at = CURRENT_TIMESTAMP
      WHERE id = ?
    `, [
      name, sku, description || null, category_id || null,
      selling_price, current_stock, min_stock_level || 0,
      location || null, id
    ]);
    
    // Get the updated product
    const [updatedProducts] = await pool.execute(`
      SELECT 
        p.*,
        c.name as category_name,
        c.color as category_color
      FROM products p
      LEFT JOIN categories c ON p.category_id = c.id
      WHERE p.id = ?
    `, [id]);
    
    const updatedProduct = updatedProducts[0];
    updatedProduct.status = updatedProduct.current_stock === 0 ? 'Out of Stock' : 
                           updatedProduct.current_stock <= updatedProduct.min_stock_level ? 'Low Stock' : 'In Stock';
    
    res.json({
      success: true,
      product: updatedProduct
    });
    
  } catch (error) {
    console.error('Update product error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Delete product (soft delete by setting status to discontinued)
router.delete('/:id', authenticateToken, async (req, res) => {
  try {
    const { id } = req.params;
    
    // Check if product exists
    const [existingProducts] = await pool.execute(
      'SELECT id FROM products WHERE id = ?',
      [id]
    );
    
    if (existingProducts.length === 0) {
      return res.status(404).json({ error: 'Product not found' });
    }
    
    // Soft delete by setting status to discontinued
    await pool.execute(
      'UPDATE products SET status = "discontinued", updated_at = CURRENT_TIMESTAMP WHERE id = ?',
      [id]
    );
    
    res.json({
      success: true,
      message: 'Product deleted successfully'
    });
    
  } catch (error) {
    console.error('Delete product error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Get low stock products
router.get('/low-stock/all', authenticateToken, async (req, res) => {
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
    `);
    
    res.json({
      success: true,
      products: products.map(product => ({
        ...product,
        status: 'Low Stock'
      }))
    });
    
  } catch (error) {
    console.error('Get low stock products error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Export all products as CSV
router.get('/export/csv', authenticateToken, async (req, res) => {
  try {
    const [products] = await pool.execute('SELECT * FROM products');
    const parser = new Parser();
    const csv = parser.parse(products);
    res.header('Content-Type', 'text/csv');
    res.attachment('products.csv');
    res.send(csv);
  } catch (error) {
    console.error('Export CSV error:', error);
    res.status(500).json({ error: 'Failed to export CSV' });
  }
});

// Export all products as Excel (simple HTML table)
router.get('/export/excel', authenticateToken, async (req, res) => {
  try {
    const [products] = await pool.execute('SELECT * FROM products');
    if (!products.length) return res.status(404).send('No data');
    const headers = Object.keys(products[0]);
    let xls = '<table><tr>' + headers.map(h => `<th>${h}</th>`).join('') + '</tr>' + products.map(row => '<tr>' + headers.map(h => `<td>${row[h]}</td>`).join('') + '</tr>').join('') + '</table>';
    res.header('Content-Type', 'application/vnd.ms-excel');
    res.attachment('products.xls');
    res.send(xls);
  } catch (error) {
    console.error('Export Excel error:', error);
    res.status(500).json({ error: 'Failed to export Excel' });
  }
});

// Export all products as PDF (simple text file for demo)
router.get('/export/pdf', authenticateToken, async (req, res) => {
  try {
    const [products] = await pool.execute('SELECT * FROM products');
    if (!products.length) return res.status(404).send('No data');
    const headers = Object.keys(products[0]);
    let text = headers.join('\t') + '\n' + products.map(row => headers.map(h => row[h]).join('\t')).join('\n');
    res.header('Content-Type', 'application/pdf');
    res.attachment('products.pdf');
    res.send(text);
  } catch (error) {
    console.error('Export PDF error:', error);
    res.status(500).json({ error: 'Failed to export PDF' });
  }
});

// Export all products as JSON (backup)
router.get('/backup', authenticateToken, async (req, res) => {
  try {
    const [products] = await pool.execute('SELECT * FROM products');
    res.header('Content-Type', 'application/json');
    res.attachment('products_backup.json');
    res.send(JSON.stringify(products, null, 2));
  } catch (error) {
    console.error('Export backup error:', error);
    res.status(500).json({ error: 'Failed to export backup' });
  }
});

// Restore products from JSON (backup)
router.post('/restore', authenticateToken, async (req, res) => {
  try {
    const products = req.body;
    if (!Array.isArray(products)) return res.status(400).json({ error: 'Invalid backup format' });
    // Delete all products
    await pool.execute('DELETE FROM products');
    // Insert each product (assume all fields are present)
    for (const p of products) {
      await pool.execute(
        'INSERT INTO products (id, name, sku, description, category_id, selling_price, current_stock, min_stock_level, status, location, created_by, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)',
        [p.id, p.name, p.sku, p.description, p.category_id, p.selling_price, p.current_stock, p.min_stock_level, p.status, p.location, p.created_by, p.created_at, p.updated_at]
      );
    }
    res.json({ success: true, message: 'Products restored from backup' });
  } catch (error) {
    console.error('Restore backup error:', error);
    res.status(500).json({ error: 'Failed to restore backup' });
  }
});

// Delete all products
router.delete('/all', authenticateToken, async (req, res) => {
  try {
    await pool.execute('DELETE FROM products');
    res.json({ success: true, message: 'All products deleted' });
  } catch (error) {
    console.error('Delete all products error:', error);
    res.status(500).json({ error: 'Failed to delete all products' });
  }
});

module.exports = router; 
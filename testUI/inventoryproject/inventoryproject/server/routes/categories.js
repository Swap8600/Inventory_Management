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

// Get all categories
router.get('/', authenticateToken, async (req, res) => {
  try {
    const [categories] = await pool.execute(`
      SELECT 
        c.*,
        COUNT(p.id) as product_count
      FROM categories c
      LEFT JOIN products p ON c.id = p.category_id AND p.status = 'active'
      WHERE c.is_active = 1
      GROUP BY c.id
      ORDER BY c.name ASC
    `);
    
    res.json({
      success: true,
      categories
    });
    
  } catch (error) {
    console.error('Get categories error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Get single category by ID
router.get('/:id', authenticateToken, async (req, res) => {
  try {
    const { id } = req.params;
    
    const [categories] = await pool.execute(`
      SELECT 
        c.*,
        COUNT(p.id) as product_count
      FROM categories c
      LEFT JOIN products p ON c.id = p.category_id AND p.status = 'active'
      WHERE c.id = ? AND c.is_active = 1
      GROUP BY c.id
    `, [id]);
    
    if (categories.length === 0) {
      return res.status(404).json({ error: 'Category not found' });
    }
    
    res.json({
      success: true,
      category: categories[0]
    });
    
  } catch (error) {
    console.error('Get category error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Create new category
router.post('/', authenticateToken, async (req, res) => {
  try {
    const { name, description, color } = req.body;
    
    if (!name) {
      return res.status(400).json({ error: 'Category name is required' });
    }
    
    // Check if category already exists
    const [existingCategories] = await pool.execute(
      'SELECT id FROM categories WHERE LOWER(name) = LOWER(?) AND is_active = 1',
      [name]
    );
    
    if (existingCategories.length > 0) {
      return res.status(400).json({ error: 'Category with this name already exists' });
    }
    
    // Insert new category
    const [result] = await pool.execute(`
      INSERT INTO categories (name, description, color) VALUES (?, ?, ?)
    `, [name, description || null, color || '#3B82F6']);
    
    // Get the created category
    const [newCategories] = await pool.execute(`
      SELECT * FROM categories WHERE id = ?
    `, [result.insertId]);
    
    res.status(201).json({
      success: true,
      category: newCategories[0]
    });
    
  } catch (error) {
    console.error('Create category error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Update category
router.put('/:id', authenticateToken, async (req, res) => {
  try {
    const { id } = req.params;
    const { name, description, color } = req.body;
    
    // Check if category exists
    const [existingCategories] = await pool.execute(
      'SELECT id FROM categories WHERE id = ? AND is_active = 1',
      [id]
    );
    
    if (existingCategories.length === 0) {
      return res.status(404).json({ error: 'Category not found' });
    }
    
    // Check if name is being changed and if it already exists
    if (name) {
      const [nameCheck] = await pool.execute(
        'SELECT id FROM categories WHERE LOWER(name) = LOWER(?) AND id != ? AND is_active = 1',
        [name, id]
      );
      
      if (nameCheck.length > 0) {
        return res.status(400).json({ error: 'Category with this name already exists' });
      }
    }
    
    // Update category
    await pool.execute(`
      UPDATE categories SET 
        name = ?, description = ?, color = ?, updated_at = CURRENT_TIMESTAMP
      WHERE id = ?
    `, [name, description || null, color || '#3B82F6', id]);
    
    // Get the updated category
    const [updatedCategories] = await pool.execute(`
      SELECT * FROM categories WHERE id = ?
    `, [id]);
    
    res.json({
      success: true,
      category: updatedCategories[0]
    });
    
  } catch (error) {
    console.error('Update category error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Delete category (soft delete)
router.delete('/:id', authenticateToken, async (req, res) => {
  try {
    const { id } = req.params;
    
    // Check if category exists
    const [existingCategories] = await pool.execute(
      'SELECT id FROM categories WHERE id = ? AND is_active = 1',
      [id]
    );
    
    if (existingCategories.length === 0) {
      return res.status(404).json({ error: 'Category not found' });
    }
    
    // Check if category has products
    const [products] = await pool.execute(
      'SELECT COUNT(*) as count FROM products WHERE category_id = ? AND status = "active"',
      [id]
    );
    
    if (products[0].count > 0) {
      return res.status(400).json({ 
        error: 'Cannot delete category that has active products. Please reassign or delete the products first.' 
      });
    }
    
    // Soft delete by setting is_active to false
    await pool.execute(
      'UPDATE categories SET is_active = 0, updated_at = CURRENT_TIMESTAMP WHERE id = ?',
      [id]
    );
    
    res.json({
      success: true,
      message: 'Category deleted successfully'
    });
    
  } catch (error) {
    console.error('Delete category error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

module.exports = router; 
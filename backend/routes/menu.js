const express = require('express');
const router = express.Router();
const db = require('../config/database');

// GET all menu items
router.get('/', async (req, res) => {
  try {
    const { category, search } = req.query;
    let query = 'SELECT * FROM menu WHERE 1=1';
    const params = [];

    if (category) {
      query += ' AND category = ?';
      params.push(category);
    }

    if (search) {
      query += ' AND (title LIKE ? OR description LIKE ?)';
      const searchTerm = `%${search}%`;
      params.push(searchTerm, searchTerm);
    }

    query += ' ORDER BY id DESC';

    const [menus] = await db.execute(query, params);
    
    const formattedMenu = menus.map(menu => ({
      ...menu,
      price: parseFloat(menu.price),
    }));

    res.json(formattedMenu);
  } catch (error) {
    console.error('Error fetching menu:', error);
    res.status(500).json({ error: 'Failed to fetch menu items' });
  }
});

// GET single menu item
router.get('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const [menus] = await db.execute('SELECT * FROM menu WHERE id = ?', [id]);

    if (menus.length === 0) {
      return res.status(404).json({ error: 'Menu item not found' });
    }

    const menu = {
      ...menus[0],
      price: parseFloat(menus[0].price),
    };

    res.json(menu);
  } catch (error) {
    console.error('Error fetching menu item:', error);
    res.status(500).json({ error: 'Failed to fetch menu item' });
  }
});

// POST create menu item
router.post('/', async (req, res) => {
  try {
    const { title, price, category, description, image } = req.body;
    
    if (!title || !price || !category) {
      return res.status(400).json({ error: 'Title, price, and category are required' });
    }

    const [result] = await db.execute(
      'INSERT INTO menu (title, price, category, description, image) VALUES (?, ?, ?, ?, ?)',
      [title, parseFloat(price), category, description || null, image || null]
    );

    const [newMenu] = await db.execute('SELECT * FROM menu WHERE id = ?', [result.insertId]);
    
    res.status(201).json({
      ...newMenu[0],
      price: parseFloat(newMenu[0].price),
    });
  } catch (error) {
    console.error('Error creating menu item:', error);
    res.status(500).json({ error: 'Failed to create menu item' });
  }
});

// PUT update menu item
router.put('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { title, price, category, description, image } = req.body;

    const [existing] = await db.execute('SELECT * FROM menu WHERE id = ?', [id]);
    if (existing.length === 0) {
      return res.status(404).json({ error: 'Menu item not found' });
    }

    await db.execute(
      'UPDATE menu SET title = ?, price = ?, category = ?, description = ?, image = ? WHERE id = ?',
      [
        title || existing[0].title,
        price ? parseFloat(price) : existing[0].price,
        category || existing[0].category,
        description !== undefined ? description : existing[0].description,
        image !== undefined ? image : existing[0].image,
        id
      ]
    );

    const [updated] = await db.execute('SELECT * FROM menu WHERE id = ?', [id]);
    
    res.json({
      ...updated[0],
      price: parseFloat(updated[0].price),
    });
  } catch (error) {
    console.error('Error updating menu item:', error);
    res.status(500).json({ error: 'Failed to update menu item' });
  }
});

// DELETE menu item
router.delete('/:id', async (req, res) => {
  try {
    const { id } = req.params;

    const [existing] = await db.execute('SELECT * FROM menu WHERE id = ?', [id]);
    if (existing.length === 0) {
      return res.status(404).json({ error: 'Menu item not found' });
    }

    await db.execute('DELETE FROM menu WHERE id = ?', [id]);
    
    res.json({ message: 'Menu item deleted successfully' });
  } catch (error) {
    console.error('Error deleting menu item:', error);
    res.status(500).json({ error: 'Failed to delete menu item' });
  }
});

module.exports = router;

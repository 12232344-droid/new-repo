const express = require('express');
const router = express.Router();
const db = require('../config/database');

// GET all cart items
router.get('/', async (req, res) => {
  try {
    const [cartItems] = await db.execute(
      `SELECT c.*, m.title, m.price, m.image, m.category, m.description 
       FROM cart c 
       JOIN menu m ON c.menu_id = m.id 
       ORDER BY c.createdAt DESC`
    );

    const formattedItems = cartItems.map(item => ({
      id: item.id,
      menu_id: item.menu_id,
      title: item.title,
      price: parseFloat(item.price),
      image: item.image,
      category: item.category,
      description: item.description,
      quantity: item.quantity,
      createdAt: item.createdAt
    }));

    res.json(formattedItems);
  } catch (error) {
    console.error('Error fetching cart:', error);
    res.status(500).json({ error: 'Failed to fetch cart items' });
  }
});

// POST add item to cart
router.post('/add', async (req, res) => {
  try {
    const { menuId, quantity = 1 } = req.body;

    if (!menuId) {
      return res.status(400).json({ error: 'Menu ID is required' });
    }

    const [menus] = await db.execute('SELECT * FROM menu WHERE id = ?', [menuId]);
    if (menus.length === 0) {
      return res.status(404).json({ error: 'Menu item not found' });
    }

    const [existing] = await db.execute(
      'SELECT * FROM cart WHERE menu_id = ?',
      [menuId]
    );

    if (existing.length > 0) {
      const newQuantity = existing[0].quantity + parseInt(quantity);
      await db.execute(
        'UPDATE cart SET quantity = ? WHERE menu_id = ?',
        [newQuantity, menuId]
      );
    } else {
      await db.execute(
        'INSERT INTO cart (menu_id, quantity) VALUES (?, ?)',
        [menuId, parseInt(quantity)]
      );
    }

    const [cartItems] = await db.execute(
      `SELECT c.*, m.title, m.price, m.image, m.category, m.description 
       FROM cart c 
       JOIN menu m ON c.menu_id = m.id 
       ORDER BY c.createdAt DESC`
    );

    const formattedItems = cartItems.map(item => ({
      id: item.id,
      menu_id: item.menu_id,
      title: item.title,
      price: parseFloat(item.price),
      image: item.image,
      category: item.category,
      description: item.description,
      quantity: item.quantity,
      createdAt: item.createdAt
    }));

    res.json(formattedItems);
  } catch (error) {
    console.error('Error adding to cart:', error);
    res.status(500).json({ error: 'Failed to add item to cart' });
  }
});

// PUT update cart item quantity
router.put('/update', async (req, res) => {
  try {
    const { menuId, quantity } = req.body;

    if (!menuId || quantity === undefined) {
      return res.status(400).json({ error: 'Menu ID and quantity are required' });
    }

    if (parseInt(quantity) <= 0) {
      await db.execute('DELETE FROM cart WHERE menu_id = ?', [menuId]);
    } else {
      await db.execute(
        'UPDATE cart SET quantity = ? WHERE menu_id = ?',
        [parseInt(quantity), menuId]
      );
    }

    const [cartItems] = await db.execute(
      `SELECT c.*, m.title, m.price, m.image, m.category, m.description 
       FROM cart c 
       JOIN menu m ON c.menu_id = m.id 
       ORDER BY c.createdAt DESC`
    );

    const formattedItems = cartItems.map(item => ({
      id: item.id,
      menu_id: item.menu_id,
      title: item.title,
      price: parseFloat(item.price),
      image: item.image,
      category: item.category,
      description: item.description,
      quantity: item.quantity,
      createdAt: item.createdAt
    }));

    res.json(formattedItems);
  } catch (error) {
    console.error('Error updating cart:', error);
    res.status(500).json({ error: 'Failed to update cart item' });
  }
});

// DELETE remove item from cart
router.delete('/remove/:menuId', async (req, res) => {
  try {
    const { menuId } = req.params;

    await db.execute('DELETE FROM cart WHERE menu_id = ?', [menuId]);

    res.json({ message: 'Item removed from cart' });
  } catch (error) {
    console.error('Error removing from cart:', error);
    res.status(500).json({ error: 'Failed to remove item from cart' });
  }
});

// DELETE clear all cart items
router.delete('/clear', async (req, res) => {
  try {
    await db.execute('DELETE FROM cart');
    res.json({ message: 'Cart cleared' });
  } catch (error) {
    console.error('Error clearing cart:', error);
    res.status(500).json({ error: 'Failed to clear cart' });
  }
});

module.exports = router;
